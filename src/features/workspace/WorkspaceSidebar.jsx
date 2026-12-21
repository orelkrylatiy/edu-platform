import { ChevronRight, PanelLeftClose, Target, CalendarDays, ChartNoAxesColumn, Clock, NotebookPen, ScanLine, Brain } from "lucide-react";
import { PanelResize } from "../../components/WorkspacePrimitives.jsx";
import { practiceUnits } from "../../learning.js";
import { useWorkspaceContext } from "./WorkspaceContext.js";

const nav = [
  ["home", "Обзор", "Overview"],
  ["practice", "Практикум", "Practice"],
  ["review", "Повторение", "Review"],
  ["calendar", "Активность", "Activity"],
  ["statistics", "Статистика", "Statistics"],
  ["focus", "Фокус", "Focus"],
  ["artifacts", "Материалы", "Materials"],
];
const navIcons = {
  home: ScanLine, practice: Target, calendar: CalendarDays,
  statistics: ChartNoAxesColumn, focus: Clock, artifacts: NotebookPen, review: Brain,
};

export function WorkspaceSidebar() {
  const { page, setPage, sidebar, setSidebar, navWidth, setNavWidth, t, enrolledCourses, reviews, course, lesson, route, moduleGroups, groupedNavigation, renderRouteItem, integrated, stats, openCourse, openLesson, courses, enrollments, enrollCourse } = useWorkspaceContext();
  const nextStage = course?.track_id && courses.find((item) => item.track_id === course.track_id && item.stage_number === course.stage_number + 1 && !enrollments.includes(item.id));
  return (
    <>
          {sidebar && (
            <aside className="sidebar">
              <div className="sidebar-content">
                <div className="side-label">
                  {t("НАВИГАЦИЯ", "NAVIGATION")}
                  <button
                    className="icon"
                    onClick={() => setSidebar(false)}
                    aria-label="Collapse navigation"
                  >
                    <PanelLeftClose size={16} />
                  </button>
                </div>
                {nav
                  .filter(
                    ([id]) => id !== "practice" || practiceUnits(course).length,
                  )
                  .map(([id, ru, en]) => {
                    const Icon = navIcons[id];
                    return (
                      <button
                        key={id}
                        aria-description={id === "review" ? t("Доступно повторений сегодня: ", "Reviews available today: ") + reviews.session.length : undefined}
                        className={
                          "nav-item " + (page === id ? "selected" : "")
                        }
                        onClick={() => {
                          setPage(id);
                          if (window.innerWidth <= 650) setSidebar(false);
                        }}
                      >
                        <Icon size={17} />
                        <span>{t(ru, en)}</span>
                        {id === "review" && reviews.session.length > 0 && <span data-testid="review-nav-badge" className="review-nav-badge" aria-hidden="true" title={t("Доступно сегодня: ", "Available today: ") + reviews.session.length + " / " + t("Всего в очереди: ", "Total due: ") + reviews.dueCount}>{reviews.session.length}</span>}
                        <ChevronRight size={14} className="nav-arrow" />
                      </button>
                    );
                  })}
                <div className="side-label course-label">
                  {t("ПРОГРАММА", "PROGRAM")}
                </div>
                {course && (
                  <>
                    {
                      <select
                        className="workspace-course-switch"
                        aria-label={t("Активный курс", "Active course")}
                        value={course.id}
                        onChange={(e) => {
                          const chosen = enrolledCourses.find(
                            (c) => c.id === e.target.value,
                          );
                          if (chosen) openCourse(chosen);
                        }}
                      >
                        {enrolledCourses.slice().sort((a, b) => a.track_id && a.track_id === b.track_id ? a.stage_number - b.stage_number : 0).map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.track_id ? `${t("Этап", "Stage")} ${c.stage_number} · ${c.stage_title}` : c.title}
                          </option>
                        ))}
                      </select>
                    }
                    <div className="bar">
                      <i style={{ width: stats.percent + "%" }} />
                    </div>
                    <small className="muted">{stats.percent}%</small>
                    {nextStage && <section className="card" data-testid="next-stage">
                      <strong>{t("Этап", "Stage")} {nextStage.stage_number} · {nextStage.stage_title}</strong>
                      <small className="muted">{Math.round(nextStage.minutes / 60)} {t("ч", "h")} · {nextStage.lessons} {t("уроков", "lessons")}</small>
                      {stats.done < stats.total && <small className="muted">{t("Можно начать раньше. Прогресс этапа 1 сохранится.", "Start early if you wish. Stage 1 progress is preserved.")}</small>}
                      <button className="primary" onClick={() => enrollCourse(nextStage)}>{t("Начать этап", "Start stage")} {nextStage.stage_number}</button>
                    </section>}
                    {groupedNavigation ? (
                      <div className="lessons module-navigation">
                        <div className="side-label sub-label">{integrated ? t("МАРШРУТ", "STUDY ROUTE") : t("УРОКИ / ДНИ", "LESSONS / DAYS")}</div>
                        {moduleGroups.map((group, index) => {
                          const defaultOpen = group.name === lesson?.module || index === 0;
                          return (
                            <details
                              className="module-group collapsible"
                              data-module={group.name}
                              key={group.name}
                              open={defaultOpen}
                            >
                              <summary className="module-summary">
                                <i className="module-dot" />
                                <span>{group.name}</span>
                                <small>{group.units.length}</small>
                              </summary>
                              <div className="module-items">{group.units.map(renderRouteItem)}</div>
                            </details>
                          );
                        })}
                      </div>
                    ) : (
                      <details className="lessons collapsible" open>
                        <summary className="side-label sub-label">
                          {integrated ? t("МАРШРУТ", "STUDY ROUTE") : t("УРОКИ / ДНИ", "LESSONS / DAYS")}
                        </summary>
                        {route.map(renderRouteItem)}
                      </details>
                    )}
                    {!integrated && Boolean(practiceUnits(course).length) && (
                      <details className="side-group collapsible" open>
                        <summary className="side-label sub-label">
                          {t("ПРАКТИКУМ", "PRACTICE")}
                        </summary>
                        {practiceUnits(course).map((unit) => (
                          <button
                            key={unit.id}
                            className={
                              "lesson-link " +
                              (page === "lesson" && lesson?.id === unit.id
                                ? "selected"
                                : "")
                            }
                            onClick={() => openLesson(course, unit)}
                          >
                            <Target size={14} />
                            <span>{unit.title}</span>
                          </button>
                        ))}
                      </details>
                    )}
                  </>
                )}
              </div>
              <PanelResize
                side="nav"
                value={navWidth}
                onChange={setNavWidth}
                t={t}
              />
            </aside>
          )}
    </>
  );
}
