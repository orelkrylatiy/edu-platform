import { useEffect, useState, useRef, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowUpRight,
  ArrowRight,
  LogOut,
  UserRound,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Menu,
  MessageCircle,
  Moon,
  PanelLeftClose,
  PanelRightClose,
  Play,
  Pause,
  RotateCcw,
  Settings,
  Sun,
  X,
  ChartNoAxesColumn,
  Sparkles,
  NotebookPen,
  ScanLine,
  Target,
  Flame,
} from "lucide-react";
import {
  activity,
  dateKey,
  lessonComplete,
  nextStudyLesson,
  studyRoute,
  practiceCovered,
  routeSkipped,
  monthCells,
  progress,
  remaining,
  getWeekDays,
  weekTotal,
  streakSummary,
  focusSummary,
  advanceCalendar,
} from "./learning.js";
import { createFocusNoise, noiseKind, noiseLevel } from "./focus-noise.js";
import "./style.css";
import { Landing, CatalogView } from "./auth.jsx";

const nav = [
  ["home", "Обзор", "Overview"],
  ["practice", "Практикум", "Practice"],
  ["calendar", "Активность", "Activity"],
  ["focus", "Фокус", "Focus"],
  ["artifacts", "Материалы", "Materials"],
];
const navIcons = {
  home: ScanLine,
  practice: Target,
  calendar: CalendarDays,
  focus: Clock,
  artifacts: NotebookPen,
};
const CourseContext = createContext(null);
const routePages = new Set([
  "home",
  "lesson",
  "practice",
  "knowledge",
  "calendar",
  "focus",
  "artifacts",
  "review",
  "catalog",
]);
function readRoute() {
  const hash = window.location.hash;
  if (!hash.startsWith("#/")) return {};
  const [course, page, item, task] = hash
    .slice(2)
    .split("/")
    .map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return "";
      }
    });
  return { course, page: routePages.has(page) ? page : null, item, task };
}
const routeHref = (course, page, item, task) =>
  "#/" +
  [course, page, item, task].filter(Boolean).map(encodeURIComponent).join("/");
function Modal({ title, children, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      className="workspace-modal"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="modal-body">
        <div className="section-head">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close dialog" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function timerSound(audio, ending = false) {
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!audio.current || audio.current.state === "closed")
      audio.current = new Context();
    const ctx = audio.current;
    const play = () => {
      if (ctx.state !== "running") return;
      const tones = ending ? [523.25, 659.25, 783.99] : [659.25, 880];
      tones.forEach((frequency, index) => {
        const oscillator = ctx.createOscillator(),
          gain = ctx.createGain();
        const start = ctx.currentTime + 0.02 + index * 0.18;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
        };
        oscillator.start(start);
        oscillator.stop(start + 0.25);
      });
    };
    if (ctx.state === "running") play();
    else
      void ctx
        .resume()
        .then(play)
        .catch(() => {});
  } catch {
    /* Audio availability must not affect focus sessions. */
  }
}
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

