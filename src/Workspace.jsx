import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, UserRound, Check, Clock, Menu, MessageCircle, Moon, PanelRightClose, Settings, Sun, X, Target, Pause, Play, RotateCcw } from "lucide-react";
import { activity, streakActivity, dateKey, lessonComplete, nextStudyLesson, studyRoute, isReadingOnly, practiceUnits, practiceCovered, routeSkipped, progress, remaining, getWeekDays, weekTotal, streakSummary, focusSummary } from "./learning.js";
import { createFocusNoise, noiseKind, noiseLevel } from "./focus-noise.js";
import { api, panelWidth, readLocal, readRoute, routeHref, timerSound } from "./app/runtime.js";
import { CourseContext } from "./components/Markdown.jsx";
import { headingSlug } from "./app/markdown.js";
import { createStateSync } from "./features/sync/state-sync.js";
import { cacheWorkspace, cachedWorkspace, pendingSignout, isUnavailable, localTicket, offlineSession } from "./features/sync/offline.js";
import { SyncStatus } from "./features/sync/SyncStatus.jsx";
import { WorkspaceContext } from "./features/workspace/WorkspaceContext.js";
import { WorkspaceMain } from "./features/workspace/WorkspaceMain.jsx";
import { WorkspaceSidebar } from "./features/workspace/WorkspaceSidebar.jsx";
import { reviewBank } from "./features/review/review-bank.js";
import { reviewSummary } from "./features/review/schedule.js";
import { WorkspaceChatPanel } from "./features/workspace/WorkspaceChatPanel.jsx";

function mergeCourseCatalog(fullCourses = [], summaries = []) {
  const fullById = new Map(fullCourses.map((course) => [course.id, course]));
  const merged = summaries.map((summary) => fullById.get(summary.id) || summary);
  const included = new Set(merged.map((course) => course.id));
  for (const course of fullCourses) {
    if (!included.has(course.id)) merged.push(course);
  }
  return merged;
}

