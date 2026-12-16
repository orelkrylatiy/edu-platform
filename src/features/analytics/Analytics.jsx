import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Sparkles, Clock, Target, Flame, TrendingUp } from "lucide-react";
import { collectMetrics, courseSnapshot } from "./metrics.js";

const duration = (seconds, t) => {
  const minutes = Math.round(seconds / 60);
  return minutes >= 60
    ? Math.floor(minutes / 60) + " " + t("ч", "h") + " " + minutes % 60 + " " + t("мин", "min")
    : minutes + " " + t("мин", "min");
};
const formatDate = (key, language) =>
  key
    ? new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric" }).format(new Date(key + "T12:00:00"))
    : "—";

export function LearningOverview({ course, records, language, insightStatus, onStatistics }) {
  const t = (ru, en) => (language === "ru" ? ru : en);
  const result = records["insight:" + course?.id] || null;
  const snapshot = useMemo(() => courseSnapshot(course, records), [course, records]);
  if (!course || !snapshot) return null;

  const units = [...course.lessons, ...(course.practice || [])];
  const unitIds = new Set(units.map((unit) => unit.id));
  const focusSeconds = Object.entries(records).reduce((sum, [key, value]) => {
    if (
      !key.startsWith("session:") ||
      !value ||
      !Number.isFinite(value.seconds) ||
      value.seconds <= 0 ||
      value.duration === 300 ||
      !(value.course === course.id || (!value.course && unitIds.has(value.lesson)))
    ) return sum;
    return sum + value.seconds;
  }, 0);
  const noteCount = Object.entries(records).filter(([key, value]) => {
    if (!key.startsWith("note:") || typeof value !== "string" || !value.trim()) return false;
    const id = key.slice(5);
    return unitIds.has(id) || id === course.id || id.startsWith(course.id + ":memo:");
  }).length;

  const statusText = {
    refreshing: t("Обновляем анализ по сохранённым данным…", "Updating analysis from saved evidence…"),
    waiting: t("Следующая попытка обновления — завтра.", "The next retry will be tomorrow."),
    unavailable: t("AI-провайдер не подключён. Факты и статистика доступны без него.", "No AI provider is configured. Facts and statistics remain available."),
    offline: t("Нет соединения. Анализ обновится при следующем входе онлайн.", "Offline. Analysis will refresh on the next online visit."),
    error: t("Не удалось обновить анализ. Повторим попытку позже.", "Analysis could not be refreshed. We will retry later."),
    current: t("Анализ автоматически обновляется раз в 7 дней.", "Analysis refreshes automatically every 7 days."),
  }[insightStatus] || t("Анализ проверяется при входе в рабочее пространство.", "Analysis is checked when the workspace opens.");

  return (
    <div className="learning-analytics">
      <section className="card course-facts">
        <div className="section-head">
          <span className="eyebrow">{t("ФАКТЫ ОБ ОБУЧЕНИИ", "LEARNING FACTS")}</span>
          <button className="inline-link" onClick={onStatistics}>
            {t("Подробная статистика", "Detailed statistics")} <ArrowUpRight size={16} />
          </button>
        </div>
        <h2>{course.title}</h2>
        <p>{t("Только зафиксированные результаты. Без прогноза даты окончания и оценки готовности к работе.", "Recorded results only. No course completion date or job-readiness prediction.")}</p>
        <div className="facts-grid">
          <div><span>{t("Обязательные задания", "Required tasks")}</span><strong>{snapshot.done}/{snapshot.total}</strong></div>
          <div><span>{t("Завершённые уроки", "Completed lessons")}</span><strong>{snapshot.completedLessons}/{snapshot.totalLessons}</strong></div>
          <div><span>{t("Фокус всего", "Total focus")}</span><strong>{duration(focusSeconds, t)}</strong></div>
          <div><span>{t("Сохранённые заметки", "Saved notes")}</span><strong>{noteCount}</strong></div>
        </div>
        <div className="facts-progress">
          <div className="section-head"><strong>{t("Завершённость основного маршрута", "Core route completion")}</strong><span>{snapshot.percent}%</span></div>
          <div className="forecast-bar" role="progressbar" aria-label={t("Завершённость курса", "Course completion")} aria-valuenow={snapshot.percent} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: snapshot.percent + "%" }} />
          </div>
        </div>
        <div className="facts-modules">
          <span className="eyebrow">{t("ПО МОДУЛЯМ", "BY MODULE")}</span>
          {snapshot.modules.map((module) => (
            <div className="module-progress" data-module={module.name} key={module.name}>
              <div className="section-head"><strong>{module.name}</strong><span>{module.done}/{module.total}</span></div>
              <div className="forecast-bar"><i style={{ width: (module.total ? module.done / module.total * 100 : 0) + "%" }} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="card ai-insight">
        <div className="section-head">
          <span className="eyebrow"><Sparkles size={16}/> {t("AI · АНАЛИЗ ОБУЧЕНИЯ", "AI · LEARNING ANALYSIS")}</span>
          <span className="eyebrow">{t("ЕЖЕНЕДЕЛЬНО", "WEEKLY")}</span>
        </div>
        <h2>{t("Что показывает фактическая работа?", "What does the actual work show?")}</h2>
        <p>{t("Анализ учитывает время фокуса, выполненные задания, сохранённые ответы и заметки этого курса. Галочки и время сами по себе не считаются доказательством глубокого понимания.", "The analysis uses focus time, completed tasks, saved answers and notes from this course. Checkmarks and time alone are not treated as proof of deep understanding.")}</p>
        <p className="insight-privacy">{t("При обновлении эти учебные данные передаются настроенному AI-провайдеру. Автоматическая проверка выполняется при входе, новый анализ создаётся не чаще одного раза в 7 дней.", "When refreshed, this learning data is sent to your configured AI provider. The app checks on entry and generates a new analysis no more than once every 7 days.")}</p>
        <div className="analysis-status" role="status">{statusText}</div>
        {result && (
          <div className="analysis-result" aria-live="polite">
            <small>{result.provider || "AI"} · {result.generated_at ? new Date(result.generated_at).toLocaleString(language) : t("На момент запроса", "As of request")}</small>
            <div>{result.analysis}</div>
          </div>
        )}
      </section>
    </div>
  );
}

export function StatisticsPage({ course, records, courses, language, day }) {
  const t = (ru, en) => (language === "ru" ? ru : en);
  const [period, setPeriod] = useState(7);
  const [scope, setScope] = useState("all");
  const [series, setSeries] = useState("seconds");
  const progressCourses = useMemo(
    () => courses.map((item) => ({ item, snapshot: courseSnapshot(item, records) })).filter(({ snapshot }) => snapshot && snapshot.done > 0),
    [courses, records],
  );
  const selected = scope === "all" ? undefined : progressCourses.find(({ item }) => item.id === scope)?.item;
  useEffect(() => {
    if (scope !== "all" && !selected) setScope("all");
  }, [scope, selected]);
  const metrics = useMemo(() => collectMetrics(records, selected, new Date(day + "T12:00:00"), period), [records, selected, period, day]);
  const prior = useMemo(() => {
    const date = new Date(day + "T12:00:00");
    date.setDate(date.getDate() - period);
    return collectMetrics(records, selected, date, period);
  }, [records, selected, period, day]);
  const activeSnapshot = useMemo(() => courseSnapshot(course, records), [course, records]);
  const breakdownCourse = selected || (activeSnapshot?.done > 0 ? course : progressCourses[0]?.item || null);
  const snapshot = useMemo(() => courseSnapshot(breakdownCourse, records), [breakdownCourse, records]);
  const diff = Math.round((metrics.seconds - prior.seconds) / 60);
  return (
    <div className="learning-analytics statistics-page">
      <header className="page-title">
        <span className="eyebrow">LEARNING / ANALYTICS</span>
        <h1>{t("Статистика обучения", "Learning statistics")}</h1>
        <p>{t("Ритм, усилия и результаты — на основе сохранённых данных.", "Rhythm, effort and results based on saved data.")}</p>
      </header>
      <div className="analytics-controls">
        <div className="analytics-period" role="group" aria-label={t("Период", "Period")}>
          {[[1, t("Сегодня", "Today")], [7, t("7 дней", "7 days")], [30, t("30 дней", "30 days")]].map(([n, label]) => (
            <button key={n} className={period === n ? "selected" : ""} aria-pressed={period === n} onClick={() => setPeriod(n)}>{label}</button>
          ))}
        </div>
        <select aria-label={t("Курс статистики", "Statistics course")} value={scope} onChange={(event) => setScope(event.target.value)}>
          <option value="all">{t("Все курсы", "All courses")}</option>
          {progressCourses.map(({ item }) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
      </div>
      <div className="analytics-kpis">
        {[
          [Clock, t("Фокус", "Focus"), duration(metrics.seconds, t)],
          [Target, t("Отмечено задач", "Tasks checked"), metrics.tasks],
          [Flame, t("Активных дней", "Active days"), metrics.active + "/" + period],
          [TrendingUp, t("Сессий", "Sessions"), metrics.sessions],
        ].map(([Icon, label, value]) => (
          <section key={label} className="card analytics-kpi"><Icon size={20}/><span>{label}</span><strong>{value}</strong></section>
        ))}
      </div>
      <section className="card activity-chart">
        <div className="section-head">
          <h2>{series === "seconds" ? t("Динамика фокуса", "Focus trend") : t("Динамика задач", "Task trend")}</h2>
          <span className="eyebrow">{series === "seconds"
            ? (diff >= 0 ? "+" : "") + diff + " " + t("мин к предыдущему периоду", "min vs previous period")
            : (metrics.tasks - prior.tasks >= 0 ? "+" : "") + (metrics.tasks - prior.tasks) + " " + t("задач к предыдущему периоду", "tasks vs previous period")}</span>
        </div>
        <div className="analytics-period" role="group" aria-label={t("Показатель графика", "Chart metric")}>
          <button aria-pressed={series === "seconds"} className={series === "seconds" ? "selected" : ""} onClick={() => setSeries("seconds")}>{t("Время", "Time")}</button>
          <button aria-pressed={series === "tasks"} className={series === "tasks" ? "selected" : ""} onClick={() => setSeries("tasks")}>{t("Задания", "Tasks")}</button>
        </div>
        <div className="analytics-bars" role="list" aria-label={series === "seconds" ? t("Фокус по дням", "Daily focus") : t("Задания по дням", "Daily tasks")}>
          {metrics.days.map((item) => {
            const tooltip = item.key + " · " + duration(item.seconds, t) + " · " + item.tasks + " " + t("задач", "tasks") + " · " + item.sessions + " " + t("сессий", "sessions");
            return (
              <div key={item.key} role="listitem" className="analytics-day" tabIndex={0} data-tooltip={tooltip} aria-label={tooltip} title={tooltip}>
                <span className="sr-only">{tooltip}</span>
                <i style={{ height: (item[series] / Math.max(1, ...metrics.days.map((entry) => entry[series])) * 100) + "%" }} />
                <small>{item.key.slice(8)}</small>
              </div>
            );
          })}
        </div>
        <div className="analytics-chart-footer"><span>{metrics.days[0].key}</span><span>{metrics.days.at(-1).key}</span></div>
      </section>
      <div className="analytics-insights">
        <section className="card"><span className="eyebrow">{t("РИТМ", "RHYTHM")}</span><h2>{metrics.streak.current} {t("дней подряд", "days in a row")}</h2><p>{t("Лучшая серия", "Best streak")}: {metrics.streak.best} · {t("Средняя сессия", "Average session")}: {duration(metrics.sessions ? metrics.seconds / metrics.sessions : 0, t)}</p></section>
        <section className="card"><span className="eyebrow">{t("ИНСАЙТ", "INSIGHT")}</span><h2>{metrics.seconds ? t("Самый продуктивный день", "Highest focus day") : t("Начни с одной сессии", "Start with one session")}</h2><p>{metrics.seconds ? formatDate(metrics.best.key, language) + " · " + duration(metrics.best.seconds, t) : t("Нет сохранённых фокус-сессий в этом периоде.", "No saved focus sessions in this period.")}</p><p>{t("Задачи без исторической даты не включены в период. Фокус старых сессий без курса учитывается только в общей статистике.", "Undated historical tasks are excluded from periods. Older sessions without course attribution count only in overall totals.")}</p></section>
      </div>
      <section className="card analytics-courses">
        <h2>{t("Прогресс по курсам", "Course progress")}</h2>
        {progressCourses.length ? progressCourses.map(({ item, snapshot: stats }) => (
          <div key={item.id} className="course-progress-row">
            <div className="section-head"><strong>{item.title}</strong><span>{stats.done}/{stats.total} · {stats.percent}%</span></div>
            <div className="forecast-bar"><i style={{ width: stats.percent + "%" }} /></div>
          </div>
        )) : <p>{t("Пока нет курсов с отмеченными обязательными заданиями.", "No courses have completed required tasks yet.")}</p>}
      </section>
      {snapshot && (
        <section className="card analytics-courses">
          <h2>{t("Разбор по темам", "Module breakdown")} · {breakdownCourse.title}</h2>
          {snapshot.modules.map((module) => (
            <div className="module-progress" data-module={module.name} key={module.name}>
              <div className="section-head"><strong>{module.name}</strong><span>{module.done}/{module.total}</span></div>
              <div className="forecast-bar"><i style={{ width: (module.total ? module.done / module.total * 100 : 0) + "%" }} /></div>
            </div>
          ))}
          <h2>{t("Самооценка компетенций", "Skill self-assessment")}</h2>
          {snapshot.skillRatings.length ? snapshot.skillRatings.map((item) => <div className="section-head" key={item.skill}><span>{item.skill}</span><strong>{item.score}/4</strong></div>) : <p>{t("Пока нет оценок. Заполни компетенции в настройках курса.", "No ratings yet. Fill in competencies in course settings.")}</p>}
          <h2>{t("Критерии оценки", "Assessment criteria")}</h2>
          {snapshot.rubric.length ? snapshot.rubric.map((item) => <div className="section-head" key={item.title}><span>{item.title}</span><strong>{item.score}/{item.max}</strong></div>) : <p>{t("Нет сохранённых оценок по критериям.", "No saved rubric ratings.")}</p>}
        </section>
      )}
    </div>
  );
}
