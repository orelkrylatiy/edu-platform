import { useState, useMemo } from "react";
import { ArrowUpRight, Sparkles, Clock, Target, Flame, TrendingUp } from "lucide-react";
import { collectMetrics, courseForecast, preparationDate } from "./metrics.js";

const duration = (seconds, t) => {
  const minutes = Math.round(seconds / 60);
  return minutes >= 60 ? Math.floor(minutes / 60) + " " + t("ч", "h") + " " + minutes % 60 + " " + t("мин", "min") : minutes + " " + t("мин", "min");
};
const formatDate = (key, language) => key ? new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric" }).format(new Date(key + "T12:00:00")) : "—";

function Forecast({ course, forecast, language, day }) {
  const t = (ru, en) => language === "ru" ? ru : en;
  const [hours, setHours] = useState(20);
  if (!forecast) return null;
  const scenario = preparationDate(forecast, hours, new Date(day + "T12:00:00"));
  return (
    <section className="card analytics-forecast">
      <div className="section-head"><span className="eyebrow">{t("ПРОГНОЗ ОБУЧЕНИЯ", "LEARNING FORECAST")}</span><TrendingUp size={21}/></div>
      <div className="forecast-layout">
        <div><span className="muted">{t("Ориентир завершения курса", "Estimated course finish")}</span>
          <h2>{forecast.total > 0 && forecast.done === forecast.total ? t("Основной маршрут пройден", "Core route complete") : forecast.eta ? formatDate(forecast.eta, language) : t("Пока мало данных", "Not enough data yet")}</h2>
          <p>{forecast.eta ? t("Оценка по последним 28 дням, включая дни отдыха. Не обещание и не дата готовности к работе.", "Estimate from the last 28 days, including rest days. Not a promise or a job-readiness date.") : t("Сохраняй фокус-сессии и отмечай выполненные задания. Для прогноза нужны минимум три дня с фокусом.", "Save focus sessions and mark tasks complete. At least three focus days are needed.")}</p>
          <div className="forecast-bar" role="progressbar" aria-label={t("Прогресс курса", "Course progress")} aria-valuenow={forecast.percent} aria-valuemin={0} aria-valuemax={100}><i style={{width: forecast.percent + "%"}}/></div>
          <small>{forecast.done}/{forecast.total} {t("обязательных задач", "required tasks")} · {forecast.percent}%</small>
        </div>
        <div className="forecast-grid">
          <div><span>{t("Темп задач / нед.", "Tasks / week")}</span><strong>{forecast.tasksPerWeek.toFixed(1)}</strong></div>
          <div><span>{t("Фокус / нед.", "Focus / week")}</span><strong>{duration(forecast.minutesPerWeek * 60, t)}</strong></div>
          <div><span>{t("Оценка остатка", "Estimated work left")}</span><strong>{duration(forecast.remaining * 60, t)}</strong></div>
          <div><span>{t("Контрольные задания", "Checkpoints")}</span><strong>{forecast.passed}/{forecast.gates}</strong></div>
        </div>
      </div>
      <div className="readiness-plan"><div><span className="eyebrow">{t("СЦЕНАРИЙ ПОДГОТОВКИ К РАБОТЕ", "JOB PREPARATION SCENARIO")}</span><h2>{scenario ? formatDate(scenario, language) : "—"}</h2><p>{t("После основного маршрута — дополнительная практика, портфолио и пробные интервью. Это плановая дата при сохранении темпа, а не оценка трудоустройства. Для неполных профессиональных треков нужно пройти следующие этапы.", "After the core route: extra practice, portfolio and mock interviews. A planning date at current pace, not an employment prediction. Incomplete career tracks also require later stages.")}</p></div><label>{t("Дополнительная подготовка", "Extra preparation")}<select value={hours} onChange={(e) => setHours(Number(e.target.value))}>{[10,20,40,60,100].map((n) => <option key={n} value={n}>{n} {t("ч", "h")}</option>)}</select></label></div>
      <div className="readiness-note"><Target size={19}/><div><strong>{t("Готовность к работе — отдельная цель", "Job readiness is a separate goal")}</strong><p>{t("Пройти курс недостаточно: решай новые задачи без подсказок, собери портфолио, пройди пробное собеседование. Самооценка и галочки не подтверждают компетентность.", "Completion is not mastery: solve unfamiliar tasks independently, build a portfolio, and pass mock interviews. Self-ratings and checkmarks are not proof.")} {forecast.skillRatings.length}/{course.skills.length} {t("компетенций оценено.", "skills self-rated.")}</p></div></div>
    </section>
  );
}

