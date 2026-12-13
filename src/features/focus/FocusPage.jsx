import { Pause, Play, RotateCcw } from "lucide-react";
import { remaining } from "../../learning.js";

export function FocusPage({ t, timer, seconds, savingTimer, ready, toggleTimer, finishTimer, setModal, setTimer, sound, setSound, noise, setNoise, noiseVolume, setNoiseVolume, fmt, today, focusToday, weekSeconds }) {
  return (
    <>
  <div className="page-kicker">
    <span className="signal" /> FOCUS / SESSION{" "}
    <span className="kicker-right">
      {t(
        "НЕ ОТВЛЕКАЙСЯ / ДЕЛАЙ",
        "STAY PRESENT / KEEP GOING",
      )}
    </span>
  </div>
  <section className="focus-room">
    <div className="eyebrow">
      &gt;{" "}
      {t(
        "ПРОСТРАНСТВО ДЛЯ СОСРЕДОТОЧЕННОЙ РАБОТЫ",
        "A SPACE FOR DEEP WORK",
      )}
    </div>
    <h1>
      {t("Меньше шума.", "Less noise.")}
      <br />
      <span>{t("Больше сути.", "More depth.")}</span>
    </h1>
    <div className="focus-time" aria-label="Timer">
      {String(Math.floor(seconds / 60)).padStart(2, "0")}
      <span>:</span>
      {String(seconds % 60).padStart(2, "0")}
    </div>
    <div className="focus-tools">
      <button
        className="primary"
        disabled={
          savingTimer ||
          !ready ||
          seconds === 0 ||
          Boolean(timer.finishedAt)
        }
        aria-label={timer.end ? "Pause" : "Start"}
        onClick={toggleTimer}
      >
        {timer.end ? <Pause size={18} /> : <Play size={18} />}{" "}
        {timer.end
          ? t("Пауза", "Pause")
          : t("Начать", "Start")}
      </button>
      <button
        className="secondary"
        disabled={savingTimer || !ready || !timer.id}
        aria-label="Save session and reset"
        onClick={() =>
          finishTimer(timer, timer.length - remaining(timer))
        }
      >
        <RotateCcw size={17} />
        {t("Завершить и сохранить", "Finish & save")}
      </button>
      <button
        className="secondary"
        disabled={savingTimer || !timer.id}
        onClick={() => setModal("discard-timer")}
      >
        {t("Отменить сессию", "Discard session")}
      </button>
      <select
        aria-label="Focus or break duration"
        disabled={Boolean(timer.id)}
        value={timer.length}
        onChange={(e) =>
          setTimer({
            length: +e.target.value,
            left: +e.target.value,
            end: null,
            id: null,
            started: null,
          })
        }
      >
        <option value={1500}>25 min</option>
        <option value={3000}>50 min</option>
        <option value={5400}>90 min</option>
        <option value={300}>5 min · break</option>
      </select>
    </div>
    <div className="focus-sound">
      <label>
        <input
          type="checkbox"
          checked={sound}
          onChange={(event) => setSound(event.target.checked)}
        />{" "}
        {t("Звуки таймера", "Timer sounds")}
      </label>
    </div>
    <div className="focus-sound focus-noise">
      <label>
        {t("Фоновые звуки", "Ambient sounds")}{" "}
        <select
          value={noise}
          onChange={(event) => setNoise(event.target.value)}
        >
          <option value="off">{t("Выключен", "Off")}</option>
          <option value="grey">{t("Серый шум", "Grey noise")}</option>
          <option value="rain">{t("Дождь", "Rain")}</option>
          <option value="ocean">{t("Океан", "Ocean")}</option>
          <option value="forest">{t("Лес и птицы", "Forest and birds")}</option>
          <option value="clock">{t("Тиканье часов", "Clock ticking")}</option>
        </select>
      </label>
      <label>
        {t("Громкость фона", "Ambient volume")}{" "}
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={noiseVolume}
          disabled={noise === "off"}
          onChange={(event) =>
            setNoiseVolume(Number(event.target.value))
          }
        />
      </label>
      <span className="muted">
        {t(
          "Только во время таймера. После перезагрузки может понадобиться клик.",
          "Only while the timer runs. A click may be needed after reload.",
        )}
      </span>
    </div>
    <div className="focus-foot">
      <span>
        <i className="tiny-led" />{" "}
        {timer.end
          ? t("СЕССИЯ ИДЁТ", "SESSION RUNNING")
          : timer.id
            ? t("НА ПАУЗЕ", "PAUSED")
            : t("ГОТОВ К РАБОТЕ", "READY")}
      </span>
      <span>
        {t(
          "Время сохраняется после завершения сессии",
          "Time is saved when the session ends",
        )}
      </span>
    </div>
  </section>
  <div className="two-col focus-cards">
    <section className="card">
      <div className="eyebrow">
        TODAY / {t("В ФОКУСЕ", "FOCUS")}
      </div>
      <h2>{fmt(today)}</h2>
      <p>
        {t(
          "Сохранённое время сегодня",
          "Saved focus time today",
        )}
      </p>
      <p>
        <strong data-testid="today-pomodoros">
          {focusToday.completed}
        </strong>{" "}
        {t("Pomodoro завершено", "Pomodoros completed")} ·{" "}
        {focusToday.sessions}{" "}
        {t("сохранённых сессий", "saved sessions")}
      </p>
    </section>
    <section className="card">
      <div className="eyebrow">
        WEEK / {t("В ФОКУСЕ", "FOCUS")}
      </div>
      <h2>{fmt(weekSeconds)}</h2>
      <p>
        {t(
          "Время завершённых сессий за неделю",
          "Completed focus time this week",
        )}
      </p>
    </section>
  </div>
</>
  );
}
