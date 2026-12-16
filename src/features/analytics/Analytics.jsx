import { useState, useMemo, useEffect, useRef } from "react";
import { ArrowUpRight, Sparkles, Clock, Target, Flame, TrendingUp } from "lucide-react";
import { collectMetrics } from "./metrics.js";
import { progress, rubricScore } from "../../learning.js";

const duration = (seconds, t) => {
  const minutes = Math.round(seconds / 60);
  return minutes >= 60 ? Math.floor(minutes / 60) + " " + t("ч", "h") + " " + minutes % 60 + " " + t("мин", "min") : minutes + " " + t("мин", "min");
};
const formatDate = (key, language) => key ? new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric" }).format(new Date(key + "T12:00:00")) : "—";

function CourseCompletion({course,records,language}) {
 const t=(ru,en)=>language==="ru"?ru:en;
 const tasks=course.lessons.flatMap(l=>l.tasks.filter(x=>!x.optional)),done=tasks.filter(x=>records["task:"+x.id]===true).length;
 const lessons=course.lessons.filter(l=>l.tasks.some(x=>!x.optional)),complete=lessons.filter(l=>l.tasks.filter(x=>!x.optional).every(x=>records["task:"+x.id]===true)).length;
 return <section className="card course-completion"><div className="section-head"><span className="eyebrow">{t("ЗАВЕРШЁННОСТЬ КУРСА","COURSE COMPLETION")}</span><strong>{tasks.length?Math.round(done/tasks.length*100):0}%</strong></div><div className="completion-track"><i style={{width:(tasks.length?done/tasks.length*100:0)+"%"}}/></div><div className="completion-facts"><span>{done}/{tasks.length} {t("обязательных задач","required tasks")}</span><span>{complete}/{lessons.length} {t("уроков завершено","lessons complete")}</span></div></section>;
}

export function LearningOverview({course,records,language,provider,api,onStatistics,onAnalysis,day}) {
 const t=(ru,en)=>language==="ru"?ru:en,result=records["insight:"+course?.id]||null,[busy,setBusy]=useState(false),[error,setError]=useState(""),attempted=useRef("");
 async function analyze(automatic=false){if(!course||busy)return;setBusy(true);setError("");try{onAnalysis(await api("insights",{method:"POST",body:JSON.stringify({course_id:course.id,provider,language})}))}catch(e){if(!automatic)setError(e.message)}finally{setBusy(false)}}
 useEffect(()=>{if(!course||!day||attempted.current===course.id)return;attempted.current=course.id;const last=result?.generated_at?new Date(result.generated_at).getTime():0;if(Date.now()-last>=7*24*60*60*1000)void analyze(true)},[course?.id,day,result?.generated_at]);
 if(!course)return null;
 return <div className="learning-analytics"><CourseCompletion course={course} records={records} language={language}/><section className="card ai-insight"><div className="section-head"><span className="eyebrow"><Sparkles size={16}/> {t("AI · АНАЛИЗ ОБУЧЕНИЯ","AI · LEARNING ANALYSIS")}</span><button className="inline-link" onClick={onStatistics}>{t("Вся статистика","All statistics")} <ArrowUpRight size={16}/></button></div><h2>{t("Факты и динамика обучения","Learning facts and trends")}</h2><p>{t("Раз в неделю анализ обновляется автоматически при открытии курса по времени фокуса, выполненным задачам, этапам и заметкам. Можно обновить вручную.","Analysis refreshes weekly when you open the course, using focus time, completed tasks, course stages and notes. You can refresh manually.")}</p><button className="secondary" disabled={busy} onClick={()=>void analyze(false)}><Sparkles size={16}/>{busy?t("Анализируем…","Analyzing…"):result?t("Обновить анализ","Refresh analysis"):t("Получить анализ","Get analysis")}</button>{error&&<p role="alert">{error}</p>}{result&&<div className="analysis-result" aria-live="polite"><small>{result.provider} · {result.generated_at?new Date(result.generated_at).toLocaleString(language):t("На момент запроса","At request time")}</small><div>{result.analysis}</div></div>}</section></div>;
}

