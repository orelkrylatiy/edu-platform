import { ArrowUpRight, ArrowRight, LogOut, Check, ChevronLeft, Clock, MessageCircle, ChartNoAxesColumn, Plus, Trash2 } from "lucide-react";
import { CatalogView } from "../../auth.jsx";
import { Calendar } from "../../components/Calendar.jsx";
import { Editor, Modal, PageTitle } from "../../components/WorkspacePrimitives.jsx";
import { Md } from "../../components/Markdown.jsx";
import { FocusPage } from "../focus/FocusPage.jsx";
import { OverviewPage } from "../overview/OverviewPage.jsx";
import { StatisticsPage } from "../analytics/Analytics.jsx";
import { lessonComplete, nextStudyLesson, practiceCovered, routeSkipped, progress, rubricScore } from "../../learning.js";
import { routeHref } from "../../app/runtime.js";
import { useWorkspaceContext } from "./WorkspaceContext.js";

export function WorkspaceMain() {
  const { accountPrefix, enrollments, courses, records, pendingTasks, providers, error, setError, ready, page, setPage, modal, setModal, sound, setSound, noise, setNoise, noiseVolume, setNoiseVolume, dailyPrompt, setDailyPrompt, insightStatus, courseId, setCourseId, setLessonId, theme, setTheme, language, setLanguage, setChatOpen, setTaskId, provider, setProvider, month, setMonth, timer, setTimer, savingTimer, t, enrolledCourses, course, lesson, isPractice, customNotes, lessonUnits, lessonIndex, forwardUnit, covered, skipped, selectedDocument, stats, days, localDay, rhythm, focusToday, seconds, next, save, toggleTask, addCourseNote, deleteCourseNote, finishTimer, toggleTimer, discardTimer, enrollCourse, openCourse, openLesson, openDocument, openChat, exportData, totalSeconds, today, fmt, weekSeconds, lastWeekSeconds, weeklyDelta, streak, activeWeek, insightTitle, insightBody, onLogout, user } = useWorkspaceContext();
  return (
          <main className="main">
            {!ready ? (
              <div className="loading-view" aria-busy={!error}>
                {error ? (
                  <div className="card">
                    <h2>
                      {t(
                        "Не удалось загрузить рабочее пространство",
                        "Unable to load workspace",
                      )}
                    </h2>
                    <p>{error}</p>
                    <button
                      className="secondary"
                      onClick={() => window.location.reload()}
                    >
                      {t("Повторить", "Retry")}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="skeleton-line short" />
                    <div className="skeleton-hero">
                      <div className="skeleton-line wide" />
                      <div className="skeleton-line medium" />
                      <div className="skeleton-line short" />
                    </div>
                    <div className="skeleton-grid">
                      <div className="skeleton-block" />
                      <div className="skeleton-block" />
                      <div className="skeleton-block" />
                    </div>
                    <div className="skeleton-grid">
                      <div className="skeleton-block tall" />
                      <div className="skeleton-block tall" />
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                {page === "home" && course && (
                  <OverviewPage {...{ t, language, dailyPrompt, localDay, rhythm, streak, setDailyPrompt, setPage, next, openLesson, course, stats, weekSeconds, activeWeek, records, insightStatus, insightTitle, insightBody, openChat, month, setMonth, days, focusToday }} />
                )}
                {page === "statistics" && <StatisticsPage key={course?.id} course={course} records={records} courses={enrolledCourses} language={language} day={localDay} />}
                {page === "courses" && (
                  <>
                    <PageTitle
                      eyebrow="LIBRARY"
                      title={t("Твои курсы", "Your courses")}
                    />
                    <button
                      className="secondary"
                      onClick={() => setPage("catalog")}
                    >
                      {t("Все курсы", "Explore all courses")}{" "}
                      <ArrowRight size={15} />
                    </button>
                    <div className="course-grid">
                      {enrolledCourses
                        .slice()
                        .sort(
                          (a, b) =>
                            Number(b.id === courseId) -
                            Number(a.id === courseId),
                        )
                        .map((c) => {
                          const p = progress(c, records);
                          return (
                            <section className="card course-card" key={c.id}>
                              <span className="eyebrow">
                                {c.lessons.length} LESSONS
                              </span>
                              <h2>{c.title}</h2>
                              <p>{c.description}</p>
                              <div className="bar">
                                <i style={{ width: p.percent + "%" }} />
                              </div>
                              <div className="section-head">
                                <span>{p.percent}%</span>
                                <button
                                  className="text-button"
                                  onClick={() =>
                                    openLesson(c, nextStudyLesson(c, records) || c.lessons.at(-1))
                                  }
                                >
                                  {t("Открыть", "Open")}{" "}
                                  <ArrowRight size={17} />
                                </button>
                              </div>
                            </section>
                          );
                        })}
                    </div>
                  </>
                )}
                {page === "catalog" && (
                  <div className="workspace-catalog">
                    <CatalogView
                      courses={courses}
                      enrolled={enrollments}
                      english={language === "en"}
                      onStart={enrollCourse}
                      onOpen={openCourse}
                    />
                  </div>
                )}
                {page === "lesson" && lesson && (
                  <>
                    <div className="lesson-top">
                      <span className="eyebrow lesson-module-label">
                        {course.title} / <span className="module-chip" data-module={lesson.module}>{lesson.module}</span>
                      </span>
                      <button
                        className="secondary lesson-chat"
                        aria-label="AI mentor"
                        onClick={() => openChat()}
                      >
                        <MessageCircle size={14} /> {t("Чат", "Chat")}
                      </button>
                    </div>
                    <PageTitle
                      eyebrow={
                        isPractice
                          ? "PRACTICE LAB"
                          : t("УРОК", "LESSON") +
                            " " +
                            String(course.lessons.indexOf(lesson) + 1).padStart(2, "0")
                      }
                      title={lesson.title}
                    />
                    <div className="lesson-meta">
                      <Clock size={15} /> {lesson.minutes} min <span>·</span>{" "}
                      {
                        lesson.tasks.filter((x) => records["task:" + x.id])
                          .length
                      }
                      /{lesson.tasks.length} {t("заданий", "tasks")}
                    </div>
                    {lesson.route_after && (
                      <p className="muted">
                        {t("Рекомендуется после:", "Recommended after:")}{" "}
                        {course.lessons.find((unit) => unit.id === lesson.route_after)?.title}
                        {lesson.tasks.every((task) => task.optional) && " · " + t("Факультатив", "Optional")}
                        {covered && " · " + t("Аналогичная задача уже отмечена; повтор не требуется", "Equivalent task already checked; no repeat needed")}
                        {skipped && " · " + t("Пропущено (доступно в практикуме)", "Skipped (available in Practice Lab)")}
                      </p>
                    )}
                    <article className="prose">
                      <Md>{lesson.body}</Md>
                    </article>
                    <h2 className="heading">{t("Задания", "Tasks")}</h2>
                    {lesson.tasks.map((task) => (
                      <section
                        key={task.id}
                        className="task"
                        id={"task-" + task.id}
                      >
                        <div className="task-main">
                          <div className="check-row">
                            <input
                              aria-label={task.text}
                              type="checkbox"
                              checked={records["task:" + task.id] === true}
                              disabled={Boolean(pendingTasks[task.id])}
                              onChange={(e) =>
                                toggleTask(task.id, e.target.checked)
                              }
                            />
                            <div className="task-copy">
                              <Md>{task.text}</Md>
                              <small className="eyebrow task-type">
                                {task.type}
                                {task.optional ? " · optional" : ""}
                              </small>
                            </div>
                          </div>
                          <a
                            className="icon task-link"
                            aria-label={t("Ссылка на задание", "Task link")}
                            href={routeHref(
                              course.id,
                              "lesson",
                              lesson.id,
                              task.id,
                            )}
                            onClick={(event) => {
                              if (
                                !event.metaKey &&
                                !event.ctrlKey &&
                                !event.shiftKey &&
                                !event.altKey
                              ) {
                                event.preventDefault();
                                setTaskId(task.id);
                              }
                            }}
                          >
                            <ArrowUpRight size={14} />
                          </a>
                          <button
                            className="icon"
                            aria-label="Discuss task"
                            onClick={() => openChat(task.id)}
                          >
                            <MessageCircle size={18} />
                          </button>
                        </div>
                        {task.type !== "theory" && (
                          <Editor
                            key={task.id}
                            draftKey={"answer:" + task.id}
                            label={t(
                              "Мой ответ / артефакт",
                              "My answer / artifact",
                            )}
                            initial={records["answer:" + task.id] || ""}
                            onSave={(value, baseValue) => save("answer", task.id, value, baseValue)}
                            t={t}
                            namespace={accountPrefix}
                          />
                        )}
                      </section>
                    ))}
                    <section className="card note-card">
                      <h2>{t("Личные заметки", "Personal notes")}</h2>
                      <Editor
                        key={lesson.id}
                        draftKey={"note:" + lesson.id}
                        label={t(
                          "Мысли, выводы, вопросы",
                          "Thoughts, takeaways, questions",
                        )}
                        initial={records["note:" + lesson.id] || ""}
                        onSave={(value, baseValue) => save("note", lesson.id, value, baseValue)}
                        t={t}
                        namespace={accountPrefix}
                      />
                    </section>
                    <div className="lesson-nav">
                      <button
                        className="secondary"
                        disabled={lessonIndex <= 0}
                        onClick={() =>
                          openLesson(course, lessonUnits[lessonIndex - 1])
                        }
                      >
                        <ChevronLeft size={16} /> {t("Назад", "Previous")}
                      </button>
                      {lesson.route_after && lesson.tasks.every((task) => task.optional) && !lessonComplete(lesson, records) && !covered && (
                        <button
                          className="secondary"
                          onClick={async () => {
                            if (await save("settings", "route-skip:" + lesson.id, !skipped)) {
                              if (!skipped) {
                                if (forwardUnit) openLesson(course, forwardUnit);
                                else setPage("home");
                              }
                            }
                          }}
                        >
                          {skipped ? t("Вернуть в маршрут", "Restore to route") : t("Пропустить факультатив", "Skip optional practice")}
                        </button>
                      )}
                      <button
                        className="primary"
                        disabled={!forwardUnit}
                        onClick={() => openLesson(course, forwardUnit)}
                      >
                        {forwardUnit?.route_after || (isPractice && !lesson.route_after)
                          ? t("Следующая практика", "Next practice")
                          : t("Следующий урок", "Next lesson")}{" "}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                )}
                {page === "practice" && (
                  <>
                    <PageTitle
                      eyebrow="PRACTICE"
                      title={t("Практикум", "Practice Lab")}
                    />
                    <p className="page-intro">
                      {course?.practice_description ||
                        t(
                          "Выполняй задания и сохраняй собственные решения.",
                          "Complete exercises and save your own work.",
                        )}
                    </p>
                    {course?.practice?.length ? (
                      <>
                        <div className="practice-stats" data-testid="practice-summary">
                          <span>{course.practice.length} {t("разделов", "sections")}</span>
                          <span>{course.practice.reduce((sum, unit) => sum + unit.tasks.length, 0)} {t("заданий", "tasks")}</span>
                          <span>{course.practice.filter((unit) => unit.route_after).length} {t("привязаны к урокам", "linked to lessons")}</span>
                          <span>{course.practice.filter((unit) => lessonComplete(unit, records)).length} {t("завершено", "completed")}</span>
                        </div>
                        <div className="practice-grid">
                          {course.practice.map((unit, index) => {
                            const anchor = course.lessons.find((item) => item.id === unit.route_after);
                            const moduleName = unit.module || anchor?.module || "Практика";
                            return (
                              <section className="card practice-card module-card" data-module={moduleName} key={unit.id}>
                                <div className="section-head">
                                  <span className="eyebrow">{String(index + 1).padStart(2, "0")} / {moduleName}</span>
                                  {lessonComplete(unit, records) && <Check size={16} />}
                                </div>
                                <h2>{unit.title}</h2>
                                {anchor && (
                                  <button className="practice-anchor" onClick={() => openLesson(course, anchor)}>
                                    {t("После урока:", "After lesson:")} {anchor.title} <ArrowUpRight size={13} />
                                  </button>
                                )}
                                <p>{unit.tasks.length} {t("заданий", "tasks")} · {unit.minutes} min {practiceCovered(unit, records) && " · " + t("Аналог уже решён", "Equivalent solved")} {routeSkipped(unit, records) && " · " + t("Пропущено", "Skipped")}</p>
                                <button className="inline-link" onClick={() => openLesson(course, unit)}>
                                  {t("Открыть практику", "Open exercise")} <ArrowRight size={16} />
                                </button>
                              </section>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <p className="muted">
                        {t(
                          "Для этого курса пока нет отдельного практикума.",
                          "This course has no dedicated practice lab yet.",
                        )}
                      </p>
                    )}
                  </>
                )}
                {page === "knowledge" && (
                  <>
                    <PageTitle
                      eyebrow="REFERENCE"
                      title={
                        selectedDocument?.title || t("Материал", "Reference")
                      }
                    />

                    {course?.documents?.length ? (
                      <>
                        {selectedDocument && (
                          <article className="card document-reader">
                            <div className="section-head">
                              <span className="eyebrow">
                                READ ONLY / {selectedDocument.title}
                              </span>
                              <button
                                className="secondary"
                                onClick={() => {
                                  setTaskId("");
                                  setChatOpen(true);
                                }}
                              >
                                <MessageCircle size={15} />
                                {t("Обсудить документ", "Discuss document")}
                              </button>
                              {selectedDocument.source && (
                                <a
                                  className="inline-link"
                                  href={selectedDocument.source}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                >
                                  {t("Источник", "Source")}{" "}
                                  <ArrowUpRight size={15} />
                                </a>
                              )}
                            </div>
                            <div className="prose">
                              <Md>{selectedDocument.body}</Md>
                            </div>
                          </article>
                        )}
                      </>
                    ) : (
                      <div className="card empty">
                        {t(
                          "Дополнительные материалы пока не подключены.",
                          "No source documents for this course yet.",
                        )}
                      </div>
                    )}
                  </>
                )}
                {page === "calendar" && (
                  <>
                    <PageTitle
                      eyebrow="ACTIVITY / 07 DAYS"
                      title={t("Активность", "Activity")}
                    />
                    <div className="page-intro">
                      {t(
                        "Учебный ритм без лишней гонки. Выбери день, чтобы посмотреть время и сессии.",
                        "Your study rhythm without the pressure. Select a day to explore sessions.",
                      )}
                    </div>
                    <section className="metrics">
                      <div>
                        <span>{t("ЭТА НЕДЕЛЯ", "THIS WEEK")}</span>
                        <strong>
                          {Math.floor(weekSeconds / 60)}
                          <small>min</small>
                        </strong>
                        <p>
                          {activeWeek} {t("активных дней", "active days")}
                        </p>
                      </div>
                      <div>
                        <span>{t("ПРОШЛАЯ НЕДЕЛЯ", "LAST WEEK")}</span>
                        <strong>
                          {Math.floor(lastWeekSeconds / 60)}
                          <small>min</small>
                        </strong>
                        <p>
                          {weeklyDelta > 0 ? "+" : ""}
                          {weeklyDelta} {t("мин к прошлой", "min vs last week")}
                        </p>
                      </div>
                      <div>
                        <span>{t("ВСЕГО ВРЕМЕНИ", "ALL-TIME FOCUS")}</span>
                        <strong>
                          {Math.floor(totalSeconds / 3600)}
                          <small>h</small>{" "}
                          {Math.floor((totalSeconds % 3600) / 60)}
                          <small>m</small>
                        </strong>
                        <p>
                          {Object.keys(days).length}{" "}
                          {t("дней с занятиями", "days studied")}
                        </p>
                      </div>
                    </section>
                    <Calendar
                      month={month}
                      setMonth={setMonth}
                      days={days}
                      t={t}
                      language={language}
                      records={records}
                    />
                    <section className="card data-notes">
                      <div className="section-head">
                        <span className="eyebrow">DATA / INTERPRETATION</span>
                        <ChartNoAxesColumn size={18} />
                      </div>
                      <h2>{insightTitle}</h2>
                      <p>{insightBody}</p>
                      <p className="muted">
                        {t(
                          "Статистика основана на сохранённых фокус-сессиях, а не на времени открытой страницы.",
                          "Metrics reflect saved focus sessions, not time with a page open.",
                        )}
                      </p>
                    </section>
                  </>
                )}
                {page === "focus" && (
                  <FocusPage {...{ t, timer, seconds, savingTimer, ready, toggleTimer, finishTimer, setModal, setTimer, sound, setSound, noise, setNoise, noiseVolume, setNoiseVolume, fmt, today, focusToday, weekSeconds }} />
                )}
                {page === "artifacts" && course && (
                  <>
                    <PageTitle
                      eyebrow="NOTES"
                      title={t("Материалы", "Materials")}
                    />
                    {course.documents?.length > 0 && (
                      <section className="card material-library">
                        <div className="section-head"><h2>{t("Справочные материалы курса", "Course reference materials")}</h2><span className="eyebrow">{course.documents.length} {t("док.", "docs")}</span></div>
                        {course.documents.map((doc) => (
                          <button className="material-link" key={doc.id} onClick={() => openDocument(course, doc)}>
                            <span><strong>{doc.title}</strong><small>{t("Материал курса", "Course reference")}</small></span><ArrowUpRight size={16} />
                          </button>
                        ))}
                      </section>
                    )}
                    <section className="card note-card">
                      <h2>{t("Общий конспект курса", "Course overview notes")}</h2>
                      <Editor
                        key={course.id}
                        draftKey={"note:" + course.id}
                        label={t("Общие заметки", "General notes")}
                        initial={records["note:" + course.id] || ""}
                        onSave={(value, baseValue) => save("note", course.id, value, baseValue)}
                        t={t}
                        namespace={accountPrefix}
                      />
                    </section>
                    <section className="custom-notes-section">
                      <div className="section-head"><h2>{t("Мои заметки", "My notes")}</h2><button className="secondary" onClick={() => void addCourseNote()}><Plus size={15} /> {t("Добавить заметку", "Add note")}</button></div>
                      {customNotes.length === 0 ? <p className="muted">{t("Создай отдельную заметку для формул, выводов или вопросов.", "Create a separate note for formulas, findings or questions.")}</p> : customNotes.map((note, index) => {
                        const title = note.value.split(String.fromCharCode(10)).find((line) => line.trim())?.replace(/^#+ ?/, "").slice(0, 64) || t("Новая заметка", "New note");
                        return (
                          <section className="card custom-note-card" key={note.id}>
                            <div className="section-head"><h3>{title || t("Новая заметка", "New note")} <small>#{index + 1}</small></h3><button className="icon" aria-label={t("Удалить заметку", "Delete note")} title={t("Удалить заметку", "Delete note")} onClick={() => void deleteCourseNote(note.id)}><Trash2 size={16} /></button></div>
                            <Editor key={note.id} draftKey={"note:" + note.id} label={t("Содержание заметки", "Note content")} initial={note.value} onSave={(value, baseValue) => save("note", note.id, value, baseValue)} t={t} namespace={accountPrefix} />
                          </section>
                        );
                      })}
                    </section>
                    <h2 className="heading">
                      {t("Заметки к урокам", "Lesson notes")}
                    </h2>
                    {![...course.lessons, ...(course.practice || [])].some(
                      (l) => records["note:" + l.id],
                    ) && (
                      <p className="muted">
                        {t(
                          "Конспекты появятся здесь после сохранения заметок в уроках.",
                          "Lesson notes appear here after you save them.",
                        )}
                      </p>
                    )}
                    {[...course.lessons, ...(course.practice || [])]
                      .filter((l) => records["note:" + l.id])
                      .map((l) => (
                        <section
                          className="card artifact compact-note"
                          key={l.id}
                        >
                          <div className="section-head">
                            <a
                              href={routeHref(course.id, "lesson", l.id)}
                              onClick={(event) => {
                                if (
                                  !event.metaKey &&
                                  !event.ctrlKey &&
                                  !event.shiftKey &&
                                  !event.altKey
                                ) {
                                  event.preventDefault();
                                  openLesson(course, l);
                                }
                              }}
                            >
                              {l.title} <ArrowUpRight size={14} />
                            </a>
                            <small className="muted">{l.module}</small>
                          </div>
                          <div className="prose"><Md>{records["note:" + l.id]}</Md></div>
                        </section>
                      ))}
                  </>
                )}
                {page === "review" && (
                  <>
                    <PageTitle
                      eyebrow="PRACTICE / REVIEW"
                      title={t("Повторение", "Review")}
                    />
                    <p className="muted">
                      {t(
                        "Возвращайся к навыкам ниже 3/4 и незавершённым проверкам. Самооценка не заменяет самостоятельное решение.",
                        "Revisit skills below 3/4 and unfinished assessments. Self-rating does not replace independent work.",
                      )}
                    </p>
                    {enrolledCourses.map((c) => (
                      <section className="card skill-card" key={c.id}>
                        <h2>{c.title}</h2>
                        {c.skills
                          .filter(
                            (skill) =>
                              Number.isInteger(
                                records["skill:" + c.id + ":" + skill],
                              ) && records["skill:" + c.id + ":" + skill] < 3,
                          )
                          .map((skill) => (
                            <div
                              className="section-head review-row"
                              key={skill}
                            >
                              <span>
                                {skill} ·{" "}
                                {records["skill:" + c.id + ":" + skill]}/4
                              </span>
                              <button
                                className="text-button"
                                onClick={() => {
                                  const l =
                                    c.lessons.find((l) => l.module === skill) ||
                                    c.lessons[0];
                                  openLesson(c, l);
                                  openChat();
                                }}
                              >
                                {t("Повторить", "Review")}{" "}
                                <ArrowRight size={16} />
                              </button>
                            </div>
                          ))}
                        {c.lessons
                          .filter(
                            (l) =>
                              l.tasks.some(
                                (task) =>
                                  ["gate", "assessment"].includes(task.type) &&
                                  records["task:" + task.id] !== true,
                              ) &&
                              l.tasks.some(
                                (task) => records["task:" + task.id] === true,
                              ),
                          )
                          .map((l) => (
                            <div className="section-head review-row" key={l.id}>
                              <span>{l.title}</span>
                              <button
                                className="text-button"
                                onClick={() => openLesson(c, l)}
                              >
                                {t("Проверка", "Assessment")}{" "}
                                <ArrowRight size={16} />
                              </button>
                            </div>
                          ))}
                        <button
                          className="text-button"
                          onClick={() => {
                            setCourseId(c.id);
                            setLessonId(c.lessons[0].id);
                            setTaskId("");
                            setChatOpen(true);
                          }}
                        >
                          {t("План повторения с AI", "AI review plan")}{" "}
                          <ArrowUpRight size={16} />
                        </button>
                      </section>
                    ))}
                  </>
                )}
                {modal === "skills" && (
                  <Modal
                    title={t("Карта компетенций", "Skill map")}
                    onClose={() => setModal("")}
                  >
                    <p className="muted">
                      {t(
                        "Самооценка 0–4. Оцени самостоятельное применение, а не просмотр уроков.",
                        "Self-assessment 0–4. Rate independent ability, not watched lessons.",
                      )}
                    </p>
                    {(course ? [course] : []).map((c) => (
                      <section className="card skill-card" key={c.id}>
                        <h2>{c.title}</h2>
                        {c.skill_scale && <details className="rubric-levels"><summary>{t("Что означают баллы 0–4", "Skill score definitions")}</summary><ol start={0}>{c.skill_scale.map((level, index) => <li key={index}>{level}</li>)}</ol></details>}
                        {c.skills.map((skill) => (
                          <div className="skill-entry" key={skill}>
                            <div className="skill-row">
                              <span>{skill}</span>
                              <div className="skill-options">
                                {[0, 1, 2, 3, 4].map((n) => (
                                  <button
                                    className={
                                      records["skill:" + c.id + ":" + skill] ===
                                      n
                                        ? "chosen"
                                        : ""
                                    }
                                    key={n}
                                    onClick={() =>
                                      save("skill", c.id + ":" + skill, n)
                                    }
                                  >
                                    {n}
                                  </button>
                                ))}
                              </div>
                              <small className="muted">
                                {Number.isInteger(
                                  records["skill:" + c.id + ":" + skill],
                                )
                                  ? t("Оценено", "Rated")
                                  : t("Не оценено", "Unrated")}
                              </small>
                              <button
                                className="text-button"
                                onClick={() =>
                                  save("skill", c.id + ":" + skill, null)
                                }
                              >
                                {t("Сбросить", "Reset")}
                              </button>
                            </div>
                            <Editor
                              key={c.id + ":" + skill}
                              draftKey={"skill_note:" + c.id + ":" + skill}
                              label={t("Комментарий", "Comment")}
                              initial={
                                records["skill_note:" + c.id + ":" + skill] ||
                                ""
                              }
                              onSave={(value, baseValue) =>
                                save("skill_note", c.id + ":" + skill, value, baseValue)
                              }
                              t={t}
                              namespace={accountPrefix}
                            />
                          </div>
                        ))}
                        {c.rubric?.length > 0 && (
                          <div className="rubric-block">
                            <div className="section-head">
                              <h3>
                                {c.rubric_title || t("Рубрика комплексного кейса", "Case rubric")}
                              </h3>
                              <span className="eyebrow">
                                {c.rubric.reduce(
                                  (sum, item) =>
                                    sum +
                                    (rubricScore(c, item, records) ?? 0),
                                  0,
                                )}
                                /
                                {c.rubric.reduce(
                                  (sum, item) => sum + item.max,
                                  0,
                                )} · {c.rubric.filter(item => rubricScore(c, item, records) !== undefined).length}/{c.rubric.length} {t("оценено", "rated")}
                              </span>
                            </div>
                            <p className="muted">
                              {t(
                                c.rubric_title ? "0 — не выполнено, 1 — частично, 2 — выполнено по критериям. Это самооценка существующей работы, не новое задание." : "0 — не выполнено, 1 — частично, 2 — самостоятельно и корректно. Оцени только после своей попытки.",
                                c.rubric_title ? "0 = missing, 1 = partial, 2 = meets criteria. Rate existing work; this is not a new task." : "0 = missing, 1 = partial, 2 = independent and correct. Rate after your own attempt.",
                              )}
                            </p>
                            {c.rubric.map((item) => (
                              <div className="rubric-entry" key={item.id}>
                              <div className="skill-row">
                                <span>{item.title}</span>
                                <div className="skill-options">
                                  {[0, 1, 2].map((n) => (
                                    <button
                                      key={n}
                                      aria-label={item.title + " " + n}
                                      aria-pressed={rubricScore(c, item, records) === n}
                                      title={item.levels?.[n]}
                                      className={
                                        rubricScore(c, item, records) === n
                                          ? "chosen"
                                          : ""
                                      }
                                      onClick={() =>
                                        save("rubric", c.id + ":" + item.id, n)
                                      }
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                                <small className="muted">
                                  {rubricScore(c, item, records) === undefined
                                    ? t("Не оценено", "Unrated")
                                    : t("Оценено", "Rated")}
                                </small>
                              </div>
                              {item.levels && <details className="rubric-levels"><summary>{t("Критерии 0–2", "Score criteria")}</summary><ol start={0}>{item.levels.map((level, index) => <li key={index}>{level}</li>)}</ol></details>}
                              </div>
                            ))}
                          </div>
                        )}
                      </section>
                    ))}
                  </Modal>
                )}
                {modal === "account" && (
                  <Modal title={user.username} onClose={() => setModal("")}>
                    <div className="modal-actions">
                      <button
                        className="secondary"
                        onClick={() => setModal("courses")}
                      >
                        {t("Все курсы", "All courses")}
                      </button>
                      <button
                        className="secondary"
                        disabled={!course}
                        onClick={() => setModal("skills")}
                      >
                        {t("Навыки", "Skills")}
                      </button>
                      <button
                        className="secondary"
                        onClick={() =>
                          void onLogout().catch((e) => setError(e.message))
                        }
                        aria-label={t("Выйти из аккаунта", "Sign out")}
                      >
                        <LogOut size={15} />
                        {t("Выйти", "Sign out")}
                      </button>
                    </div>
                    <section className="card settings-card">
                      <h2>{t("Интерфейс", "Appearance")}</h2>
                      <label>
                        {t("Тема", "Theme")}
                        <select
                          value={theme}
                          onChange={(e) => setTheme(e.target.value)}
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                        </select>
                      </label>
                      <label>
                        {t("Язык", "Language")}
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                        >
                          <option value="ru">Русский</option>
                          <option value="en">English</option>
                        </select>
                      </label>
                      <label>
                        <span>{t("Звуки таймера", "Timer sounds")}</span>
                        <input
                          type="checkbox"
                          checked={sound}
                          onChange={(event) => setSound(event.target.checked)}
                        />
                      </label>
                      <h2>AI provider</h2>
                      <label>
                        {t("Провайдер", "Provider")}
                        <select
                          value={provider}
                          onChange={(e) => setProvider(e.target.value)}
                        >
                          {[
                            "auto",
                            "openai",
                            "glm",
                            "humanizer",
                            "opencode",
                          ].map((p) => (
                            <option value={p} key={p} disabled={!providers[p]}>
                              {p}
                              {providers[p] ? "" : " (not configured)"}
                            </option>
                          ))}
                        </select>
                      </label>
                      <p className="muted">
                        {t(
                          "Ключи задаются только на сервере. Статус означает наличие конфигурации, а не проверку соединения.",
                          "Keys are configured on the server. Status indicates configuration, not connectivity.",
                        )}
                      </p>
                      <h2>{t("Данные", "Data")}</h2>
                      <button className="secondary" onClick={exportData}>
                        {t("Экспорт JSON", "Export JSON")}{" "}
                        <ArrowUpRight size={16} />
                      </button>
                    </section>
                  </Modal>
                )}
                {modal === "courses" && (
                  <Modal
                    title={t("Все курсы", "All courses")}
                    onClose={() => setModal("")}
                  >
                    <div className="workspace-catalog">
                      <CatalogView
                        courses={courses}
                        enrolled={enrollments}
                        english={language === "en"}
                        onStart={enrollCourse}
                        onOpen={openCourse}
                      />
                    </div>
                  </Modal>
                )}
                {modal === "discard-timer" && (
                  <Modal
                    title={t("Отменить сессию?", "Discard session?")}
                    onClose={() => setModal("")}
                  >
                    <p>
                      {t(
                        "Прошедшее время не будет записано.",
                        "Elapsed time will not be recorded.",
                      )}
                    </p>
                    <div className="modal-actions">
                      <button
                        className="secondary"
                        onClick={() => setModal("")}
                      >
                        {t("Продолжить", "Continue")}
                      </button>
                      <button
                        className="primary"
                        disabled={savingTimer}
                        onClick={discardTimer}
                      >
                        {t("Отменить без сохранения", "Discard without saving")}
                      </button>
                    </div>
                  </Modal>
                )}
              </>
            )}
          </main>
  );
}
