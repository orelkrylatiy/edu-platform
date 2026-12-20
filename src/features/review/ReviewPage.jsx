import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Brain, CalendarClock, CheckCircle2, Clock3, RotateCcw } from "lucide-react";
import { PageTitle } from "../../components/WorkspacePrimitives.jsx";
import { reviewBank } from "./review-bank.js";
import { buildReviewQueue, nextReviewState, reviewSourceLinks } from "./schedule.js";

const DAILY_LIMIT = 5;
function dateLabel(value, language) {
  return new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en", { day: "numeric", month: "short" }).format(new Date(value));
}

function ReviewTask({ item, lesson, index, total, t, onRate, onOpenLesson }) {
  const [answer, setAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [saving, setSaving] = useState(false);
  async function rate(value) {
    setSaving(true);
    await onRate(item, value);
    setSaving(false);
  }
  return (
    <section className="card review-task" data-testid="review-task">
      <div className="section-head">
        <span className="eyebrow">{item.module.toUpperCase()} / {t("ПОВТОРЕНИЕ", "REVIEW")}</span>
        <span className="review-task-count">{index + 1} / {total}</span>
      </div>
      <h2>{item.title}</h2>
      <p className="review-prompt">{item.prompt}</p>
      {item.sourceExercise && <p><a href={item.sourceExercise.url} target="_blank" rel="noopener noreferrer">{item.sourceExercise.label}</a> · {t("оригинальная задача, можно проверить там", "original exercise, you can check there")}</p>}
      {item.starter && <pre className="review-code"><code>{item.starter}</code></pre>}
      <label className="review-answer-label" htmlFor="review-answer">{t("Твоё решение", "Your solution")}</label>
      <textarea id="review-answer" className="review-answer" rows={5} value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder={t("Реши задачу самостоятельно. Можно написать код или краткий расчёт…", "Solve it independently. Write code or a short calculation…")} />
      {!revealed ? (
        <button className="primary" onClick={() => setRevealed(true)}>{answer.trim() ? t("Показать эталон и критерии", "Reveal solution and checks") : t("Не вспомнил — показать эталон", "Forgot — reveal solution")} <ArrowRight size={15}/></button>
      ) : (
        <div className="review-solution" aria-live="polite">
          <div className="section-head"><strong>{t("Эталонное решение", "Reference solution")}</strong><span className="eyebrow">{t("СВЕРЬ СВОЙ ОТВЕТ", "COMPARE")}</span></div>
          <pre className="review-code"><code>{item.solution}</code></pre>
          <p><strong>{t("Что проверить:", "What to check:")}</strong> {item.checks}</p>
          <p className="muted">{t("Решение проверяется самостоятельно по критериям. Платформа не выдаёт текстовое совпадение за корректное выполнение кода.", "Compare your work against the criteria. The platform does not pretend that text matching is code execution.")}</p>
          {reviewSourceLinks(lesson).length > 0 && (
            <details className="review-source-links">
              <summary>{t("Материалы и оригинальные задания урока", "Lesson resources and original exercises")}</summary>
              <p className="muted">{t("Если есть пробел, вернись к источнику или проверь навык на оригинальной задаче. Повторно сдавать уже принятое задание не нужно.", "If needed, revisit the source or check the skill on the original exercise. No resubmission is required.")}</p>
              <ul>{reviewSourceLinks(lesson).map(({ label, url }) => (
                <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}</ul>
            </details>
          )}
          <div className="review-rating">
            <button className="secondary" disabled={saving} onClick={() => void rate("again")}><RotateCcw size={15}/> {t("Не вспомнил · 1 день", "Forgot · 1 day")}</button>
            <button className="secondary" disabled={saving} onClick={() => void rate("hard")}>{t("С трудом · 3 дня", "Hard · 3 days")}</button>
            <button className="primary" disabled={saving} onClick={() => void rate("good")}><CheckCircle2 size={15}/> {t("Уверенно", "Got it")}</button>
          </div>
        </div>
      )}
      <div className="review-source">
        <BookOpen size={15}/>
        <button className="text-button" onClick={() => onOpenLesson(item.lessonId)}>{t("Открыть исходный урок", "Open source lesson")} <ArrowRight size={14}/></button>
        <span className="muted">{t("Первое повторение через 7 дней после завершения урока", "First review is 7 days after lesson completion")}</span>
      </div>
    </section>
  );
}

export function ReviewPage({ enrolledCourses, records, save, openLesson, setPage, t, language }) {
  const course = enrolledCourses.find((item) => item.id === "ml-foundations");
  const states = useMemo(() => Object.fromEntries(reviewBank.map((item) => [item.id, records["settings:review:" + item.id] || {}])), [records]);
  const queue = useMemo(() => buildReviewQueue(course, records, reviewBank, states), [course, records, states]);
  const completedToday = reviewBank.filter((item) => {
    const stamp = states[item.id]?.lastReviewedAt;
    return stamp && new Date(stamp).toDateString() === new Date().toDateString();
  }).length;
  const totalDue = queue.due.length;
  const [sessionDone, setSessionDone] = useState({ day: "", ids: [] });
  const day = new Date().toDateString();
  const sessionIds = sessionDone.day === day ? sessionDone.ids : [];
  const available = queue.due.filter((item) => !sessionIds.includes(item.id));
  const todayCount = Math.max(completedToday, sessionIds.length);
  const remainingToday = Math.max(0, DAILY_LIMIT - todayCount);
  const session = available.slice(0, remainingToday);
  const todayTarget = Math.min(DAILY_LIMIT, completedToday + totalDue);
  const [activeId, setActiveId] = useState("");
  const active = session.find((item) => item.id === activeId) || session[0];
  const nextUpcoming = queue.upcoming.slice(0, 5);
  const completedPercent = queue.totalLessons ? Math.round(queue.completedLessons / queue.totalLessons * 100) : 0;

  async function rate(item, rating) {
    const next = nextReviewState(item.state, rating);
    const ok = await save("settings", "review:" + item.id, next);
    if (ok) {
      setSessionDone((old) => ({ day, ids: [...(old.day === day ? old.ids : []), item.id] }));
      setActiveId("");
    }
  }

  function openSource(lessonId) {
    if (course) {
      const lesson = course.lessons.find((item) => item.id === lessonId);
      if (lesson) openLesson(course, lesson);
    }
  }

  if (!course) {
    return (
      <div className="review-page">
        <PageTitle eyebrow="LEARNING / REVIEW" title={t("Повторение", "Review")} />
        <section className="card review-empty">
          <Brain size={28}/>
          <h2>{t("Сначала начни Stage 1", "Start Stage 1 first")}</h2>
          <p>{t("Банк практических повторений сейчас привязан к ML Foundations. Он появится здесь после записи на этот курс.", "The practical review bank is currently linked to ML Foundations. It will appear here after you enroll in that course.")}</p>
          <button className="primary" onClick={() => setPage("catalog")}>{t("Открыть каталог курсов", "Open course catalog")} <ArrowRight size={15}/></button>
        </section>
      </div>
    );
  }

  return (
    <div className="review-page">
      <PageTitle eyebrow="ML ENGINEER / STAGE 1" title={t("Повторение", "Review")} />
      <p className="page-intro">{t("Короткие практические задачи по уже пройденным урокам. Первое повторение назначается через 7 дней после завершения урока; пропуск не блокирует обучение.", "Short practical tasks from completed lessons. The first review is scheduled 7 days after lesson completion; missing a review never blocks learning.")}</p>
      <section className="review-overview">
        <div className="review-overview-main">
          <span className="eyebrow">{t("СЕГОДНЯ", "TODAY")}</span>
          <strong>{todayTarget}</strong>
          <span>{t("заданий к повторению", "reviews due")}</span>
          <div className="review-progress"><i style={{ width: (completedToday ? Math.min(100, completedToday / DAILY_LIMIT * 100) : 0) + "%" }}/></div>
          <small>{todayCount} / {DAILY_LIMIT} {t("повторений сегодня", "reviews completed today")}</small>
        </div>
        <div className="review-overview-stat"><Clock3/><strong>5–10</strong><span>{t("минут в день", "minutes a day")}</span></div>
        <div className="review-overview-stat"><BookOpen/><strong>{queue.completedLessons}/{queue.totalLessons}</strong><span>{t("уроков завершено", "lessons completed")}</span></div>
      </section>
      <section className="review-course-progress">
        <div className="section-head"><strong>{t("Материал Stage 1, доступный для повторения", "Stage 1 material eligible for review")}</strong><span>{completedPercent}%</span></div>
        <div className="review-progress"><i style={{ width: completedPercent + "%" }}/></div>
        <small className="muted">{t("Задания появляются только после завершения обязательных задач исходного урока и ожидания интервала.", "Reviews appear only after required lesson tasks are complete and the interval has elapsed.")}</small>
      </section>
      {active ? (
        <>
          <div className="section-head review-section-heading"><h2>{t("Очередь на сегодня", "Due today")}</h2><span className="eyebrow">{Math.min(todayCount + 1, todayTarget)} / {todayTarget}</span></div>
          <ReviewTask key={active.id} item={active} lesson={course.lessons.find((lesson) => lesson.id === active.lessonId)} index={todayCount} total={todayTarget} t={t} onRate={rate} onOpenLesson={openSource}/>
          {session.length > 1 && <div className="review-queue-list">{session.filter((item) => item.id !== active.id).map((item) => <div className="review-queue-row" key={item.id}><span>{item.module}</span><strong>{item.title}</strong><small>{item.overdueDays ? t("Просрочено на ", "Overdue by ") + item.overdueDays + t(" дн.", " days") : t("Сегодня", "Today")}</small></div>)}</div>}
        </>
      ) : totalDue > 0 ? (
        <section className="card review-empty">
          <CheckCircle2 size={28}/>
          <h2>{t("На сегодня достаточно", "That's enough for today")}</h2>
          <p>{t("Ты выполнил дневную сессию. Остальные задания останутся в очереди на следующие дни — не нужно наверстывать всё сразу.", "You finished today's session. Remaining reviews stay queued for later days; there is no need to catch up all at once.")}</p>
        </section>
      ) : (
        <section className="card review-empty">
          <CheckCircle2 size={28}/>
          <h2>{t("На сегодня повторений нет", "Nothing due today")}</h2>
          <p>{queue.upcoming.length ? t("Следующее повторение: ", "Next review: ") + dateLabel(queue.upcoming[0].dueAt, language) : t("Когда завершишь урок и пройдёт 7 дней, его практическое задание появится здесь автоматически.", "After you complete a lesson and 7 days pass, its practical review will appear here automatically.")}</p>
        </section>
      )}
      {nextUpcoming.length > 0 && (
        <section className="review-upcoming">
          <div className="section-head"><h2>{t("Следующие повторения", "Upcoming reviews")}</h2><CalendarClock size={18}/></div>
          {nextUpcoming.map((item) => <div className="review-upcoming-row" key={item.id}><div><strong>{item.module} · {item.title}</strong><small>{t("Исходный урок завершён", "Source lesson completed")}: {dateLabel(item.completedAt, language)}</small></div><span>{dateLabel(item.dueAt, language)}</span></div>)}
        </section>
      )}
      <p className="review-footnote">{t("Интервалы: 7 → 14 → 30 → 60 → 90 → 180 дней. «Не вспомнил» переносит повторение на завтра, «С трудом» — на 3 дня, «Уверенно» переводит на следующий интервал. Ответы проверяются по эталону и критериям, без фиктивного автозапуска кода.", "Intervals: 7 → 14 → 30 → 60 → 90 → 180 days. Forgot retries tomorrow, Hard in 3 days, and Got it advances to the next interval. Solutions are self-checked against a reference and criteria; code is not falsely presented as auto-executed.")}</p>
    </div>
  );
}