export function LearningOverview({ course, records, language, provider, api, onStatistics, onAnalysis, day }) {
  const t = (ru, en) => language === "ru" ? ru : en;
  const result = records["insight:" + course?.id] || null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const forecast = useMemo(() => courseForecast(course, records, new Date(day + "T12:00:00")), [course, records, day]);
  async function analyze() {
    setBusy(true); setError("");
    try { onAnalysis(await api("insights", { method: "POST", body: JSON.stringify({ course_id: course.id, provider, language }) })); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  if (!course) return null;
  return <div className="learning-analytics">
    <Forecast course={course} forecast={forecast} language={language} day={day}/>
    <section className="card ai-insight">
      <div className="section-head"><span className="eyebrow"><Sparkles size={16}/> {t("AI · ЛИЧНЫЙ АНАЛИЗ", "AI · PERSONAL ANALYSIS")}</span><button className="inline-link" onClick={onStatistics}>{t("Вся статистика", "All statistics")} <ArrowUpRight size={16}/></button></div>
      <h2>{t("Как движется твоё обучение?", "How is your learning going?")}</h2>
      <p>{t("Наставник анализирует прогресс, фокус, контрольные задания и самооценки. Запрос отправляет агрегированные показатели провайдеру AI и расходует один запрос лимита.", "The mentor analyzes progress, focus, checkpoints and self-ratings. This sends aggregate metrics to the AI provider and uses one request from your quota.")}</p>
      <button className="secondary" disabled={busy} onClick={analyze}><Sparkles size={16}/>{busy ? t("Анализируем…", "Analyzing…") : result ? t("Обновить анализ", "Refresh analysis") : t("Получить AI-анализ", "Get AI analysis")}</button>
      {error && <p role="alert">{error}</p>}
      {result && <div className="analysis-result" aria-live="polite"><small>{result.provider} · {result.generated_at ? new Date(result.generated_at).toLocaleString(language) : t("На момент запроса", "As of request")}</small><div>{result.analysis}</div></div>}
    </section>
  </div>;
}

export function StatisticsPage({ course, records, courses, language, day }) {
  const t = (ru, en) => language === "ru" ? ru : en;
  const [period, setPeriod] = useState(7);
  const [scope, setScope] = useState("all");
  const [series, setSeries] = useState("seconds");
  const selected = scope === "all" ? undefined : courses.find((item) => item.id === scope);
  const metrics = useMemo(() => collectMetrics(records, selected, new Date(day + "T12:00:00"), period), [records, selected, period, day]);
  const prior = useMemo(() => {
    const date = new Date(day + "T12:00:00"); date.setDate(date.getDate() - period);
    return collectMetrics(records, selected, date, period);
  }, [records, selected, period, day]);
  const forecastCourse = selected || course;
  const forecast = useMemo(() => courseForecast(forecastCourse, records, new Date(day + "T12:00:00")), [forecastCourse, records, day]);
  const max = Math.max(1, ...metrics.days.map((day) => day[series]));
  const diff = Math.round((metrics.seconds - prior.seconds) / 60);
  return <div className="learning-analytics statistics-page">
    <header className="page-title"><span className="eyebrow">LEARNING / ANALYTICS</span><h1>{t("Статистика обучения", "Learning statistics")}</h1><p>{t("Ритм, усилия и результаты — на основе сохранённых данных.", "Rhythm, effort and results based on saved data.")}</p></header>
    <div className="analytics-controls">
      <div className="analytics-period" role="group" aria-label={t("Период", "Period")}>{[[1,t("Сегодня","Today")],[7,t("7 дней","7 days")],[30,t("30 дней","30 days")]].map(([n,label]) => <button key={n} className={period === n ? "selected" : ""} aria-pressed={period === n} onClick={() => setPeriod(n)}>{label}</button>)}</div>
      <select aria-label={t("Курс статистики", "Statistics course")} value={scope} onChange={(e) => setScope(e.target.value)}><option value="all">{t("Все курсы", "All courses")}</option>{courses.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
    </div>
    <div className="analytics-kpis">
      {[[Clock,t("Фокус", "Focus"),duration(metrics.seconds,t)],[Target,t("Отмечено задач", "Tasks checked"),metrics.tasks],[Flame,t("Активных дней", "Active days"),metrics.active + "/" + period],[TrendingUp,t("Сессий", "Sessions"),metrics.sessions]].map(([Icon,label,value]) => <section key={label} className="card analytics-kpi"><Icon size={20}/><span>{label}</span><strong>{value}</strong></section>)}
    </div>
    <section className="card activity-chart"><div className="section-head"><h2>{series === "seconds" ? t("Динамика фокуса", "Focus trend") : t("Динамика задач", "Task trend")}</h2><span className="eyebrow">{series === "seconds" ? (diff >= 0 ? "+" : "") + diff + " " + t("мин к предыдущему периоду", "min vs previous period") : (metrics.tasks - prior.tasks >= 0 ? "+" : "") + (metrics.tasks - prior.tasks) + " " + t("задач к предыдущему периоду", "tasks vs previous period")}</span></div>
      <div className="analytics-period" role="group" aria-label={t("Показатель графика", "Chart metric")}><button aria-pressed={series === "seconds"} className={series === "seconds" ? "selected" : ""} onClick={() => setSeries("seconds")}>{t("Время", "Time")}</button><button aria-pressed={series === "tasks"} className={series === "tasks" ? "selected" : ""} onClick={() => setSeries("tasks")}>{t("Задания", "Tasks")}</button></div>
      <div className="analytics-bars" role="list" aria-label={series === "seconds" ? t("Фокус по дням", "Daily focus") : t("Задания по дням", "Daily tasks")}>{metrics.days.map((day) => <div key={day.key} role="listitem" className="analytics-day" title={day.key + " · " + (series === "seconds" ? duration(day.seconds,t) : day.tasks + " " + t("задач", "tasks"))}><span className="sr-only">{day.key}: {duration(day.seconds,t)}, {day.tasks} {t("задач", "tasks")}</span><i style={{height: (day[series] / max * 100) + "%"}}/><small>{day.key.slice(8)}</small></div>)}</div>
      <div className="analytics-chart-footer"><span>{metrics.days[0].key}</span><span>{metrics.days.at(-1).key}</span></div>
    </section>
    <div className="analytics-insights">
      <section className="card"><span className="eyebrow">{t("РИТМ", "RHYTHM")}</span><h2>{metrics.streak.current} {t("дней подряд", "days in a row")}</h2><p>{t("Лучшая серия", "Best streak")}: {metrics.streak.best} · {t("Средняя сессия", "Average session")}: {duration(metrics.sessions ? metrics.seconds / metrics.sessions : 0,t)}</p></section>
      <section className="card"><span className="eyebrow">{t("ИНСАЙТ", "INSIGHT")}</span><h2>{metrics.seconds ? t("Самый продуктивный день", "Highest focus day") : t("Начни с одной сессии", "Start with one session")}</h2><p>{metrics.seconds ? formatDate(metrics.best.key,language) + " · " + duration(metrics.best.seconds,t) : t("Нет сохранённых фокус-сессий в этом периоде.", "No saved focus sessions in this period.")}</p><p>{t("Задачи без исторической даты не включены в период. Фокус старых сессий без курса учитывается только в общей статистике.", "Undated historical tasks are excluded from periods. Older sessions without course attribution count only in overall totals.")}</p></section>
    </div>
    <section className="card analytics-courses"><h2>{t("Прогресс по курсам", "Course progress")}</h2>{courses.map((item) => {const p = courseForecast(item,records); return <div key={item.id}><div className="section-head"><strong>{item.title}</strong><span>{p.done}/{p.total} · {p.percent}%</span></div><div className="forecast-bar"><i style={{width:p.percent+"%"}}/></div></div>;})}</section>
    {forecast && <section className="card analytics-courses">
      <h2>{t("Разбор по темам", "Module breakdown")} · {forecastCourse.title}</h2>
      {forecast.modules.map((module) => <div key={module.name}><div className="section-head"><strong>{module.name}</strong><span>{module.done}/{module.total}</span></div><div className="forecast-bar"><i style={{width: (module.total ? module.done / module.total * 100 : 0) + "%"}}/></div></div>)}
      <h2>{t("Самооценка компетенций", "Skill self-assessment")}</h2>
      {forecast.skillRatings.length ? forecast.skillRatings.map((item) => <div className="section-head" key={item.skill}><span>{item.skill}</span><strong>{item.score}/4</strong></div>) : <p>{t("Пока нет оценок. Заполни компетенции в настройках курса.", "No ratings yet. Fill in competencies in course settings.")}</p>}
      <h2>{t("Критерии оценки", "Assessment criteria")}</h2>
      {forecast.rubric.length ? forecast.rubric.map((item) => <div className="section-head" key={item.title}><span>{item.title}</span><strong>{item.score}/{item.max}</strong></div>) : <p>{t("Нет сохранённых оценок по критериям.", "No saved rubric ratings.")}</p>}
    </section>}
    <Forecast course={forecastCourse} forecast={forecast} language={language} day={day}/>
  </div>;
}
