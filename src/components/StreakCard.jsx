import { Check, Flame, Play } from "lucide-react";

export function StreakCard({ rhythm, focusToday, stats, t, language, onFocus }) {
  const formatter = new Intl.DateTimeFormat(language, { weekday: "short" });
  const milestone =
    [3, 7, 14, 30, 60, 100, 365].find((value) => value > rhythm.current) ||
    (Math.floor(rhythm.current / 100) + 1) * 100;
  return (
    <section
      className="card streak-card"
      aria-label={t("Учебная серия", "Study streak")}
    >
      <div className="streak-heading">
        <div className={"streak-flame" + (rhythm.todayDone ? " lit" : "")} title={t("Серия засчитывается после сохранённой фокус-сессии", "A streak day is earned after a saved focus session")}>
          <Flame size={32} aria-hidden="true" />
        </div>
        <div>
          <span className="eyebrow">{t("ДНИ ПОДРЯД", "CONSECUTIVE DAYS")}</span>
          <h2 data-testid="current-streak">
            {rhythm.current} <small>{t("дн.", "days")}</small>
          </h2>
        </div>
        <span className={"streak-status " + (rhythm.todayDone ? "done" : "")}>
          {rhythm.todayDone
            ? t("✓ Сегодня выполнено", "✓ Today complete")
            : t("Сегодня ещё впереди", "Today is still ahead")}
        </span>
      </div>
      <div className="streak-week">
        {rhythm.week.map((day) => (
          <div
            key={day.key}
            className={
              "streak-day" +
              (day.done ? " done" : "") +
              (day.today ? " current" : "")
            }
            aria-label={
              day.key +
              " — " +
              (day.done
                ? t("выполнено", "complete")
                : day.future
                  ? t("впереди", "upcoming")
                  : t("нет сессии", "no session"))
            }
          >
            <span>{formatter.format(day.day)}</span>
            <i>{day.done ? <Check size={17} /> : day.day.getDate()}</i>
          </div>
        ))}
      </div>
      <div className="streak-numbers">
        <div>
          <span>{t("Лучшая серия", "Best streak")}</span>
          <strong>
            {rhythm.best} {t("дн.", "days")}
          </strong>
        </div>
        <div>
          <span>{t("Всего активных дней", "Total active days")}</span>
          <strong>{rhythm.activeDays}</strong>
        </div>
        <div>
          <span>{t("Pomodoro сегодня", "Pomodoros today")}</span>
          <strong>{focusToday.completed}</strong>
        </div>
        <div>
          <span>{t("Задачи курса", "Course tasks")}</span>
          <strong>
            {stats.done}/{stats.total}
          </strong>
        </div>
      </div>
      <div className="section-head">
        <span className="muted">
          {t("Следующая отметка", "Next milestone")}: {milestone}{" "}
          {t("дн.", "days")}
        </span>
        <span className="eyebrow">
          {rhythm.current}/{milestone}
        </span>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-label={t("До следующей отметки", "Next milestone progress")}
        aria-valuenow={rhythm.current}
        aria-valuemax={milestone}
        aria-valuemin={0}
      >
        <i style={{ width: (rhythm.current / milestone) * 100 + "%" }} />
      </div>
      <p>
        {t(
          "Серия растёт после сохранённой фокус-сессии. Перерывы не учитываются; незавершённый сегодняшний день не обнуляет вчерашнюю серию.",
          "A saved focus session extends your streak. Breaks do not count; an unfinished today does not erase yesterday's streak.",
        )}
      </p>
      {!rhythm.todayDone && (
        <button className="secondary" onClick={onFocus}>
          <Play size={15} />
          {t("Продолжить серию", "Keep the streak going")}
        </button>
      )}
    </section>
  );
}