export function StatisticsPage({ course, records, courses, language, day }) {
  const t = (ru, en) => language === "ru" ? ru : en;
  const [period, setPeriod] = useState(7);
  const [scope, setScope] = useState(course?.id || "all");
  const [series, setSeries] = useState("seconds");
  const selected = scope === "all" ? undefined : courses.find((item) => item.id === scope) || course;
  const metrics = useMemo(() => collectMetrics(records, selected, new Date(day + "T12:00:00"), period), [records, selected, period, day]);
  const prior = useMemo(() => {
    const date = new Date(day + "T12:00:00"); date.setDate(date.getDate() - period);
    return collectMetrics(records, selected, date, period);
  }, [records, selected, period, day]);
  const max = Math.max(1, ...metrics.days.map((day) => day[series]));
  const breakdownCourse=selected||course;
  const courseStats=breakdownCourse?progress(breakdownCourse,records):{done:0,total:0,percent:0};
  const modules=breakdownCourse?Object.entries(breakdownCourse.lessons.reduce((groups,lesson)=>{const name=lesson.module||"—";const row=groups[name]||{done:0,total:0};for(const task of lesson.tasks.filter(x=>!x.optional)){row.total++;if(records["task:"+task.id]===true)row.done++;}groups[name]=row;return groups},{})).map(([name,row])=>({name,...row})):[];
  const skillRatings=(breakdownCourse?.skills||[]).map(skill=>({skill,score:records["skill:"+breakdownCourse.id+":"+skill]})).filter(x=>Number.isInteger(x.score));
  const rubric=(breakdownCourse?.rubric||[]).map(item=>({title:item.title,max:item.max??2,score:rubricScore(breakdownCourse,item,records)})).filter(x=>Number.isInteger(x.score));
  const diff = Math.round((metrics.seconds - prior.seconds) / 60);
  return <div className="learning-analytics statistics-page">
    <header className="page-title"><span className="eyebrow">LEARNING / ANALYTICS</span><h1>{t("Статистика обучения", "Learning statistics")}</h1><p>{t("Ритм, усилия и результаты — на основе сохранённых данных.", "Rhythm, effort and results based on saved data.")}</p></header>
    <div className="analytics-controls">
      <div className="analytics-period" role="group" aria-label={t("Период", "Period")}>{[[1,t("Сегодня","Today")],[7,t("7 дней","7 days")],[30,t("30 дней","30 days")]].map(([n,label]) => <button key={n} className={period === n ? "selected" : ""} aria-pressed={period === n} onClick={() => setPeriod(n)}>{label}</button>)}</div>
      <select aria-label={t("Курс статистики", "Statistics course")} value={scope} onChange={(e) => setScope(e.target.value)}><option value="all">{t("Все курсы", "All courses")}</option>{courses.filter(item=>item.id===course?.id || collectMetrics(records,item,new Date(day+"T12:00:00"),30).seconds>0 || collectMetrics(records,item,new Date(day+"T12:00:00"),30).tasks>0).map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select>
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
    <section className="card analytics-courses"><h2>{t("Завершённость курсов с активностью","Completion for active courses")}</h2>{courses.filter(item=>item.id===course?.id||collectMetrics(records,item,new Date(day+"T12:00:00"),30).seconds>0||collectMetrics(records,item,new Date(day+"T12:00:00"),30).tasks>0).map(item=>{const p=progress(item,records);return <div key={item.id}><div className="section-head"><strong>{item.title}</strong><span>{p.done}/{p.total} · {p.percent}%</span></div><div className="forecast-bar"><i style={{width:p.percent+"%"}}/></div></div>;})}</section>
    <section className="card analytics-courses"><h2>{t("Разбор по темам","Module breakdown")} · {breakdownCourse?.title}</h2>{modules.map(module=><div key={module.name}><div className="section-head"><strong>{module.name}</strong><span>{module.done}/{module.total}</span></div><div className="forecast-bar"><i style={{width:(module.total?module.done/module.total*100:0)+"%"}}/></div></div>)}<h2>{t("Самооценка компетенций","Skill self-assessment")}</h2>{skillRatings.length?skillRatings.map(item=><div className="section-head" key={item.skill}><span>{item.skill}</span><strong>{item.score}/4</strong></div>):<p>{t("Пока нет оценок.","No ratings yet.")}</p>}<h2>{t("Критерии оценки","Assessment criteria")}</h2>{rubric.length?rubric.map(item=><div className="section-head" key={item.title}><span>{item.title}</span><strong>{item.score}/{item.max}</strong></div>):<p>{t("Нет сохранённых оценок.","No saved rubric ratings.")}</p>}</section>
  </div>;
}
