import { useState } from "react";
import { ArrowRight, BookOpen, Brain, CalendarClock, CheckCircle2, Clock3 } from "lucide-react";
import { PageTitle } from "../../components/WorkspacePrimitives.jsx";
import { completeReview } from "./schedule.js";

function dateLabel(value, language) {
  return new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

function ReviewTask({ item, t, save, openSource }) {
  const [saving, setSaving] = useState(false);
  async function finish(status) {
    setSaving(true);
    try {
      await save("settings", "review:" + item.id, completeReview(status));
    } finally {
      setSaving(false);
    }
  }
  return (
    <section className="card review-task" data-testid="review-task">
      <div className="review-task-meta">
        <span>{t("Этап", "Stage")} {item.stage} · {item.module}</span>
        <span><Clock3 size={15}/> ~{item.minutes} {t("мин", "min")}</span>
      </div>
      <h2>{item.title}</h2>
      <p className="review-prompt">{item.prompt}</p>
      <div className="review-actions">
        <button className="primary" disabled={saving} onClick={() => void finish("completed")}><CheckCircle2 size={16}/> {t("Выполнено", "Done")}</button>
        <button className="secondary" disabled={saving} onClick={() => void finish("skipped")}>{t("Пропустить", "Skip")}</button>
      </div>
      <button className="text-button review-source" onClick={() => openSource(item)}><BookOpen size={15}/> {t("Открыть исходный урок", "Open source lesson")} <ArrowRight size={14}/></button>
    </section>
  );
}

export function ReviewPage({ enrolledCourses, reviews, save, openLesson, setPage, t, language }) {
  const active = reviews.session[0];

  function openSource(item) {
    const course = enrolledCourses.find((candidate) => candidate.id === item.courseId);
    const lesson = course?.lessons.find((candidate) => candidate.id === item.lessonId);
    if (lesson) openLesson(course, lesson);
  }

  return (
    <div className="review-page">
      <PageTitle eyebrow="ML ENGINEER" title={t("Повторение", "Review")} />
      {!reviews.courses.length ? (
        <section className="card review-empty">
          <Brain size={28}/>
          <h2>{t("Начни обучение ML Engineer", "Start ML Engineer")}</h2>
          <p>{t("Задания появятся после изучения материала.", "Exercises appear after you complete lessons.")}</p>
          <button className="primary" onClick={() => setPage("catalog")}>{t("Открыть каталог курсов", "Open course catalog")} <ArrowRight size={15}/></button>
        </section>
      ) : active ? (
        <ReviewTask key={active.id} item={active} t={t} save={save} openSource={openSource}/>
      ) : (
        <section className="card review-empty" data-testid="review-empty">
          <CalendarClock size={28}/>
          <h2>{t("Пока нет заданий", "Nothing due yet")}</h2>
          <p>{reviews.nextDueAt
            ? t("Следующее задание: ", "Next exercise: ") + dateLabel(reviews.nextDueAt, language)
            : t("Новые задания появятся по мере прохождения курса.", "New exercises will appear as you progress through the course.")}</p>
        </section>
      )}
    </div>
  );
}
