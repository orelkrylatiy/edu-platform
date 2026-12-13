import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { dateKey, getWeekDays, monthCells, advanceCalendar } from "../learning.js";

export function Calendar({ month, setMonth, days, t, language, records = {} }) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(dateKey());
  const anchor = new Date(
    month.getFullYear(),
    month.getMonth(),
    month.getDate(),
  );
  const currentWeek = getWeekDays(anchor);
  const cells = expanded
    ? monthCells(month.getFullYear(), month.getMonth())
    : currentWeek;
  const labels =
    language === "ru"
      ? ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"]
      : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const formatter = new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "long",
  });
  const from = currentWeek[0],
    to = currentWeek[6];
  const label = expanded
    ? new Intl.DateTimeFormat(language, {
        month: "long",
        year: "numeric",
      }).format(anchor)
    : formatter.format(from) + " — " + formatter.format(to);
  const selectedSessions = Object.entries(records)
    .filter(
      ([key, value]) => key.startsWith("session:") && value?.date === selected,
    )
    .map(([, value]) => value);
  const dayTime = days[selected] || 0;
  function move(delta) {
    const d = advanceCalendar(anchor, expanded, delta);
    setMonth(d);
    setSelected(dateKey(d));
  }
  function choose(d) {
    setSelected(dateKey(d));
  }
  return (
    <section className="card calendar">
      <div className="calendar-toolbar">
        <div>
          <span className="eyebrow">WEEKLY / {t("КАЛЕНДАРЬ", "CALENDAR")}</span>
          <h2>{label}</h2>
        </div>
        <div className="calendar-controls">
          <div className="segmented">
            <button
              className={!expanded ? "active" : ""}
              onClick={() => setExpanded(false)}
            >
              {t("Неделя", "Week")}
            </button>
            <button
              className={expanded ? "active" : ""}
              onClick={() => setExpanded(true)}
            >
              {t("Месяц", "Month")}
            </button>
          </div>
          <button
            className="calendar-today"
            onClick={() => {
              const today = new Date();
              setMonth(today);
              setSelected(dateKey(today));
            }}
          >
            {t("Сегодня", "Today")}
          </button>
          <button
            className="icon"
            aria-label={t("Предыдущая неделя или месяц", "Previous period")}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="icon"
            aria-label={t("Следующая неделя или месяц", "Next period")}
            onClick={() => move(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className={"calendar-grid " + (expanded ? "monthly" : "weekly")}>
        {labels.map((l) => (
          <span className="weekday" key={l}>
            {l}
          </span>
        ))}
        {cells.map((d, i) =>
          d ? (
            <button
              key={dateKey(d)}
              title={Math.floor((days[dateKey(d)] || 0) / 60) + " min"}
              className={
                "day " +
                (days[dateKey(d)] ? "active-day " : "") +
                (dateKey(d) === selected ? "day-selected " : "") +
                (dateKey(d) === dateKey() ? "today " : "")
              }
              onClick={() => choose(d)}
            >
              <span className="day-number">
                {String(d.getDate()).padStart(2, "0")}
              </span>
              <span className="day-minutes">
                {days[dateKey(d)]
                  ? Math.floor(days[dateKey(d)] / 60) + "m"
                  : "—"}
              </span>
              <span className="day-track">
                <i
                  style={{
                    width:
                      Math.min(
                        100,
                        Math.round(((days[dateKey(d)] || 0) / 5400) * 100),
                      ) + "%",
                  }}
                />
              </span>
            </button>
          ) : (
            <span className="empty-day" key={"empty" + i} />
          ),
        )}
      </div>
      <div className="calendar-detail">
        <div>
          <span className="eyebrow">{t("ВЫБРАННЫЙ ДЕНЬ", "SELECTED DAY")}</span>
          <strong>
            {new Intl.DateTimeFormat(language, {
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date(selected + "T12:00:00"))}
          </strong>
        </div>
        <div className="day-summary">
          <strong>
            {Math.floor(dayTime / 60)} <small>min</small>
          </strong>
          <span>
            {selectedSessions.length} {t("сессий", "sessions")}
          </span>
        </div>
      </div>
      {selectedSessions.length > 0 && (
        <div className="session-list">
          {selectedSessions.map((session, i) => (
            <div key={i}>
              <Clock size={14} />
              <span>
                {t("Фокус-сессия", "Focus session")} {i + 1}
              </span>
              <strong>{Math.floor(session.seconds / 60)} min</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

