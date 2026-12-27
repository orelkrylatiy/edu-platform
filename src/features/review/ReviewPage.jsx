import { useState } from "react";
import { ArrowRight, BookOpen, Brain, CalendarClock, CheckCircle2, Clock3, RotateCcw } from "lucide-react";
import { PageTitle } from "../../components/WorkspacePrimitives.jsx";
import { nextReviewState } from "./schedule.js";

function dateLabel(value, language) {
  return new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en", { day: "numeric", month: "short" }).format(new Date(value));
}

function ReviewTask({ item, lesson, index, total, t, onRate, onOpenLesson }) {
  const [saving, setSaving] = useState(false);
  async function rate(value) {
    setSaving(true);
    try { await onRate(item, value); } finally { setSaving(false); }
  }
  return (
    <section className="card review-task" data-testid="review-task">
      <div className="section-head">
        <span className="eyebrow">{t("Этап", "Stage")} {item.stage} · {item.module.toUpperCase()}</span>
        <span className="review-task-count">{index + 1} / {total}</span>
      </div>
      <h2>{item.title}</h2>
      <p className="review-prompt">{item.prompt}</p>
      <p className="review-card-source">
        <a href={item.sourceExercise.url} target="_blank" rel="noopener noreferrer">{item.sourceExercise.label} <ArrowRight size={15}/></a>
        <span className="muted"> · {item.sourceExercise.scope}</span>
      </p>
      <p className="muted">{t("Выполни оригинальное упражнение и проверь ответ у автора. Затем оцени, насколько уверенно справился.", "Complete the original exercise and check your answer at the source. Then rate how confidently you solved it.")}</p>
      <div className="review-rating">
        <button className="secondary" disabled={saving} onClick={() => void rate("again")}><RotateCcw size={15}/> {t("Не вспомнил · 1 день", "Forgot · 1 day")}</button>
        <button className="secondary" disabled={saving} onClick={() => void rate("hard")}>{t("С трудом · 3 дня", "Hard · 3 days")}</button>
        <button className="primary" disabled={saving} onClick={() => void rate("good")}><CheckCircle2 size={15}/> {t("Уверенно", "Got it")}</button>
      </div>
      <div className="review-source">
        <BookOpen size={15}/>
        <button className="text-button" onClick={() => onOpenLesson(item.lessonId)}>{t("Открыть исходный урок", "Open source lesson")} <ArrowRight size={14}/></button>
        <span className="muted">{t("Первое повторение через 7 дней после завершения урока", "First review is 7 days after lesson completion")}</span>
      </div>
    </section>
  );
}