function PanelResize({ side, value, onChange, t }) {
  const isNav = side === "nav";
  const min = isNav ? 176 : 280;
  const max = isNav ? 320 : 600;
  const limit = () =>
    Math.min(max, Math.floor(window.innerWidth * (isNav ? 0.28 : 0.42)));
  const update = (width) => onChange(clamp(width, min, Math.max(min, limit())));
  const drag = useRef(null);
  const label = isNav
    ? t("Ширина навигации", "Navigation width")
    : t("Ширина чата", "Chat width");
  return (
    <div
      className={"panel-resize resize-" + side}
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={0}
      title={label}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus();
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {
          x: e.clientX,
          width: e.currentTarget.parentElement.getBoundingClientRect().width,
        };
      }}
      onPointerMove={(e) => {
        if (drag.current && e.currentTarget.hasPointerCapture(e.pointerId)) {
          update(
            drag.current.width +
              (e.clientX - drag.current.x) * (isNav ? 1 : -1),
          );
        }
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
      onKeyDown={(e) => {
        const current =
          e.currentTarget.parentElement.getBoundingClientRect().width;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          update(
            current + (e.key === "ArrowRight" ? 16 : -16) * (isNav ? 1 : -1),
          );
        } else if (e.key === "Home" || e.key === "End") {
          e.preventDefault();
          update(e.key === "Home" ? min : max);
        }
      }}
      onDoubleClick={() => update(isNav ? 224 : 360)}
    />
  );
}
const readLocal = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
async function api(path, options = {}) {
  const response = await fetch(import.meta.env.BASE_URL + "api/" + path, {
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Workspace": "1",
      ...options.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    if (
      response.status === 401 &&
      !["auth/login", "auth/register"].includes(path)
    )
      window.dispatchEvent(new Event("workspace:session-expired"));
    throw new Error(
      typeof body.detail === "string" ? body.detail : "HTTP " + response.status,
    );
  }
  return response.json();
}
function headingSlug(label) {
  return String(label)
    .toLocaleLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
function linkWiki(raw, course) {
  return String(raw || "").replace(/\[\[([^\]]+)\]\]/g, (original, text) => {
    const [title, anchor] = text.split("#");
    const doc = course?.documents?.find(
      (item) => item.title === title.trim() || item.id === title.trim(),
    )?.id;
    if (doc)
      return (
        "[" +
        text +
        "](#workspace-doc/" +
        doc +
        "/" +
        encodeURIComponent(anchor || "") +
        ")"
      );
    const external = course?.document_links?.[title.trim()];
    if (typeof external === "string" && /^https?:\/\//.test(external))
      return "[" + text + "](" + external + ")";
    return original;
  });
}
function RenderMarkdown({ text }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => (
          <a
            href={href}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}
            onClick={(event) => {
              if (href?.startsWith("#workspace-doc/")) {
                event.preventDefault();
                const [, id, anchor = ""] = href.slice(1).split("/");
                window.dispatchEvent(
                  new CustomEvent("workspace:open-document", {
                    detail: { id, anchor: decodeURIComponent(anchor) },
                  }),
                );
              }
            }}
          >
            {children}
          </a>
        ),
        h2: ({ children }) => (
          <h2 id={"doc-heading-" + headingSlug(children)}>{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 id={"doc-heading-" + headingSlug(children)}>{children}</h3>
        ),
        img: ({ alt }) => (
          <span className="image-placeholder">[{alt || "image"}]</span>
        ),
      }}
    >
      {text}
    </Markdown>
  );
}
function Md({ children }) {
  const course = useContext(CourseContext);
  const content = linkWiki(children, course);
  return (
    <>
      {content
        .split(/(<details>[\s\S]*?<\/details>)/g)
        .map((segment, index) => {
          const hint = segment.match(
            /^<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>$/,
          );
          return hint ? (
            <details className="study-hint" key={index}>
              <summary>{hint[1].trim()}</summary>
              <div className="prose">
                <RenderMarkdown text={hint[2].trim()} />
              </div>
            </details>
          ) : (
            <RenderMarkdown key={index} text={segment} />
          );
        })}
    </>
  );
}
function migrateLegacyLocal(user) {
  if (!user.is_owner) return;
  const prefix = "account:" + user.id + ":";
  if (localStorage.getItem(prefix + "legacy-imported")) return;
  const previousKeys = [
    "theme",
    "lang",
    "course",
    "lesson",
    "provider",
    "timer-v1",
  ];
  Object.keys(localStorage)
    .filter((key) => key.startsWith("draft:"))
    .forEach((key) => previousKeys.push(key));
  previousKeys.forEach((key) => {
    const legacy = localStorage.getItem(key);
    if (legacy === null) return;
    if (localStorage.getItem(prefix + key) === null)
      localStorage.setItem(prefix + key, legacy);
    // Delete the origin-global draft only after the owner-scoped copy is safe.
    if (localStorage.getItem(prefix + key) !== null)
      localStorage.removeItem(key);
  });
  localStorage.setItem(prefix + "legacy-imported", "1");
}

function App() {
  const [session, setSession] = useState({
    checking: true,
    user: null,
    enrollments: [],
  });
  const [catalog, setCatalog] = useState([]);
  const [config, setConfig] = useState({
    registration_enabled: false,
    invite_required: false,
  });
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    let active = true;
    Promise.allSettled([
      api("auth/me"),
      api("catalog"),
      api("auth/config"),
    ]).then(([account, list, settings]) => {
      if (!active) return;
      if (account.status === "fulfilled" && account.value.user)
        migrateLegacyLocal(account.value.user);
      if (list.status === "fulfilled") setCatalog(list.value);
      if (settings.status === "fulfilled") setConfig(settings.value);
      if (account.status === "rejected")
        setAuthError(account.reason?.message || "Connection failed");
      setSession({
        checking: false,
        user: account.status === "fulfilled" ? account.value.user : null,
        enrollments:
          account.status === "fulfilled" ? account.value.enrollments : [],
      });
    });
    const expired = () =>
      setSession({ checking: false, user: null, enrollments: [] });
    window.addEventListener("workspace:session-expired", expired);
    return () => {
      active = false;
      window.removeEventListener("workspace:session-expired", expired);
    };
  }, []);
  async function signIn(mode, form) {
    const result = await api(
      "auth/" + (mode === "register" ? "register" : "login"),
      { method: "POST", body: JSON.stringify(form) },
    );
    migrateLegacyLocal(result.user);
    setAuthError("");
    setSession({
      checking: false,
      user: result.user,
      enrollments: result.enrollments,
    });
  }
  async function signOut() {
    await api("auth/logout", { method: "POST" });
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
    setSession({ checking: false, user: null, enrollments: [] });
  }
  if (session.checking)
    return (
      <div className="landing-root auth-bootstrap">
        <div className="skeleton-line medium" />
        <div className="skeleton-hero">
          <div className="skeleton-line wide" />
          <div className="skeleton-line short" />
        </div>
      </div>
    );
  if (!session.user)
    return (
      <>
        <Landing catalog={catalog} config={config} onAuth={signIn} />
        {authError && (
          <div className="guest-api-error" role="alert">
            {authError}
            <button onClick={() => window.location.reload()}>
              Повторить загрузку
            </button>
          </div>
        )}
      </>
    );
  return (
    <Workspace
      key={session.user.id}
      user={session.user}
      initialEnrollments={session.enrollments}
      onLogout={signOut}
    />
  );
}

