const kinds = new Set(["off", "white", "pink", "brown", "grey"]);

export function noiseKind(value) {
  return kinds.has(value) ? value : "off";
}

export function noiseLevel(value) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(1, value))
    : 0.35;
}

// Pink noise uses a parallel IIR approximation; brown uses a leaky integrator.
// Grey starts from white and is shaped by filters in the audio graph.
export function fillNoise(samples, kind, random = Math.random) {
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
    samples[i] = kind === "off" ? 0 : Math.max(-1, Math.min(1, sample));
  }
  return samples;
}

export function createFocusNoise(kind) {
  if (noiseKind(kind) === "off") return null;
  let ctx;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    ctx = new Context();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    fillNoise(buffer.getChannelData(0), kind);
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