export function ReviewPage({ enrolledCourses, reviews, save, openLesson, setPage, t, language }) {
  const { session, completedToday: todayCount, todayTarget, dailyLimit: DAILY_LIMIT } = reviews;
  const totalDue = reviews.dueCount;
  const active = session[0];
  const nextUpcoming = reviews.upcoming.slice(0, 5);
  const completedPercent = reviews.totalLessons ? Math.round(reviews.completedLessons / reviews.totalLessons * 100) : 0;
  function sourceLesson(item) {
    const course = enrolledCourses.find((course) => course.id === item.courseId);
    return (Array.isArray(course?.lessons) ? course.lessons : []).find((lesson) => lesson.id === item.lessonId);
  }
  async function rate(item, rating) {
    return save("settings", "review:" + item.id, nextReviewState(item.state, rating));
  }
  function openSource(lessonId) {
    const course = enrolledCourses.find((item) => Array.isArray(item.lessons) && item.lessons.some((lesson) => lesson.id === lessonId));
    const lesson = course?.lessons.find((item) => item.id === lessonId);
    if (lesson) openLesson(course, lesson);
  }
  if (!reviews.courses.length) {
    return (
      <div className="review-page">
        <PageTitle eyebrow="LEARNING / REVIEW" title={t("Повторение", "Review")} />
        <section className="card review-empty">
          <Brain size={28}/>
          <h2>{t("Начни обучение ML Engineer", "Start ML Engineer")}</h2>
          <p>{t("Повторения доступны для пройденных уроков этапов 1 и 2 после зачисления.", "Reviews become available for completed lessons in enrolled stages 1 and 2.")}</p>
          <button className="primary" onClick={() => setPage("catalog")}>{t("Открыть каталог курсов", "Open course catalog")} <ArrowRight size={15}/></button>
        </section>
      </div>
    );
  }
  return (
    <div className="review-page">
      <PageTitle eyebrow="ML ENGINEER / REVIEW" title={t("Повторение", "Review")} />
      <p className="page-intro">{t("Короткие задания по пройденным урокам обоих этапов. Вспомни решение, затем сверься с источником; пересдавать принятые работы не нужно. Первое повторение через 7 дней, не более пяти в день.", "Short recall tasks across both enrolled stages. Recall before checking the source; no resubmission of accepted work. First review after 7 days, up to five per day.")}</p>
      <section className="review-overview">
        <div className="review-overview-main">
          <span className="eyebrow">{t("СЕГОДНЯ", "TODAY")}</span>
          <strong>{session.length}</strong>
          <span>{t("заданий к повторению", "reviews due")}</span>
          <div className="review-progress"><i style={{ width: (todayCount ? Math.min(100, todayCount / DAILY_LIMIT * 100) : 0) + "%" }}/></div>
          <small>{Math.min(todayCount, DAILY_LIMIT)} / {DAILY_LIMIT} {t("повторений сегодня", "reviews completed today")}</small>
        </div>
        <div className="review-overview-stat"><Clock3/><strong>{session.reduce((sum, item) => sum + item.minutes, 0)}</strong><span>{t("минут осталось", "minutes remaining")}</span></div>
        <div className="review-overview-stat"><BookOpen/><strong>{reviews.completedLessons}/{reviews.totalLessons}</strong><span>{t("уроков завершено", "lessons completed")}</span></div>
      </section>
      <section className="review-course-progress">
        <div className="section-head"><strong>{t("Пройдено по записанным этапам", "Completed across enrolled stages")}</strong><span>{completedPercent}%</span></div>
        <div className="review-progress"><i style={{ width: completedPercent + "%" }}/></div>
        <small className="muted">{t("Задания появляются только после завершения урока и ожидания интервала.", "Reviews appear after lesson completion and the interval.")}</small>
        <div className="review-stage-list">{reviews.courses.map((stage) => <div key={stage.id} className="review-upcoming-row"><strong>{t("Этап", "Stage")} {stage.stage}</strong><span>{stage.completed}/{stage.total} · {stage.due} {t("в очереди", "due")}</span></div>)}</div>
      </section>
      {active ? (
        <>
          <div className="section-head review-section-heading"><h2>{t("Очередь на сегодня", "Due today")}</h2><span className="eyebrow">{Math.min(todayCount + 1, todayTarget)} / {todayTarget}</span></div>
          <ReviewTask key={active.id} item={active} lesson={sourceLesson(active)} index={todayCount} total={todayTarget} t={t} onRate={rate} onOpenLesson={openSource}/>
          {session.length > 1 && <div className="review-queue-list">{session.filter((item) => item.id !== active.id).map((item) => <div className="review-queue-row" key={item.id}><span>{t("Этап", "Stage")} {item.stage} · {item.module}</span><strong>{item.title}</strong><small>{item.overdueDays ? t("Просрочено на ", "Overdue by ") + item.overdueDays + t(" дн.", " days") : t("Сегодня", "Today")}</small></div>)}</div>}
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
          <p>{reviews.upcoming.length ? t("Следующее повторение: ", "Next review: ") + dateLabel(reviews.upcoming[0].dueAt, language) : t("Оригинальные упражнения появятся здесь через 7 дней после завершения связанных уроков.", "Original exercises appear 7 days after their linked lessons are completed.")}</p>
        </section>
      )}
      {nextUpcoming.length > 0 && (
        <section className="review-upcoming">
          <div className="section-head"><h2>{t("Следующие повторения", "Upcoming reviews")}</h2><CalendarClock size={18}/></div>
          {nextUpcoming.map((item) => <div className="review-upcoming-row" key={item.id}><div><strong>{t("Этап", "Stage")} {item.stage} · {item.module} · {item.title}</strong><small>{t("Исходный урок завершён", "Source lesson completed")}: {dateLabel(item.completedAt, language)}</small></div><span>{dateLabel(item.dueAt, language)}</span></div>)}
        </section>
      )}
      <p className="review-footnote">{t("Интервалы: 7 → 14 → 30 → 60 → 90 → 180 дней. «Не вспомнил» — завтра и сброс интервала; «С трудом» — через 3 дня и шаг назад; «Уверенно» — следующий интервал. Ответы проверяются в оригинальном источнике.", "Intervals: 7 → 14 → 30 → 60 → 90 → 180 days. Forgot retries tomorrow and resets the ladder; Hard retries in 3 days and steps back; Got it advances. Answers are checked at the original source.")}</p>
    </div>
  );
}