function Workspace({ user, initialEnrollments, onLogout }) {
  const accountPrefix = "account:" + user.id + ":";
  const stored = (key, fallback) => readLocal(accountPrefix + key, fallback);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [courses, setCourses] = useState([]);
  const [records, setRecords] = useState({});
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
    Promise.all([api("content"), api("state"), api("providers")])
      .then(([c, rows, p]) => {
        setCourses(c);
        setRecords(
          Object.fromEntries(rows.map((r) => [r.kind + ":" + r.id, r.value])),
        );
        setProviders(p);
        setReady(true);
      })
      .catch((e) => setError(e.message));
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

  const enrolledCourses = courses.filter((c) => enrollments.includes(c.id));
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
  const integrated = Boolean(course?.practice?.some((unit) => unit.route_after));
  const lessonUnits = isPractice && !lesson?.route_after
    ? (course?.practice || []).filter((unit) => !unit.route_after)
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
  const rhythm = streakSummary(days, new Date(now));
  const focusToday = focusSummary(records, new Date(now));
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

  async function save(kind, id, value) {
    const key = kind + ":" + id;
    const previous = writes.current.get(key) || Promise.resolve();
    const operation = previous.then(async () => {
      try {
        await api("state/" + kind + "/" + encodeURIComponent(id), {
          method: "PUT",
          body: JSON.stringify({ value }),
        });
        setRecords((old) => ({ ...old, [key]: value }));
        if (kind === "note" || kind === "answer" || kind === "skill_note") {
          if (stored("draft:" + key, null) === value)
            localStorage.removeItem(accountPrefix + "draft:" + key);
        }
        return true;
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
    if (!(await save("task", id, checked)))
      setRecords((old) => ({ ...old, [key]: previous }));
    setPendingTasks((old) => ({ ...old, [id]: false }));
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
      const result = await api("enrollments/" + encodeURIComponent(c.id), {
        method: "POST",
      });
      setEnrollments(result.enrollments);
      setCourseId(c.id);
      setLessonId(c.lessons[0].id);
      setPage("home");
      setModal("");
      setChatOpen(false);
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
      const result = await api("chat", {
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
      setRecords((old) => ({ ...old, ["chat:" + key]: result.messages }));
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

  return (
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
            <button
              className="top-timer"
              onClick={() => setPage("focus")}
              title={t("Открыть таймер", "Open focus timer")}
            >
              <Clock size={14} />{" "}
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:
              {String(seconds % 60).padStart(2, "0")}
            </button>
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
                    ([id]) => id !== "practice" || course?.practice?.length,
                  )
                  .map(([id, ru, en]) => {
                    const Icon = navIcons[id];
                    return (
                      <button
                        key={id}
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
                        {enrolledCourses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    }
                    <div className="bar">
                      <i style={{ width: stats.percent + "%" }} />
                    </div>
                    <small className="muted">{stats.percent}%</small>
                    <details className="lessons collapsible" open>
                      <summary className="side-label sub-label">
                        {integrated ? t("МАРШРУТ", "STUDY ROUTE") : t("УРОКИ / ДНИ", "LESSONS / DAYS")}
                      </summary>
                      {route.map((l) => (
                        <button
                          key={l.id}
                          className={
                            "lesson-link " +
                            (page === "lesson" && l.id === lesson?.id
                              ? "selected"
                              : "")
                          }
                          onClick={() => openLesson(course, l)}
                        >
                          <span className="mono">
                            {l.route_after ? <Target size={14} /> : String(course.lessons.indexOf(l) + 1).padStart(2, "0")}
                          </span>
                          <span>{l.title}{l.route_after && l.tasks.every((task) => task.optional) ? " · " + t("факультатив", "optional") : ""}</span>
                          {lessonComplete(l, records) ? <Check size={14} /> : practiceCovered(l, records) ? <span title={t("Аналог уже решён", "Equivalent solved")}>≈</span> : routeSkipped(l, records) ? <span title={t("Пропущено", "Skipped")}>—</span> : null}
                        </button>
                      ))}
                    </details>
                    {!integrated && Boolean(course.practice?.length) && (
                      <details className="side-group collapsible" open>
                        <summary className="side-label sub-label">
                          {t("ПРАКТИКУМ", "PRACTICE")}
                        </summary>
                        {course.practice.map((unit) => (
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
                )}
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
                      <span className="eyebrow">
                        {course.title} / {lesson.module}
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
                            onSave={(value) => save("answer", task.id, value)}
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
                        onSave={(value) => save("note", lesson.id, value)}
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
                        <div className="practice-stats">
                          <span>
                            {course.practice.length} {t("разделов", "sections")}
                          </span>
                          <span>
                            {
                              course.practice.filter((unit) =>
                                lessonComplete(unit, records),
                              ).length
                            }{" "}
                            {t("завершено", "completed")}
                          </span>
                        </div>
                        <div className="practice-grid">
                          {course.practice.map((unit, index) => (
                            <section
                              className="card practice-card"
                              key={unit.id}
                            >
                              <div className="section-head">
                                <span className="eyebrow">
                                  {String(index + 1).padStart(2, "0")} /{" "}
                                  {unit.group || unit.module}
                                </span>
                                {lessonComplete(unit, records) && (
                                  <Check size={16} />
                                )}
                              </div>
                              <h2>{unit.title}</h2>
                              {unit.route_after && (
                                <p className="muted">
                                  {t("После:", "After:")}{" "}
                                  {course.lessons.find((l) => l.id === unit.route_after)?.title}
                                  {practiceCovered(unit, records) && " · " + t("Аналог уже решён", "Equivalent solved")}
                                  {routeSkipped(unit, records) && " · " + t("Пропущено", "Skipped")}
                                </p>
                              )}
                              <p>
                                {unit.tasks.length} {t("заданий", "tasks")} ·{" "}
                                {unit.minutes} min
                              </p>
                              <button
                                className="inline-link"
                                onClick={() => openLesson(course, unit)}
                              >
                                {t("Открыть практику", "Open exercise")}{" "}
                                <ArrowRight size={16} />
                              </button>
                            </section>
                          ))}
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
                  <>
                    <div className="page-kicker">
                      <span className="signal" /> FOCUS / SESSION{" "}
                      <span className="kicker-right">
                        {t(
                          "НЕ ОТВЛЕКАЙСЯ / ДЕЛАЙ",
                          "STAY PRESENT / KEEP GOING",
                        )}
                      </span>
                    </div>
                    <section className="focus-room">
                      <div className="eyebrow">
                        &gt;{" "}
                        {t(
                          "ПРОСТРАНСТВО ДЛЯ СОСРЕДОТОЧЕННОЙ РАБОТЫ",
                          "A SPACE FOR DEEP WORK",
                        )}
                      </div>
                      <h1>
                        {t("Меньше шума.", "Less noise.")}
                        <br />
                        <span>{t("Больше сути.", "More depth.")}</span>
                      </h1>
                      <div className="focus-time" aria-label="Timer">
                        {String(Math.floor(seconds / 60)).padStart(2, "0")}
                        <span>:</span>
                        {String(seconds % 60).padStart(2, "0")}
                      </div>
                      <div className="focus-tools">
                        <button
                          className="primary"
                          disabled={
                            savingTimer ||
                            !ready ||
                            seconds === 0 ||
                            Boolean(timer.finishedAt)
                          }
                          aria-label={timer.end ? "Pause" : "Start"}
                          onClick={toggleTimer}
                        >
                          {timer.end ? <Pause size={18} /> : <Play size={18} />}{" "}
                          {timer.end
                            ? t("Пауза", "Pause")
                            : t("Начать", "Start")}
                        </button>
                        <button
                          className="secondary"
                          disabled={savingTimer || !ready || !timer.id}
                          aria-label="Save session and reset"
                          onClick={() =>
                            finishTimer(timer, timer.length - remaining(timer))
                          }
                        >
                          <RotateCcw size={17} />
                          {t("Завершить и сохранить", "Finish & save")}
                        </button>
                        <button
                          className="secondary"
                          disabled={savingTimer || !timer.id}
                          onClick={() => setModal("discard-timer")}
                        >
                          {t("Отменить сессию", "Discard session")}
                        </button>
                        <select
                          aria-label="Focus or break duration"
                          disabled={Boolean(timer.id)}
                          value={timer.length}
                          onChange={(e) =>
                            setTimer({
                              length: +e.target.value,
                              left: +e.target.value,
                              end: null,
                              id: null,
                              started: null,
                            })
                          }
                        >
                          <option value={1500}>25 min</option>
                          <option value={3000}>50 min</option>
                          <option value={5400}>90 min</option>
                          <option value={300}>5 min · break</option>
                        </select>
                      </div>
                      <div className="focus-sound">
                        <button
                          className="text-button"
                          disabled={!sound}
                          onClick={() => timerSound(audio, true)}
                        >
                          {t("Проверить звук", "Test sound")}
                        </button>
                        <label>
                          <input
                            type="checkbox"
                            checked={sound}
                            onChange={(event) => setSound(event.target.checked)}
                          />{" "}
                          {t("Звуки таймера", "Timer sounds")}
                        </label>
                      </div>
                      <div className="focus-sound focus-noise">
                        <label>
                          {t("Фоновый шум", "Background noise")}{" "}
                          <select
                            value={noise}
                            onChange={(event) => setNoise(event.target.value)}
                          >
                            <option value="off">{t("Выключен", "Off")}</option>
                            <option value="white">{t("Белый", "White")}</option>
                            <option value="pink">{t("Розовый", "Pink")}</option>
                            <option value="brown">
                              {t("Коричневый", "Brown")}
                            </option>
                            <option value="grey">
                              {t("Серый (прибл.)", "Grey (approx.)")}
                            </option>
                          </select>
                        </label>
                        <label>
                          {t("Громкость шума", "Noise volume")}{" "}
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={noiseVolume}
                            disabled={noise === "off"}
                            onChange={(event) =>
                              setNoiseVolume(Number(event.target.value))
                            }
                          />
                        </label>
                        <span className="muted">
                          {t(
                            "Только во время таймера. После перезагрузки может понадобиться клик.",
                            "Only while the timer runs. A click may be needed after reload.",
                          )}
                        </span>
                      </div>
                      <div className="focus-foot">
                        <span>
                          <i className="tiny-led" />{" "}
                          {timer.end
                            ? t("СЕССИЯ ИДЁТ", "SESSION RUNNING")
                            : timer.id
                              ? t("НА ПАУЗЕ", "PAUSED")
                              : t("ГОТОВ К РАБОТЕ", "READY")}
                        </span>
                        <span>
                          {t(
                            "Время сохраняется после завершения сессии",
                            "Time is saved when the session ends",
                          )}
                        </span>
                      </div>
                    </section>
                    <div className="two-col focus-cards">
                      <section className="card">
                        <div className="eyebrow">
                          TODAY / {t("В ФОКУСЕ", "FOCUS")}
                        </div>
                        <h2>{fmt(today)}</h2>
                        <p>
                          {t(
                            "Сохранённое время сегодня",
                            "Saved focus time today",
                          )}
                        </p>
                        <p>
                          <strong data-testid="today-pomodoros">
                            {focusToday.completed}
                          </strong>{" "}
                          {t("Pomodoro завершено", "Pomodoros completed")} ·{" "}
                          {focusToday.sessions}{" "}
                          {t("сохранённых сессий", "saved sessions")}
                        </p>
                      </section>
                      <section className="card">
                        <div className="eyebrow">
                          WEEK / {t("В ФОКУСЕ", "FOCUS")}
                        </div>
                        <h2>{fmt(weekSeconds)}</h2>
                        <p>
                          {t(
                            "Время завершённых сессий за неделю",
                            "Completed focus time this week",
                          )}
                        </p>
                      </section>
                    </div>
                  </>
                )}
                {page === "artifacts" && course && (
                  <>
                    <PageTitle
                      eyebrow="NOTES"
                      title={t("Материалы", "Materials")}
                    />
                    <section className="card note-card">
                      <h2>{t("Конспект курса", "Course notes")}</h2>
                      <Editor
                        key={course.id}
                        draftKey={"note:" + course.id}
                        label={t("Общие заметки", "General notes")}
                        initial={records["note:" + course.id] || ""}
                        onSave={(value) => save("note", course.id, value)}
                        t={t}
                        namespace={accountPrefix}
                      />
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
                          {records["note:" + l.id] ? (
                            <div className="prose">
                              <Md>{records["note:" + l.id]}</Md>
                            </div>
                          ) : (
                            <small className="muted">
                              {t("Нет заметок", "No notes yet")}
                            </small>
                          )}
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
                              onSave={(value) =>
                                save("skill_note", c.id + ":" + skill, value)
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
                                {t("Рубрика комплексного кейса", "Case rubric")}
                              </h3>
                              <span className="eyebrow">
                                {c.rubric.reduce(
                                  (sum, item) =>
                                    sum +
                                    (records[
                                      "rubric:" + c.id + ":" + item.id
                                    ] || 0),
                                  0,
                                )}
                                /
                                {c.rubric.reduce(
                                  (sum, item) => sum + item.max,
                                  0,
                                )}
                              </span>
                            </div>
                            <p className="muted">
                              {t(
                                "0 — не выполнено, 1 — частично, 2 — самостоятельно и корректно. Оцени только после своей попытки.",
                                "0 = missing, 1 = partial, 2 = independent and correct. Rate after your own attempt.",
                              )}
                            </p>
                            {c.rubric.map((item) => (
                              <div className="skill-row" key={item.id}>
                                <span>{item.title}</span>
                                <div className="skill-options">
                                  {[0, 1, 2].map((n) => (
                                    <button
                                      key={n}
                                      aria-label={item.title + " " + n}
                                      className={
                                        records[
                                          "rubric:" + c.id + ":" + item.id
                                        ] === n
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
                                  {records["rubric:" + c.id + ":" + item.id] ===
                                  undefined
                                    ? t("Не оценено", "Unrated")
                                    : t("Оценено", "Rated")}
                                </small>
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
          {chatOpen && course && (
            <aside className="chat" id="mentor-panel" ref={chatPanel}>
              <PanelResize
                side="chat"
                value={chatWidth}
                onChange={setChatWidth}
                t={t}
              />
              <div className="chat-head">
                <div className="chat-tabs">
                  <button
                    type="button"
                    className="text-button"
                    aria-pressed={!historyOpen}
                    onClick={() => {
                      setHistoryOpen(false);
                      setHistoryKey("");
                    }}
                  >
                    {t("Чат", "Chat")}
                  </button>
                  <button
                    type="button"
                    className="text-button"
                    aria-pressed={historyOpen}
                    onClick={() => {
                      setHistoryOpen(true);
                      setHistoryKey("");
                    }}
                  >
                    {t("История", "History")}
                  </button>
                </div>
                <button
                  className="icon"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close chat"
                >
                  <PanelRightClose size={19} />
                </button>
              </div>
              <div className="context">
                <span className="dot" />{" "}
                {activeDocument?.title || activeLesson?.title || course.title}
                {activeTask && " / " + activeTask.type}
              </div>
              {historyOpen ? (
                <div className="chat-history messages">
                  {archived ? (
                    <>
                      <div className="section-head">
                        <button
                          className="text-button"
                          onClick={() => setHistoryKey("")}
                        >
                          {t("К истории", "Back to history")}
                        </button>
                        {archived.mode === "tutor" && archived.location && (
                          <button
                            className="secondary"
                            onClick={() => resumeHistory(archived)}
                          >
                            {t("Продолжить", "Continue")}
                          </button>
                        )}
                      </div>
                      <h3>{archived.title}</h3>
                      {archived.value.map((m, i) => (
                        <article
                          className={"message " + m.role}
                          key={m.id || i}
                        >
                          <span className="eyebrow">
                            {m.role === "user" ? t("ТЫ", "YOU") : "AI"}
                          </span>
                          <CourseContext.Provider
                            value={archived.location?.course || course}
                          >
                            <Md>{m.content}</Md>
                          </CourseContext.Provider>
                        </article>
                      ))}
                    </>
                  ) : (
                    <>
                      {histories.length ? (
                        histories.map((item) => (
                          <button
                            key={item.key}
                            className="history-item"
                            onClick={() => setHistoryKey(item.key)}
                          >
                            <strong>{item.label}</strong>
                            <small>
                              {item.location?.course.title || ""} · {item.title}
                              {item.mode !== "tutor"
                                ? " · " + t("Архив", "Archive")
                                : ""}
                            </small>
                          </button>
                        ))
                      ) : (
                        <p className="muted">
                          {t("История пока пуста.", "No chat history yet.")}
                        </p>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <>
                  <div className="chat-sessions">
                    <select
                      aria-label={t("Сессия чата", "Chat session")}
                      value={sessionId}
                      onChange={(e) => selectChatSession(e.target.value)}
                    >
                      {sessionIds.map((id) => (
                        <option key={id} value={id}>
                          {sessionLabel(id)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="secondary new-chat"
                      title={t(
                        "Начать без предыдущей переписки",
                        "Start without previous messages",
                      )}
                      onClick={newChatSession}
                    >
                      {t("+ Новый чат", "+ New chat")}
                    </button>
                  </div>
                  <div className="messages">
                    {messages.length === 0 && (
                      <div className="chat-empty">
                        {t(
                          "Спроси о текущей теме. Новый чат не использует старую переписку, но видит учебные материалы, сохранённые ответы и заметки.",
                          "Ask about this topic. A new chat ignores previous messages but still sees learning materials, saved answers and notes.",
                        )}
                      </div>
                    )}
                    {messages.map((m, i) => (
                      <article className={"message " + m.role} key={m.id || i}>
                        <span className="eyebrow">
                          {m.role === "user" ? t("ТЫ", "YOU") : "AI"}{" "}
                          {m.provider || ""}
                        </span>
                        <Md>{m.content}</Md>
                      </article>
                    ))}
                    {busy && (
                      <p className="muted" role="status">
                        {busyKey === chatKey
                          ? t("Формируется ответ…", "Generating response…")
                          : t(
                              "Ответ формируется в другом чате…",
                              "Another chat is generating a response…",
                            )}
                      </p>
                    )}
                  </div>
                  <form className="composer" onSubmit={send}>
                    <textarea
                      aria-label="Message"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={t("Задай вопрос…", "Ask a question…")}
                      rows={3}
                    />
                    <button
                      className="primary"
                      disabled={busy || !draft.trim()}
                    >
                      {t("Отправить", "Send")} <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              )}
            </aside>
          )}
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
  );
}

function StreakCard({ rhythm, focusToday, stats, t, language, onFocus }) {
  const formatter = new Intl.DateTimeFormat(language, { weekday: "short" });
  const milestone =
    [3, 7, 14, 30, 60, 100, 365].find((value) => value > rhythm.current) ||
    (Math.floor(rhythm.current / 100) + 1) * 100;
  return (
    <section
      className="card streak-card"
      aria-label={t("Учебная серия", "Study streak")}
    >
      <div className="streak-heading">
        <div className="streak-flame">
          <Flame size={32} aria-hidden="true" />
        </div>
        <div>
          <span className="eyebrow">{t("ДНИ ПОДРЯД", "CONSECUTIVE DAYS")}</span>
          <h2 data-testid="current-streak">
            {rhythm.current} <small>{t("дн.", "days")}</small>
          </h2>
        </div>
        <span className={"streak-status " + (rhythm.todayDone ? "done" : "")}>
          {rhythm.todayDone
            ? t("✓ Сегодня выполнено", "✓ Today complete")
            : t("Сегодня ещё впереди", "Today is still ahead")}
        </span>
      </div>
      <div className="streak-week">
        {rhythm.week.map((day) => (
          <div
            key={day.key}
            className={
              "streak-day" +
              (day.done ? " done" : "") +
              (day.today ? " current" : "")
            }
            aria-label={
              day.key +
              " — " +
              (day.done
                ? t("выполнено", "complete")
                : day.future
                  ? t("впереди", "upcoming")
                  : t("нет сессии", "no session"))
            }
          >
            <span>{formatter.format(day.day)}</span>
            <i>{day.done ? <Check size={17} /> : day.day.getDate()}</i>
          </div>
        ))}
      </div>
      <div className="streak-numbers">
        <div>
          <span>{t("Лучшая серия", "Best streak")}</span>
          <strong>
            {rhythm.best} {t("дн.", "days")}
          </strong>
        </div>
        <div>
          <span>{t("Всего активных дней", "Total active days")}</span>
          <strong>{rhythm.activeDays}</strong>
        </div>
        <div>
          <span>{t("Pomodoro сегодня", "Pomodoros today")}</span>
          <strong>{focusToday.completed}</strong>
        </div>
        <div>
          <span>{t("Задачи курса", "Course tasks")}</span>
          <strong>
            {stats.done}/{stats.total}
          </strong>
        </div>
      </div>
      <div className="section-head">
        <span className="muted">
          {t("Следующая отметка", "Next milestone")}: {milestone}{" "}
          {t("дн.", "days")}
        </span>
        <span className="eyebrow">
          {rhythm.current}/{milestone}
        </span>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-label={t("До следующей отметки", "Next milestone progress")}
        aria-valuenow={rhythm.current}
        aria-valuemax={milestone}
        aria-valuemin={0}
      >
        <i style={{ width: (rhythm.current / milestone) * 100 + "%" }} />
      </div>
      <p>
        {t(
          "Серия растёт после сохранённой фокус-сессии. Перерывы не учитываются; незавершённый сегодняшний день не обнуляет вчерашнюю серию.",
          "A saved focus session extends your streak. Breaks do not count; an unfinished today does not erase yesterday's streak.",
        )}
      </p>
      {!rhythm.todayDone && (
        <button className="secondary" onClick={onFocus}>
          <Play size={15} />
          {t("Продолжить серию", "Keep the streak going")}
        </button>
      )}
    </section>
  );
}

function PageTitle({ eyebrow, title }) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
    </div>
  );
}
function Editor({ label, initial, onSave, t, draftKey, namespace = "" }) {
  const draftStorageKey = namespace + "draft:" + draftKey;
  const [value, setValue] = useState(() => readLocal(draftStorageKey, initial));
  const [saved, setSaved] = useState(initial);
  const [pending, setPending] = useState(false);
  const inFlight = useRef(false);
  const [preview, setPreview] = useState(false);
  const saveRef = useRef(onSave);
  saveRef.current = onSave;
  async function persist(snapshot) {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    try {
      if (await saveRef.current(snapshot)) setSaved(snapshot);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }
  useEffect(() => {
    if (value === saved || pending) return;
    localStorage.setItem(draftStorageKey, JSON.stringify(value));
    const id = setTimeout(() => {
      void persist(value);
    }, 1200);
    return () => clearTimeout(id);
  }, [value, saved, draftKey, pending]);
  useEffect(() => {
    function warn(e) {
      if (value !== saved) {
        e.preventDefault();
        e.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [value, saved]);
  return (
    <div className="editor">
      <label>{label}</label>
      {preview ? (
        <div className="prose preview">
          <Md>{value}</Md>
        </div>
      ) : (
        <textarea
          aria-label={label}
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            localStorage.setItem(draftStorageKey, JSON.stringify(next));
            setValue(next);
          }}
          rows={4}
          placeholder="Markdown / code / notes…"
        />
      )}
      <div className="editor-actions">
        <button className="text-button" onClick={() => setPreview(!preview)}>
          {preview ? t("Редактировать", "Edit") : t("Предпросмотр", "Preview")}
        </button>
        <span className="muted">
          {value === saved
            ? t("Сохранено", "Saved")
            : t("Есть изменения", "Unsaved changes")}
        </span>
        <button
          disabled={pending || value === saved}
          className="secondary"
          onClick={() => persist(value)}
        >
          {t("Сохранить", "Save")}
        </button>
      </div>
    </div>
  );
}
function Calendar({ month, setMonth, days, t, language, records = {} }) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(dateKey());
  const anchor = new Date(
    month.getFullYear(),
    month.getMonth(),
    month.getDate(),
  );
  const currentWeek = getWeekDays(anchor);
  const cells = expanded
    ? monthCells(month.getFullYear(), month.getMonth())
    : currentWeek;
  const labels =
    language === "ru"
      ? ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"]
      : ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const formatter = new Intl.DateTimeFormat(language, {
    day: "numeric",
    month: "long",
  });
  const from = currentWeek[0],
    to = currentWeek[6];
  const label = expanded
    ? new Intl.DateTimeFormat(language, {
        month: "long",
        year: "numeric",
      }).format(anchor)
    : formatter.format(from) + " — " + formatter.format(to);
  const selectedSessions = Object.entries(records)
    .filter(
      ([key, value]) => key.startsWith("session:") && value?.date === selected,
    )
    .map(([, value]) => value);
  const dayTime = days[selected] || 0;
  function move(delta) {
    const d = advanceCalendar(anchor, expanded, delta);
    setMonth(d);
    setSelected(dateKey(d));
  }
  function choose(d) {
    setSelected(dateKey(d));
  }
  return (
    <section className="card calendar">
      <div className="calendar-toolbar">
        <div>
          <span className="eyebrow">WEEKLY / {t("КАЛЕНДАРЬ", "CALENDAR")}</span>
          <h2>{label}</h2>
        </div>
        <div className="calendar-controls">
          <div className="segmented">
            <button
              className={!expanded ? "active" : ""}
              onClick={() => setExpanded(false)}
            >
              {t("Неделя", "Week")}
            </button>
            <button
              className={expanded ? "active" : ""}
              onClick={() => setExpanded(true)}
            >
              {t("Месяц", "Month")}
            </button>
          </div>
          <button
            className="calendar-today"
            onClick={() => {
              const today = new Date();
              setMonth(today);
              setSelected(dateKey(today));
            }}
          >
            {t("Сегодня", "Today")}
          </button>
          <button
            className="icon"
            aria-label={t("Предыдущая неделя или месяц", "Previous period")}
            onClick={() => move(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="icon"
            aria-label={t("Следующая неделя или месяц", "Next period")}
            onClick={() => move(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className={"calendar-grid " + (expanded ? "monthly" : "weekly")}>
        {labels.map((l) => (
          <span className="weekday" key={l}>
            {l}
          </span>
        ))}
        {cells.map((d, i) =>
          d ? (
            <button
              key={dateKey(d)}
              title={Math.floor((days[dateKey(d)] || 0) / 60) + " min"}
              className={
                "day " +
                (days[dateKey(d)] ? "active-day " : "") +
                (dateKey(d) === selected ? "day-selected " : "") +
                (dateKey(d) === dateKey() ? "today " : "")
              }
              onClick={() => choose(d)}
            >
              <span className="day-number">
                {String(d.getDate()).padStart(2, "0")}
              </span>
              <span className="day-minutes">
                {days[dateKey(d)]
                  ? Math.floor(days[dateKey(d)] / 60) + "m"
                  : "—"}
              </span>
              <span className="day-track">
                <i
                  style={{
                    width:
                      Math.min(
                        100,
                        Math.round(((days[dateKey(d)] || 0) / 5400) * 100),
                      ) + "%",
                  }}
                />
              </span>
            </button>
          ) : (
            <span className="empty-day" key={"empty" + i} />
          ),
        )}
      </div>
      <div className="calendar-detail">
        <div>
          <span className="eyebrow">{t("ВЫБРАННЫЙ ДЕНЬ", "SELECTED DAY")}</span>
          <strong>
            {new Intl.DateTimeFormat(language, {
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date(selected + "T12:00:00"))}
          </strong>
        </div>
        <div className="day-summary">
          <strong>
            {Math.floor(dayTime / 60)} <small>min</small>
          </strong>
          <span>
            {selectedSessions.length} {t("сессий", "sessions")}
          </span>
        </div>
      </div>
      {selectedSessions.length > 0 && (
        <div className="session-list">
          {selectedSessions.map((session, i) => (
            <div key={i}>
              <Clock size={14} />
              <span>
                {t("Фокус-сессия", "Focus session")} {i + 1}
              </span>
              <strong>{Math.floor(session.seconds / 60)} min</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
