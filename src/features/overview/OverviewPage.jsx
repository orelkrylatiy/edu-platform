import { ArrowUpRight, ArrowRight, Flame, Play, Sparkles, X } from "lucide-react";
import { Calendar } from "../../components/Calendar.jsx";
import { StreakCard } from "../../components/StreakCard.jsx";
import { LearningOverview } from "../analytics/Analytics.jsx";

function PixelArt() {
  const cells = Array.from({ length: 19 * 19 }, (_, i) => {
    const x = i % 19,
      y = Math.floor(i / 19);
    const l = x >= 1 && x <= 4 && y >= 3 && y <= 10;
    const r = x >= 14 && x <= 17 && y >= 3 && y <= 10;
    const bridge = x >= 5 && x <= 13 && y >= 12 && y <= 14;
    const arms =
      y >= 15 && y <= 17 && ((x >= 4 && x <= 7) || (x >= 11 && x <= 14));
    const center = x >= 8 && x <= 10 && y >= 15 && y <= 17;
    const active = l || r || bridge || arms || center;
    const shade = (x * 7 + y * 11) % 5;
    return <i key={i} className={active ? "pixel p" + shade : "pixel"} />;
  });
  return (
    <div className="pixel-visual" aria-hidden="true">
      <div className="pixel-matrix">{cells}</div>
      <div className="pixel-caption">BUILD / LEARN / REPEAT</div>
    </div>
  );
}
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const panelWidth = (value, fallback, min, max) =>
  Number.isFinite(value) ? clamp(value, min, max) : fallback;


