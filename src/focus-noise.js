const kinds = new Set(["off", "grey", "rain", "ocean", "forest", "clock"]);

export function noiseKind(value) {
  if (["white", "pink", "brown"].includes(value)) return "grey";
  return kinds.has(value) ? value : "off";
}

export function noiseLevel(value) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(1, value))
    : 0.35;
}

// Pink noise uses a parallel IIR approximation; brown uses a leaky integrator.
// Grey starts from white and is shaped by filters in the audio graph.
export function fillNoise(samples, kind, random = Math.random, rate = 44100) {
  const duration = samples.length / rate;
  let smooth = 0;
  let previous = 0;
  let b0 = 0,
    b1 = 0,
    b2 = 0,
    b3 = 0,
    b4 = 0,
    b5 = 0,
    b6 = 0;
  let brown = 0;
  for (let i = 0; i < samples.length; i++) {
    const white = random() * 2 - 1;
    let sample = white;
    if (kind === "pink") {
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    } else if (kind === "brown") {
      brown = (brown + 0.02 * white) / 1.02;
      sample = brown * 3.5;
    }
    const t = i / rate;
    smooth += 0.045 * (white - smooth);
    if (kind === "rain") sample = 0.55 * (white - previous) + 0.25 * smooth;
    if (kind === "ocean") {
      const swell = 0.2 + 0.75 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / duration * 3));
      sample = smooth * 3 * swell + white * 0.06;
    }
    if (kind === "forest") {
      const phase = t % 3;
      const chirp = phase > 0.6 && phase < 0.85 ? Math.sin(Math.PI * (phase - 0.6) / 0.25) * Math.sin(2 * Math.PI * (1450 * phase + 450 * phase * phase)) : 0;
      sample = smooth * 1.4 + chirp * 0.18;
    }
    if (kind === "clock") {
      const phase = t % 1;
      sample = phase < 0.06 ? Math.exp(-phase * 95) * (0.7 * Math.sin(2 * Math.PI * 1200 * phase) + 0.3 * white) : 0;
    }
    previous = white;
    const edge = Math.min(1, i / 128, (samples.length - 1 - i) / 128);
    samples[i] = kind === "off" ? 0 : Math.max(-1, Math.min(1, sample * edge));
  }
  return samples;
}

export function createFocusNoise(kind) {
  kind = noiseKind(kind);
  if (kind === "off") return null;
  let ctx;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    ctx = new Context();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * (kind === "grey" ? 4 : 12), ctx.sampleRate);
    fillNoise(buffer.getChannelData(0), kind, Math.random, ctx.sampleRate);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const filters = [];
    let output = source;
    if (kind === "grey") {
      // Approximate perceived flatness, not a calibrated equal-loudness contour.
      for (const [type, frequency, db] of [
        ["lowshelf", 160, 6],
        ["peaking", 3000, -8],
        ["highshelf", 8000, 3],
      ]) {
        const filter = ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = frequency;
        filter.gain.value = db;
        output.connect(filter);
        output = filter;
        filters.push(filter);
      }
    }
    output.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    let stopped = false;
    return {
      resume() {
        if (!stopped && ctx.state === "suspended") {
          void ctx.resume().catch(() => {});
        }
      },
      volume(value) {
        if (!stopped) {
          gain.gain.setTargetAtTime(
            noiseLevel(value) * 0.12,
            ctx.currentTime,
            0.04,
          );
        }
      },
      stop() {
        if (stopped) return;
        stopped = true;
        source.stop();
        source.disconnect();
        filters.forEach((filter) => filter.disconnect());
        gain.disconnect();
        if (ctx.state !== "closed") void ctx.close().catch(() => {});
      },
    };
  } catch {
    if (ctx && ctx.state !== "closed") void ctx.close().catch(() => {});
    return null;
  }
}