export function Workspace({ user, initialEnrollments, offline: initialOffline, offlineUntil, onRevalidated, onLogout }) {
  const accountPrefix = "account:" + user.id + ":";
  const stored = (key, fallback) => readLocal(accountPrefix + key, fallback);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [courses, setCourses] = useState([]);
  const offlineRef = useRef(Boolean(initialOffline));
  const revalidatedRef = useRef(onRevalidated);
  revalidatedRef.current = onRevalidated;
  const coursesRef = useRef([]);
  const refreshWorkspaceRef = useRef(null);
  const leaseRef = useRef(offlineUntil);
  leaseRef.current = offlineUntil;
  const [records, setRecords] = useState({});
  const syncRef = useRef(null);
  const [syncStatus, setSyncStatus] = useState({ state: "syncing", durable: true, pending: 0, conflicts: [] });
  const accountApi = async (path, options = {}) => {
    if (pendingSignout()) throw new Error("Signed out locally");
    if (offlineRef.current && path !== "auth/me") {
      const result = await api("auth/me", { signal:options.signal || AbortSignal.timeout(10000) });
      if (!revalidatedRef.current(result)) {
        const error = new Error("Account changed; sign in again");
        error.status = 401;
        throw error;
      }
      offlineRef.current = false;
    }
    return api(path, { ...options, headers: { ...options.headers, "X-Workspace-Account": String(user.id) } });
  };
  const [pendingTasks, setPendingTasks] = useState({});
  const writes = useRef(new Map());
  const [providers, setProviders] = useState({});
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [page, setPage] = useState(() =>
    initialEnrollments.length ? readRoute().page || "home" : "catalog",
  );
  const [modal, setModal] = useState("");
  const [sound, setSound] = useState(() => stored("timer-sound", true));
  const audio = useRef(null);
  const [noise, setNoise] = useState(() =>
    noiseKind(stored("focus-noise", "off")),
  );
  const [noiseVolume, setNoiseVolume] = useState(() =>
    noiseLevel(stored("focus-noise-volume", 0.35)),
  );
  const noiseAudio = useRef(null);
  const soundedSession = useRef(null);
  const [dailyPrompt, setDailyPrompt] = useState("");
  const dailyShown = useRef("");
  const [timerOpen, setTimerOpen] = useState(false);
  const timerPopoverRef = useRef(null);
  const [insightStatus, setInsightStatus] = useState("checking");
  const routeInitialized = useRef(false);
  const [docId, setDocId] = useState(() =>
    readRoute().page === "knowledge" ? readRoute().item : "",
  );
  const [docAnchor, setDocAnchor] = useState("");
  const [courseId, setCourseId] = useState(
    () => readRoute().course || stored("course", ""),
  );
  const [lessonId, setLessonId] = useState(() =>
    readRoute().page === "lesson" ? readRoute().item : stored("lesson", ""),
  );
  const [theme, setTheme] = useState(stored("theme", "dark"));
  const [language, setLanguage] = useState(stored("lang", "ru"));
  const [sidebar, setSidebar] = useState(() => window.innerWidth > 650);
  const [chatOpen, setChatOpen] = useState(false);
  const [navWidth, setNavWidth] = useState(() =>
    panelWidth(stored("nav-width", 224), 224, 176, 320),
  );
  const [chatWidth, setChatWidth] = useState(() =>
    panelWidth(stored("chat-width", 360), 360, 280, 600),
  );
  const [chatSessions, setChatSessions] = useState(() =>
    stored("chat-sessions-v1", {}),
  );
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyKey, setHistoryKey] = useState("");
  const chatPanel = useRef(null);
  const [taskId, setTaskId] = useState(() =>
    readRoute().page === "lesson" ? readRoute().task || "" : "",
  );
  const mode = "tutor";
  const [provider, setProvider] = useState(stored("provider", "auto"));
  const [drafts, setDrafts] = useState({});
  const [busyKey, setBusyKey] = useState(null);
  const busy = busyKey !== null;
  const [month, setMonth] = useState(new Date());
  const [timer, setTimer] = useState(() =>
    stored("timer-v1", {
      length: 1500,
      left: 1500,
      end: null,
      id: null,
      started: null,
    }),
  );
  const [now, setNow] = useState(Date.now());
  const [savingTimer, setSavingTimer] = useState(false);
  const completing = useRef(false);
  const t = (ru, en) => (language === "ru" ? ru : en);
  useEffect(() => {
    if (chatOpen && window.innerWidth <= 1000)
      chatPanel.current?.scrollIntoView({ block: "start" });
  }, [chatOpen]);
  useEffect(() => {
    const openTimerFromLesson = () => setTimerOpen(true);
    window.addEventListener("workspace:open-timer", openTimerFromLesson);
    return () => window.removeEventListener("workspace:open-timer", openTimerFromLesson);
  }, []);
  useEffect(() => {
    if (!timerOpen) return;
    const closeOutside = (event) => {
      if (!timerPopoverRef.current?.contains(event.target)) setTimerOpen(false);
    };
    const closeEscape = (event) => {
      if (event.key === "Escape") setTimerOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [timerOpen]);
  useEffect(() => {
    try {
      localStorage.setItem(
        accountPrefix + "nav-width",
        JSON.stringify(navWidth),
      );
      localStorage.setItem(
        accountPrefix + "chat-width",
        JSON.stringify(chatWidth),
      );
      localStorage.setItem(
        accountPrefix + "chat-sessions-v1",
        JSON.stringify(chatSessions),
      );
    } catch {
      /* The workspace remains usable if browser storage is unavailable. */
    }
  }, [accountPrefix, navWidth, chatWidth, chatSessions]);
  useEffect(() => {
    const open = (event) => {
      const target = courses.find(
        (c) =>
          enrollments.includes(c.id) &&
          c.documents?.some((doc) => doc.id === event.detail.id),
      );
      if (!target) return;
      setDocId(event.detail.id);
      setDocAnchor(event.detail.anchor || "");
      setCourseId(target.id);
      setTaskId("");
      setPage("knowledge");
    };
    window.addEventListener("workspace:open-document", open);
    return () => window.removeEventListener("workspace:open-document", open);
  }, [courses, enrollments]);
  useEffect(() => {
    if (page !== "knowledge" || !docAnchor) return;
    const handle = setTimeout(
      () =>
        document
          .getElementById("doc-heading-" + headingSlug(docAnchor))
          ?.scrollIntoView({ block: "start" }),
      80,
    );
    return () => clearTimeout(handle);
  }, [page, docId, docAnchor]);

  useEffect(() => {
    let alive = true;
    let refreshing = false;
    const controller = createStateSync({
      account: accountPrefix + user.username, api: accountApi,
      onChange: setRecords, onStatus: setSyncStatus,
    });
    syncRef.current = controller;
    const cache = async (c, e) => {
      if (leaseRef.current || localTicket()?.user?.id === user.id) await cacheWorkspace(user, c, e).catch(() => {});
    };
    const refresh = async () => {
      if (!alive || refreshing || document.visibilityState === "hidden" || !navigator.onLine) return;
      refreshing = true;
      try {
        const result = await accountApi("auth/me");
        if (!alive || !revalidatedRef.current(result)) return;
        offlineRef.current = false;
        const [fullCourses, catalog, p] = await Promise.all([
          accountApi("content"),
          accountApi("catalog"),
          accountApi("providers"),
          controller.sync(),
        ]);
        if (!alive) return;
        const c = mergeCourseCatalog(fullCourses, catalog);
        coursesRef.current = c;
        setCourses(c);
        setProviders(p);
        setEnrollments(result.enrollments);
        await cache(c, result.enrollments);
      } catch { /* Keep the last complete local workspace and queued edits. */ }
      finally { refreshing = false; }
    };
    const trigger = () => void refresh();
    refreshWorkspaceRef.current = trigger;
    const offline = () => { offlineRef.current = true; setSyncStatus(old => ({ ...old,state:"offline" })); };
    const interval = setInterval(trigger, 20000);
    window.addEventListener("online", trigger);
    window.addEventListener("focus", trigger);
    window.addEventListener("offline", offline);
    document.addEventListener("visibilitychange", trigger);
    const load = async () => {
      try {
        if (initialOffline) {
          const cached = await cachedWorkspace(user);
          if (!cached) throw new Error("Offline course cache unavailable");
          await controller.init({ localOnly:true });
          if (!alive) return;
          coursesRef.current = cached.courses;
          setCourses(cached.courses);
          setEnrollments(cached.enrollments);
          setProviders({});
          setReady(true);
          return;
        }
        const [fullCourses, , p, catalog] = await Promise.all([
          accountApi("content"),
          controller.init(),
          accountApi("providers"),
          accountApi("catalog"),
        ]);
        if (!alive) return;
        const c = mergeCourseCatalog(fullCourses, catalog);
        coursesRef.current = c;
        setCourses(c);
        setProviders(p);
        await cache(c, initialEnrollments);
        if (alive) setReady(true);
      } catch (error) {
        if (!alive) return;
        if (isUnavailable(error) && offlineSession(localTicket())?.user.id === user.id) {
          const cached = await cachedWorkspace(user).catch(() => null);
          if (cached && alive) {
            offlineRef.current = true;
            await controller.init({ localOnly:true });
            if (!alive) return;
            coursesRef.current = cached.courses;
            setCourses(cached.courses);
            setEnrollments(cached.enrollments);
            setReady(true);
            return;
          }
        }
        if (alive) setError(error.message);
      }
    };
    void load().catch(error => { if (alive) setError(error.message); });
    return () => {
      alive = false;
      refreshWorkspaceRef.current = null;
      clearInterval(interval);
      window.removeEventListener("online",trigger);
      window.removeEventListener("focus",trigger);
      window.removeEventListener("offline",offline);
      document.removeEventListener("visibilitychange",trigger);
      controller.close();
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    localStorage.setItem(accountPrefix + "theme", JSON.stringify(theme));
    localStorage.setItem(accountPrefix + "lang", JSON.stringify(language));
  }, [theme, language]);
  useEffect(() => {
    localStorage.setItem(accountPrefix + "timer-v1", JSON.stringify(timer));
  }, [timer]);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    localStorage.setItem(accountPrefix + "course", JSON.stringify(courseId));
    localStorage.setItem(accountPrefix + "lesson", JSON.stringify(lessonId));
    localStorage.setItem(accountPrefix + "provider", JSON.stringify(provider));
  }, [courseId, lessonId, provider]);

  useEffect(() => {
    if (ready && page === "catalog") refreshWorkspaceRef.current?.();
  }, [ready, page]);
  const enrolledCourses = useMemo(() => courses.filter((c) => enrollments.includes(c.id)), [courses, enrollments]);
  const reviewMinute = Math.floor(now / 60000);
  const reviews = useMemo(() => reviewSummary(enrolledCourses, records, reviewBank, reviewMinute * 60000), [enrolledCourses, records, reviewMinute]);
  useEffect(() => {
    if (ready && enrolledCourses.length === 0) setPage("catalog");
  }, [ready, enrolledCourses.length]);
  const course =
    enrolledCourses.find((c) => c.id === courseId) || enrolledCourses[0];
  const lesson =
    [...(course?.lessons || []), ...(course?.practice || [])].find(
      (l) => l.id === lessonId,
    ) || course?.lessons[0];
  const isPractice = Boolean(
    course?.practice?.some((item) => item.id === lesson?.id),
  );
  const route = studyRoute(course);
  const moduleGroups = [];
  const groupLookup = new Map();
  for (const unit of route) {
    const anchor = unit.route_after ? course?.lessons.find((item) => item.id === unit.route_after) : unit;
    const name = unit.module || anchor?.module || t("Маршрут", "Route");
    if (!groupLookup.has(name)) {
      const group = { name, units: [] };
      groupLookup.set(name, group);
      moduleGroups.push(group);
    }
    groupLookup.get(name).units.push(unit);
  }
  const groupedNavigation = moduleGroups.length > 1 && moduleGroups.length <= 10;
  const renderRouteItem = (unit) => (
    <button
      key={unit.id}
      data-testid={unit.route_after ? "route-practice-item" : undefined}
      className={"lesson-link " + (page === "lesson" && unit.id === lesson?.id ? "selected" : "")}
      onClick={() => openLesson(course, unit)}
    >
      <span className="mono">{unit.route_after ? <Target size={14} /> : String(course.lessons.indexOf(unit) + 1).padStart(2, "0")}</span>
      <span>{unit.title}{unit.tasks.every((task) => task.optional) ? " · " + t("факультатив", "optional") : ""}</span>
      {lessonComplete(unit, records) ? <Check size={14} /> : practiceCovered(unit, records) ? <span title={t("Аналог уже решён", "Equivalent solved")}>≈</span> : routeSkipped(unit, records) ? <span title={t("Пропущено", "Skipped")}>—</span> : null}
    </button>
  );
  const customNotes = Object.entries(records)
    .filter(([key, value]) => key.startsWith("note:" + course?.id + ":memo:") && typeof value === "string" && value.trim())
    .map(([key, value]) => ({ id: key.slice(5), value }));
  const integrated = Boolean(course?.practice?.some((unit) => unit.route_after));
  const lessonUnits = isPractice && isReadingOnly(lesson) && lesson.route_after
    ? route.flatMap((unit) => unit.id === lesson.route_after ? [unit, lesson] : [unit])
    : isPractice && !lesson?.route_after
      ? practiceUnits(course).filter((unit) => !unit.route_after)
      : route;
  const lessonIndex = lessonUnits.indexOf(lesson);
  const forwardUnit = lessonUnits.slice(lessonIndex + 1).find((unit) =>
    !practiceCovered(unit, records) && !routeSkipped(unit, records),
  );
  const covered = practiceCovered(lesson, records);
  const skipped = routeSkipped(lesson, records);
  const selectedDocument =
    course?.documents?.find((doc) => doc.id === docId) ||
    course?.documents?.[0];
  useEffect(() => {
    const restore = () => {
      const route = readRoute();
      setPage(route.page || "home");
      setCourseId(route.course || "");
      if (route.page === "lesson") setLessonId(route.item || "");
      if (route.page === "knowledge") {
        setDocId(route.item || "");
        setDocAnchor("");
      }
      setTaskId(route.page === "lesson" ? route.task || "" : "");
      setChatOpen(false);
      setModal("");
    };
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);
  useEffect(() => {
    if (!ready || !course) return;
    const id =
      page === "lesson"
        ? lesson?.id
        : page === "knowledge"
          ? selectedDocument?.id
          : "";
    const task =
      page === "lesson" && lesson?.tasks.some((t) => t.id === taskId)
        ? taskId
        : "";
    const hash = routeHref(course.id, page, id, task);
    if (window.location.hash !== hash) {
      if (!routeInitialized.current)
        window.history.replaceState(null, "", hash);
      else window.history.pushState(null, "", hash);
    }
    routeInitialized.current = true;
  }, [ready, course, page, lesson, selectedDocument, taskId]);
  useEffect(() => {
    if (page === "lesson" && taskId)
      document
        .getElementById("task-" + taskId)
        ?.scrollIntoView({ block: "nearest" });
  }, [ready, page, taskId]);
  useEffect(() => {
    localStorage.setItem(accountPrefix + "timer-sound", JSON.stringify(sound));
  }, [sound, accountPrefix]);
  const stats = course
    ? progress(course, records)
    : { done: 0, total: 0, percent: 0, passed: 0, gates: 0 };
  const days = activity(records);
  const localDay = dateKey(new Date(now));
  const rhythm = streakSummary(streakActivity(records), new Date(now));
  const focusToday = focusSummary(records, new Date(now));
  const currentInsight = course ? records["insight:" + course.id] : null;
  const phraseKey = course ? course.id + ":" + language + ":" + localDay : "";
  const dailyPhrase = records["daily_phrase:" + phraseKey]?.phrase || "";
  const phraseAttempt = useRef("");
  useEffect(() => {
    if (!ready || !course || page !== "home" || initialOffline || dailyPhrase || !navigator.onLine) return;
    if (insightStatus === "checking" || insightStatus === "refreshing") return;
    if (!Object.values(providers).some(Boolean) || phraseAttempt.current === phraseKey) return;
    phraseAttempt.current = phraseKey;
    accountApi("daily-phrase", {
      method: "POST",
      body: JSON.stringify({ course_id: course.id, day: localDay, provider, language }),
    }).then((result) => syncRef.current?.remember("daily_phrase", phraseKey, result))
      .catch(() => { /* Keep the course-specific fallback if AI is unavailable. */ });
  }, [ready, course?.id, page, initialOffline, dailyPhrase, insightStatus, providers, phraseKey, provider, language, localDay]);
  useEffect(() => {
    if (!ready || !course || initialOffline) return;
    const generatedAt = Date.parse(currentInsight?.generated_at || "");
    if (currentInsight?.analysis_version === 3 && Number.isFinite(generatedAt) && Date.now() - generatedAt < 7 * 86400000) {
      setInsightStatus("current");
      return;
    }
    if (!navigator.onLine) {
      setInsightStatus("offline");
      return;
    }
    const available = provider === "auto"
      ? ["humanizer", "glm", "openai", "opencode"].some((name) => providers[name])
      : Boolean(providers[provider]);
    if (!available) {
      setInsightStatus("unavailable");
      return;
    }
    const attemptKey = accountPrefix + "insight-attempt:v3:" + course.id;
    const lastAttempt = Number(readLocal(attemptKey, 0));
    if (lastAttempt && Date.now() - lastAttempt < 86400000) {
      setInsightStatus("waiting");
      return;
    }
    try { localStorage.setItem(attemptKey, JSON.stringify(Date.now())); } catch { /* Server cache is the second guard. */ }
    setInsightStatus("refreshing");
    let active = true;
    accountApi("insights", {
      method: "POST",
      body: JSON.stringify({ course_id: course.id, provider, language }),
    }).then((result) => {
      if (!active) return;
      setInsightStatus("current");
      return syncRef.current?.remember("insight", course.id, result).catch(() => {});
    }).catch(() => {
      if (active) setInsightStatus("error");
    });
    return () => { active = false; };
  }, [ready, course?.id, currentInsight?.generated_at, currentInsight?.analysis_version, provider, language, providers, initialOffline, accountPrefix]);
  useEffect(() => {
    if (!ready || !course || page !== "home" || dailyShown.current === localDay)
      return;
    dailyShown.current = localDay;
    const key = accountPrefix + "daily-streak-prompt";
    if (readLocal(key, "") === localDay) return;
    setDailyPrompt(localDay);
    try {
      localStorage.setItem(key, JSON.stringify(localDay));
    } catch {
      /* In-memory guard still applies. */
    }
  }, [ready, course, page, localDay, accountPrefix]);
  useEffect(() => {
    if (!ready || !course || !rhythm.todayDone) return;
    const key = accountPrefix + "streak-celebrated";
    if (readLocal(key, "") === localDay) return;
    setDailyPrompt(localDay);
    try { localStorage.setItem(key, JSON.stringify(localDay)); } catch { /* In-memory state is enough for this visit. */ }
  }, [ready, course?.id, rhythm.todayDone, localDay, accountPrefix]);
  useEffect(
    () => () => {
      if (audio.current) void audio.current.close().catch(() => {});
    },
    [],
  );
  const seconds = remaining(timer, now);
  const noiseActive =
    ready &&
    Boolean(timer.end) &&
    seconds > 0 &&
    !savingTimer &&
    timer.length !== 300 &&
    noise !== "off";
  useEffect(() => {
    try {
      localStorage.setItem(
        accountPrefix + "focus-noise",
        JSON.stringify(noise),
      );
      localStorage.setItem(
        accountPrefix + "focus-noise-volume",
        JSON.stringify(noiseVolume),
      );
    } catch {
      /* Browser storage is optional. */
    }
  }, [accountPrefix, noise, noiseVolume]);
  useEffect(() => {
    if (!noiseActive) return;
    const playback = createFocusNoise(noise);
    if (!playback) return;
    noiseAudio.current = playback;
    // A restored timer may need another gesture under browser autoplay rules.
    const resume = () => playback.resume();
    resume();
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      playback.stop();
      noiseAudio.current = null;
    };
  }, [noiseActive, noise]);
  useEffect(() => {
    noiseAudio.current?.volume(noiseVolume);
  }, [noiseActive, noise, noiseVolume]);
  const next = nextStudyLesson(course, records);
  const activeDocument = page === "knowledge" ? selectedDocument : null;
  const activeLesson = page === "lesson" ? lesson : null;
  const activeTask =
    activeLesson?.tasks.find((task) => task.id === taskId) || null;
  const scope =
    activeDocument?.id || activeTask?.id || activeLesson?.id || course?.id;
  const chatScopeKey = scope + ":" + mode;
  const sessionId = chatSessions[chatScopeKey] || "";
  const chatKey = chatScopeKey + (sessionId ? ":" + sessionId : "");
  const sessionPrefix = chatScopeKey + ":";
  const sessionIds = [
    ...new Set([
      "",
      ...Object.keys(records)
        .filter((key) => key.startsWith("chat:" + sessionPrefix))
        .map((key) => key.slice(("chat:" + sessionPrefix).length)),
      ...Object.keys(drafts)
        .filter((key) => key.startsWith(sessionPrefix) && drafts[key].trim())
        .map((key) => key.slice(sessionPrefix.length)),
      ...(busyKey?.startsWith(sessionPrefix)
        ? [busyKey.slice(sessionPrefix.length)]
        : []),
      sessionId,
    ]),
  ];

  function selectChatSession(id) {
    setChatSessions((old) => ({ ...old, [chatScopeKey]: id }));
  }
  function newChatSession() {
    setHistoryOpen(false);
    setHistoryKey("");
    selectChatSession(crypto.randomUUID());
  }
  function sessionLabel(id) {
    if (!id) return t("Исходный чат", "Original chat");
    const first = records["chat:" + chatScopeKey + ":" + id]?.find(
      (message) => message.role === "user",
    );
    const pending = drafts[chatScopeKey + ":" + id]?.trim();
    return (
      (first
        ? first.content.slice(0, 40)
        : pending
          ? t("Черновик: ", "Draft: ") + pending.slice(0, 30)
          : t("Новая сессия", "New session")) +
      " · " +
      id.slice(0, 4)
    );
  }
  const knownScopes = new Map();
  for (const c of enrolledCourses) {
    knownScopes.set(c.id, { course: c, title: c.title });
    for (const l of [...c.lessons, ...(c.practice || [])]) {
      knownScopes.set(l.id, { course: c, lesson: l, title: l.title });
      for (const task of l.tasks)
        knownScopes.set(task.id, {
          course: c,
          lesson: l,
          task,
          title: l.title + " / " + task.type,
        });
    }
    for (const doc of c.documents || [])
      knownScopes.set(doc.id, { course: c, doc, title: doc.title });
  }
  const histories = Object.entries(records).flatMap(([key, value]) => {
    const match = key.match(
      /^chat:(.+):(tutor|reviewer|interviewer|stakeholder|planner)(?::([a-f0-9-]{36}))?$/,
    );
    if (!match || !Array.isArray(value) || !value.length) return [];
    const location = knownScopes.get(match[1]);
    if (!location) return [];
    return [
      {
        key,
        value,
        location,
        scope: match[1],
        mode: match[2],
        session: match[3] || "",
        title: location?.title || match[1],
        label:
          value.find((m) => m.role === "user")?.content?.slice(0, 80) ||
          t("Переписка", "Conversation"),
      },
    ];
  });
  const archived = histories.find((item) => item.key === historyKey);
  function resumeHistory(item) {
    if (!item.location || item.mode !== "tutor") return;
    const loc = item.location;
    if (loc.doc) openDocument(loc.course, loc.doc);
    else if (loc.lesson) openLesson(loc.course, loc.lesson);
    else openCourse(loc.course);
    setTaskId(loc.task?.id || "");
    setChatSessions((old) => ({
      ...old,
      [item.scope + ":tutor"]: item.session,
    }));
    setHistoryOpen(false);
    setHistoryKey("");
    setChatOpen(true);
  }
  const messages = records["chat:" + chatKey] || [];
  const draft = drafts[chatKey] || "";
  const setDraft = (value) =>
    setDrafts((old) => ({ ...old, [chatKey]: value }));

  async function save(kind, id, value, baseValue) {
    const key = kind + ":" + id;
    const previous = writes.current.get(key) || Promise.resolve();
    const operation = previous.then(async () => {
      try {
        const ok = await syncRef.current.save(kind, id, value, baseValue);
        if (ok && ["note", "answer", "skill_note"].includes(kind) && stored("draft:" + key, null) === value) {
          localStorage.removeItem(accountPrefix + "draft:" + key);
          localStorage.removeItem(accountPrefix + "draft-base:" + key);
        }
        return ok;
      } catch (e) {
        setError(e.message);
        return false;
      }
    });
    writes.current.set(key, operation);
    const ok = await operation;
    if (writes.current.get(key) === operation) writes.current.delete(key);
    return ok;
  }
  async function toggleTask(id, checked) {
    const key = "task:" + id;
    if (writes.current.has(key)) return;
    const previous = records[key] === true;
    setPendingTasks((old) => ({ ...old, [id]: true }));
    setRecords((old) => ({ ...old, [key]: checked }));
    const saved = await save("task", id, checked);
    if (!saved) setRecords((old) => ({ ...old, [key]: previous }));
    else if (checked && course?.track_id && course.lessons.flatMap((l) => l.tasks).filter((task) => !task.optional).every((task) => task.id === id || records["task:" + task.id] === true)) {
      refreshWorkspaceRef.current?.();
    }
    setPendingTasks((old) => ({ ...old, [id]: false }));
  }
  async function addCourseNote() {
    if (!course) return;
    const id = course.id + ":memo:" + crypto.randomUUID();
    await save("note", id, "# " + t("Новая заметка", "New note") + "\n\n");
  }
  async function deleteCourseNote(id) {
    if (!window.confirm(t("Удалить заметку? Это действие нельзя отменить.", "Delete this note? This cannot be undone."))) return;
    localStorage.removeItem(accountPrefix + "draft:note:" + id);
    localStorage.removeItem(accountPrefix + "draft-base:note:" + id);
    await save("note", id, "");
  }
  async function finishTimer(current, elapsed) {
    if (completing.current || !current.id) return;
    completing.current = true;
    setSavingTimer(true);
    const finishedAt =
      current.finishedAt ||
      (elapsed >= current.length && current.end ? current.end : Date.now());
    if (sound && soundedSession.current !== current.id && !current.finishedAt) {
      soundedSession.current = current.id;
      timerSound(audio, true);
    }
    setTimer((old) => ({
      ...old,
      end: null,
      left: Math.max(0, current.length - elapsed),
      finishedAt,
    }));
    const ok =
      current.length === 300 ||
      elapsed <= 0 ||
      (await save("session", current.id, {
        seconds: elapsed,
        date: dateKey(new Date(finishedAt)),
        lesson: current.lesson,
        course: current.course,
        duration: current.length,
        completed: elapsed >= current.length,
      }));
    if (ok)
      setTimer({
        length: current.length,
        left: current.length,
        end: null,
        id: null,
        started: null,
      });
    completing.current = false;
    setSavingTimer(false);
  }
  useEffect(() => {
    if (ready && timer.end && seconds === 0 && !completing.current)
      void finishTimer(timer, timer.length);
    // The saved session ID makes retries idempotent.
  }, [ready, seconds, timer.end]);

  function toggleTimer() {
    const started = Date.now();
    setNow(started);
    if (sound && !timer.end) timerSound(audio);
    if (timer.end)
      setTimer((old) => ({ ...old, end: null, left: remaining(old, started) }));
    else
      setTimer((old) => ({
        ...old,
        finishedAt: null,
        end: started + old.left * 1000,
        id: old.id || crypto.randomUUID(),
        started: old.started || started,
        lesson: old.lesson || lesson?.id,
        course: old.course || course?.id,
      }));
  }
  function discardTimer() {
    setTimer({
      length: timer.length,
      left: timer.length,
      end: null,
      id: null,
      started: null,
    });
    setModal("");
  }
  async function enrollCourse(c) {
    try {
      const result = await accountApi("enrollments/" + encodeURIComponent(c.id), {
        method: "POST",
      });
      const [fullCourses, catalog] = await Promise.all([
        accountApi("content"),
        accountApi("catalog"),
      ]);
      const updatedCourses = mergeCourseCatalog(fullCourses, catalog);
      const startedCourse = fullCourses.find((course) => course.id === c.id);
      if (!startedCourse?.lessons?.length) {
        throw new Error("Course content is not available after enrollment");
      }
      coursesRef.current = updatedCourses;
      setCourses(updatedCourses);
      setEnrollments(result.enrollments);
      if (localTicket()?.user.id === user.id) await cacheWorkspace(user, updatedCourses, result.enrollments).catch(() => {});
      setCourseId(c.id);
      setLessonId(startedCourse.lessons[0].id);
      setPage("home");
      setModal("");
      setChatOpen(false);
    } catch (e) {
      setError(e.message);
    }
  }
  async function stopCourse(c) {
    if (!window.confirm(t("Прекратить прохождение? Прогресс и заметки сохранятся.", "Stop studying this course? Progress and notes will be preserved."))) return;
    try {
      const result = await accountApi("enrollments/" + encodeURIComponent(c.id), { method: "DELETE" });
      setEnrollments(result.enrollments);
      setChatOpen(false);
      setHistoryKey("");
      setTaskId("");
      setPage(result.enrollments.length ? "courses" : "catalog");
      const [fullCourses, catalog] = await Promise.all([accountApi("content"), accountApi("catalog")]);
      const updatedCourses = mergeCourseCatalog(fullCourses, catalog);
      coursesRef.current = updatedCourses;
      setCourses(updatedCourses);
      if (localTicket()?.user.id === user.id) await cacheWorkspace(user, updatedCourses, result.enrollments).catch(() => {});
    } catch (e) {
      setError(e.message);
    }
  }
  function openCourse(c) {
    if (!c || !enrollments.includes(c.id)) return;
    setCourseId(c.id);
    setLessonId(c.lessons[0].id);
    setTaskId("");
    setPage("home");
    setModal("");
    setChatOpen(false);
  }
  function openLesson(c, l) {
    if (!c || !l) return;
    setModal("");
    setCourseId(c.id);
    setLessonId(l.id);
    setTaskId("");
    setChatOpen(false);
    setPage("lesson");
  }
  function openDocument(c, doc) {
    if (!c || !doc) return;
    setModal("");
    setCourseId(c.id);
    setDocId(doc.id);
    setDocAnchor("");
    setTaskId("");
    setChatOpen(false);
    setPage("knowledge");
  }
  function openChat(id = "") {
    setTaskId(id);
    setHistoryOpen(false);
    setHistoryKey("");
    setChatOpen(true);
  }
  async function send(event) {
    event.preventDefault();
    if (!draft.trim() || busy || !course) return;
    const text = draft.trim();
    const key = chatKey;
    setBusyKey(key);
    setDraft("");
    try {
      const result = await accountApi("chat", {
        method: "POST",
        body: JSON.stringify({
          course_id: course.id,
          lesson_id: activeLesson?.id || null,
          task_id: activeTask?.id || null,
          document_id: activeDocument?.id || null,
          session_id: sessionId || null,
          text,
          mode,
          provider,
          language,
        }),
      });
      await syncRef.current.remember("chat", key, result.messages);
    } catch (e) {
      setError(e.message);
      setDrafts((old) => ({ ...old, [key]: old[key] || text }));
    } finally {
      setBusyKey(null);
    }
  }
  function exportData() {
    const blob = new Blob(
      [
        JSON.stringify(
          { version: 2, account: user.username, records },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learning-workspace-" + dateKey() + ".json";
    a.click();
    URL.revokeObjectURL(url);
  }
  const totalSeconds = Object.values(days).reduce((a, b) => a + b, 0);
  const today = days[localDay] || 0;
  const fmt = (value) => Math.floor(value / 60) + " " + t("мин", "min");
  const weekSeconds = weekTotal(days, new Date());
  const lastWeekSeconds = weekTotal(days, new Date(Date.now() - 7 * 86400000));
  const weeklyDelta = Math.round((weekSeconds - lastWeekSeconds) / 60);
  const streak = rhythm.current;
  const activeWeek = getWeekDays(new Date()).filter(
    (d) => (days[dateKey(d)] || 0) > 0,
  ).length;
  const lowSkill = course?.skills.find(
    (skill) =>
      Number.isInteger(records["skill:" + course.id + ":" + skill]) &&
      records["skill:" + course.id + ":" + skill] < 3,
  );
  const insightTitle = lowSkill
    ? t("Время закрепить " + lowSkill, "Revisit " + lowSkill)
    : weekSeconds === 0
      ? t("Начни с одной сессии", "Start with one session")
      : weeklyDelta > 0
        ? t("Ты набираешь темп", "You're building momentum")
        : t("Сохрани ритм", "Keep your rhythm");
  const insightBody = lowSkill
    ? t(
        "По твоей самооценке эта тема пока ниже 3/4. Попробуй новую задачу без подсказок.",
        "Your self-rating is below 3/4. Try a fresh task independently.",
      )
    : weekSeconds === 0
      ? t(
          "На этой неделе ещё нет фокус-сессий. 25 минут сегодня — хорошее начало.",
          "No focus sessions yet this week. Twenty-five minutes is a good start.",
        )
      : weeklyDelta > 0
        ? t(
            "На этой неделе уже " +
              fmt(weekSeconds) +
              " — на " +
              weeklyDelta +
              " мин больше предыдущей.",
            "This week: " +
              fmt(weekSeconds) +
              ", up " +
              weeklyDelta +
              " min from last week.",
          )
        : t(
            "На этой неделе " +
              activeWeek +
              " активных дней и " +
              fmt(weekSeconds) +
              " практики. Продолжай без перегрузки.",
            activeWeek +
              " active days and " +
              fmt(weekSeconds) +
              " this week. Keep it sustainable.",
          );

  const workspaceContext = {
    accountPrefix,
    enrollments,
    courses,
    records,
    pendingTasks,
    providers,
    error,
    setError,
    ready,
    page,
    setPage,
    modal,
    setModal,
    sound,
    setSound,
    noise,
    setNoise,
    noiseVolume,
    setNoiseVolume,
    dailyPrompt,
    setDailyPrompt,
    insightStatus,
    courseId,
    setCourseId,
    setLessonId,
    theme,
    setTheme,
    language,
    setLanguage,
    chatOpen,
    setChatOpen,
    setTaskId,
    provider,
    setProvider,
    busy,
    month,
    setMonth,
    timer,
    setTimer,
    savingTimer,
    t,
    enrolledCourses,
    reviews,
    course,
    lesson,
    isPractice,
    route,
    customNotes,
    lessonUnits,
    lessonIndex,
    forwardUnit,
    covered,
    skipped,
    selectedDocument,
    stats,
    days,
    localDay,
    rhythm,
    focusToday,
    seconds,
    next,
    save,
    toggleTask,
    addCourseNote,
    deleteCourseNote,
    finishTimer,
    toggleTimer,
    discardTimer,
    enrollCourse,
    stopCourse,
    dailyPhrase,
    openCourse,
    openLesson,
    openDocument,
    openChat,
    exportData,
    totalSeconds,
    today,
    fmt,
    weekSeconds,
    lastWeekSeconds,
    weeklyDelta,
    streak,
    activeWeek,
    insightTitle,
    insightBody,
    onLogout,
    user,
    sidebar,
    setSidebar,
    navWidth,
    setNavWidth,
    moduleGroups,
    groupedNavigation,
    renderRouteItem,
    integrated,
    chatPanel,
    chatWidth,
    setChatWidth,
    historyOpen,
    setHistoryOpen,
    setHistoryKey,
    activeDocument,
    activeLesson,
    activeTask,
    archived,
    resumeHistory,
    histories,
    sessionId,
    selectChatSession,
    sessionIds,
    sessionLabel,
    newChatSession,
    messages,
    busyKey,
    chatKey,
    draft,
    setDraft,
    send
  };

  return (
    <WorkspaceContext.Provider value={workspaceContext}>
      <CourseContext.Provider value={course}>
      <div className="app">
        <header className="topbar">
          <button
            className="icon"
            aria-label={t("Навигация", "Navigation")}
            onClick={() => setSidebar(!sidebar)}
          >
            <Menu size={19} />
          </button>
          <button className="brand" onClick={() => setPage("home")}>
            <span className="logo">
              L<span className="logo-star">✳</span>
            </span>
            <span>
              LEARNING<span className="brand-accent">/</span>WORKSPACE
            </span>
          </button>
          <div className="top-right">
            <button
              className="account-pill secondary"
              aria-label={t("Аккаунт", "Account")}
              onClick={() => setModal("account")}
            >
              <UserRound size={15} />
              <span>{user.username}</span>
            </button>
            <div className="timer-control" ref={timerPopoverRef}>
              <button
                className={"top-timer" + (timer.end ? " running" : "")}
                aria-label={t("Таймер " + String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0"), "Timer " + String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0"))}
                aria-expanded={timerOpen}
                aria-controls="top-timer-popover"
                data-testid="top-timer-toggle"
                onClick={() => setTimerOpen((open) => !open)}
                title={t("Управлять таймером", "Manage focus timer")}
              >
                <Clock size={14} />{" "}
                {String(Math.floor(seconds / 60)).padStart(2, "0")}:
                {String(seconds % 60).padStart(2, "0")}
                <span className="timer-state-dot" />
              </button>
              {timerOpen && (
                <div className="timer-popover" id="top-timer-popover" role="dialog" aria-label={t("Управление таймером", "Timer controls")}>
                  <div className="timer-popover-head">
                    <span className="eyebrow">{t("ФОКУС-СЕССИЯ", "FOCUS SESSION")}</span>
                    <strong>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong>
                  </div>
                  <div className="timer-popover-actions">
                    <button className="primary" disabled={!ready || savingTimer || seconds === 0 || Boolean(timer.finishedAt)} aria-label={timer.end ? "Pause timer" : "Start timer"} onClick={() => { toggleTimer(); setTimerOpen(false); }}>
                      {timer.end ? <Pause size={15} /> : <Play size={15} />}
                      {timer.end ? t("Пауза", "Pause") : t("Старт", "Start")}
                    </button>
                    <button className="secondary" disabled={!ready || savingTimer || !timer.id} aria-label="Save and reset timer" onClick={() => { void finishTimer(timer, timer.length - seconds); setTimerOpen(false); }}>
                      <RotateCcw size={15} /> {t("Завершить", "Finish")}
                    </button>
                  </div>
                  <label className="timer-duration">
                    {t("Длительность", "Duration")}
                    <select aria-label={t("Длительность таймера", "Timer duration")} disabled={Boolean(timer.id)} value={timer.length} onChange={(event) => setTimer({ length: +event.target.value, left: +event.target.value, end: null, id: null, started: null })}>
                      <option value={1500}>25 min</option><option value={3000}>50 min</option><option value={5400}>90 min</option><option value={300}>5 min · break</option>
                    </select>
                  </label>
                  <button className="text-button timer-open-focus" onClick={() => { setTimerOpen(false); setPage("focus"); }}>{t("Открыть страницу фокуса", "Open focus page")} <ArrowRight size={14} /></button>
                </div>
              )}
            </div>
            <button
              className="icon"
              aria-label={t("Сменить тему", "Toggle theme")}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <button
              className="icon"
              aria-label="Settings"
              onClick={() => setModal("account")}
            >
              <Settings size={19} />
            </button>
          </div>
        </header>
        <SyncStatus status={syncStatus} t={t} retry={() => void syncRef.current?.sync().catch(() => {})} resolve={(key, local) => void syncRef.current?.resolve(key, local).catch(e => setError(e.message))} />
        {error && (
          <div className="error" role="alert">
            {error}
            <button
              className="icon"
              onClick={() => setError("")}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        )}
        <div
          className={
            "layout " +
            (sidebar ? "has-nav " : "") +
            (chatOpen && course ? "has-chat" : "")
          }
          style={{
            "--nav-width": navWidth + "px",
            "--chat-width": chatWidth + "px",
          }}
        >
          <WorkspaceSidebar />
          <WorkspaceMain />
          {chatOpen && course && <WorkspaceChatPanel />}
        </div>
        {ready && course && (
          <button
            className="chat-toggle"
            type="button"
            aria-expanded={chatOpen}
            aria-controls={chatOpen ? "mentor-panel" : undefined}
            aria-label={
              chatOpen
                ? t("Свернуть AI-чат", "Hide AI chat")
                : t("Открыть AI-чат", "Show AI chat")
            }
            title={
              chatOpen
                ? t("Свернуть AI-чат", "Hide AI chat")
                : t("Открыть AI-чат", "Show AI chat")
            }
            onClick={() => setChatOpen((open) => !open)}
          >
            {chatOpen ? (
              <PanelRightClose size={18} />
            ) : (
              <MessageCircle size={18} />
            )}
          </button>
        )}
      </div>
      </CourseContext.Provider>
    </WorkspaceContext.Provider>
  );
}