export function OverviewPage({ t, language, dailyPrompt, localDay, rhythm, streak, setDailyPrompt, setPage, next, openLesson, course, stats, weekSeconds, activeWeek, records, provider, api, onAnalysis, insightTitle, insightBody, openChat, month, setMonth, days, focusToday }) {
  return (
    <>
  <div className="page-kicker">
    <span className="signal" /> WORKSPACE / 001{" "}
    <span className="kicker-right">
      {new Intl.DateTimeFormat(language, {
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(new Date())}
    </span>
  </div>
  {dailyPrompt === localDay && (
    <aside
      className="daily-streak card"
      aria-label={t(
        "Мотивация на сегодня",
        "Daily motivation",
      )}
    >
      <Flame size={25} aria-hidden="true" />
      <div>
        <strong>
          {rhythm.todayDone
            ? t(
                "Сегодняшний шаг уже сделан!",
                "Today's step is complete!",
              )
            : streak
              ? t(
                  "Продолжим серию: " + streak + " дн.",
                  "Keep your " +
                    streak +
                    "-day streak going!",
                )
              : t(
                  "Новый день — новый старт",
                  "A new day, a fresh start",
                )}
        </strong>
        <p>
          {rhythm.todayDone
            ? t(
                "Отличная работа. Продолжай в своём темпе.",
                "Great work. Keep going at your own pace.",
              )
            : t(
                "Одна сохранённая фокус-сессия — ещё один день в серии.",
                "One saved focus session adds another day to your streak.",
              )}
        </p>
      </div>
      <button
        className="secondary"
        onClick={() => {
          setDailyPrompt("");
          setPage("focus");
        }}
      >
        {t("К фокусу", "Go to focus")}
      </button>
      <button
        className="icon"
        aria-label={t(
          "Закрыть мотивацию",
          "Dismiss motivation",
        )}
        onClick={() => setDailyPrompt("")}
      >
        <X size={18} />
      </button>
    </aside>
  )}
  <section className="hero">
    <div className="hero-copy">
      <div className="eyebrow hero-eyebrow">
        &gt;{" "}
        {t(
          "ТВОЯ ТРАЕКТОРИЯ / НЕ ОСТАНАВЛИВАЙСЯ",
          "YOUR PATH / KEEP MOVING",
        )}
      </div>
      <h1>
        {t("Учёба — это", "Make learning")}
        <br />
        <span>{t("система.", "a system.")}</span>
      </h1>
      <p>
        {t(
          "Маленькие действия. Видимый прогресс. Глубокое понимание. Продолжим с того места, где ты остановился.",
          "Small actions. Visible progress. Real understanding. Pick up where you left off.",
        )}
      </p>
      <div className="hero-actions">
        <button
          className="primary"
          disabled={!next}
          onClick={() => openLesson(course, next)}
        >
          {t("Продолжить", "Continue learning")}{" "}
          <ArrowUpRight size={17} />
        </button>
        <button
          className="ghost"
          onClick={() => setPage("focus")}
        >
          <Play size={15} />{" "}
          {t("Начать фокус", "Start focus")}
        </button>
      </div>
      <div className="hero-bottom">
        <span>
          <i className="tiny-led" /> SYSTEM / ACTIVE
        </span>
        <span>
          PROGRESS: {String(stats.percent).padStart(2, "0")}%
        </span>
      </div>
    </div>
    <PixelArt />
  </section>
  <div className="section-caption">
    <span>01 — {t("ТВОЯ СТАТИСТИКА", "YOUR NUMBERS")}</span>
    <span>
      {t(
        "ДАННЫЕ ИЗ ТВОИХ СЕССИЙ",
        "FROM YOUR STUDY SESSIONS",
      )}
    </span>
  </div>
  <section className="metrics">
    <div>
      <span>{t("ЭТА НЕДЕЛЯ", "THIS WEEK")}</span>
      <strong>
        {Math.floor(weekSeconds / 60)}
        <small>min</small>
      </strong>
      <p>
        {activeWeek} / 7 {t("активных дней", "active days")}
      </p>
    </div>
    <div>
      <span>{t("КУРС ПРОЙДЕН", "COURSE COMPLETION")}</span>
      <strong>
        {stats.percent}
        <small>%</small>
      </strong>
      <p>
        {stats.done} / {stats.total} {t("задач", "tasks")}
      </p>
    </div>
    <div>
      <span>{t("СЕРИЯ", "STUDY STREAK")}</span>
      <strong>
        {streak}
        <small>{t("дн.", "days")}</small>
      </strong>
      <p>
        {t(
          "Постоянство важнее темпа",
          "Consistency over intensity",
        )}
      </p>
    </div>
  </section>
  <LearningOverview key={course?.id} course={course} records={records} language={language} provider={provider} api={api} onAnalysis={onAnalysis} day={localDay} onStatistics={() => setPage("statistics")} />
  <div className="two-col">
    <section className="card next-card">
      <div className="section-head">
        <span className="eyebrow">
          02 / {t("СЛЕДУЮЩЕЕ ДЕЙСТВИЕ", "NEXT ACTION")}
        </span>
        <ArrowUpRight size={17} />
      </div>
      <div className="card-content">
        <span className="card-mono">
          {course?.title} / {next?.module}
        </span>
        <h2>{next?.title || t("Маршрут завершён", "Route complete")}</h2>
        <p>
          {next ? (next.route_after ? t("Рекомендованная практика", "Recommended practice") : t("Твой следующий урок", "Your next lesson")) + " · " + next.minutes + " min" : t("Практикум доступен для повторения", "Practice remains available for review")}
        </p>
      </div>
      <button
        className="inline-link"
        disabled={!next}
        onClick={() => openLesson(course, next)}
      >
        {next?.route_after ? t("Перейти к практике", "Open practice") : t("Перейти к уроку", "Open lesson")}{" "}
        <ArrowRight size={17} />
      </button>
    </section>
    <section className="card insight-card">
      <div className="section-head">
        <span className="eyebrow">
          03 /{" "}
          {t("НА ОСНОВЕ ПРОГРЕССА", "BASED ON YOUR DATA")}
        </span>
        <Sparkles size={17} />
      </div>
      <div className="card-content">
        <span className="card-mono">
          {t("ПЕРСОНАЛЬНОЕ НАБЛЮДЕНИЕ", "PERSONAL INSIGHT")}
        </span>
        <h2>{insightTitle}</h2>
        <p>{insightBody}</p>
      </div>
      <button
        className="inline-link"
        onClick={() => {
          openChat();
        }}
      >
        {t("Обсудить с наставником", "Discuss with mentor")}{" "}
        <ArrowRight size={17} />
      </button>
    </section>
  </div>
  <div className="section-caption">
    <span>04 — {t("УЧЕБНЫЙ РИТМ", "LEARNING RHYTHM")}</span>
    <button
      className="inline-link"
      onClick={() => setPage("calendar")}
    >
      {t("Вся активность", "All activity")}{" "}
      <ArrowUpRight size={15} />
    </button>
  </div>
  <Calendar
    month={month}
    setMonth={setMonth}
    days={days}
    t={t}
    language={language}
    records={records}
  />
  <div className="section-caption">
    <span>
      05 — {t("СЕРИЯ И ПРОГРЕСС", "STREAK & PROGRESS")}
    </span>
  </div>
  <StreakCard
    rhythm={rhythm}
    focusToday={focusToday}
    stats={stats}
    t={t}
    language={language}
    onFocus={() => setPage("focus")}
  />
</>
  );
}
