import { useEffect, useRef, useState } from "react";
import { api, migrateLegacyLocal } from "./app/runtime.js";
import {
  beginSignout, clearTicket, finishSignout, isUnavailable, localTicket,
  offlineSession, pendingSignout, rememberSession, cachedWorkspace, OFFLINE_KEY, SIGNOUT_KEY,
} from "./features/sync/offline.js";
import { Landing } from "./auth.jsx";
import { Workspace } from "./Workspace.jsx";

export default function App() {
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
  const activeUser = useRef(null);
  useEffect(() => {
    let active = true;
    const lock = () => {
      activeUser.current = null;
      clearTicket();
      if (active) setSession({ checking: false, user: null, enrollments: [] });
    };
    const storageChanged = event => {
      if (event.key === SIGNOUT_KEY && event.newValue) lock();
      if (event.key === OFFLINE_KEY && event.oldValue) {
        const previous = JSON.parse(event.oldValue);
        const next = event.newValue ? JSON.parse(event.newValue) : null;
        if ((!next || next.user?.id !== previous.user?.id || next.user?.username !== previous.user?.username) && activeUser.current?.id === previous.user?.id) {
          activeUser.current = null;
          setSession({ checking:false,user:null,enrollments:[] });
        }
      }
    };
    window.addEventListener("workspace:session-expired", lock);
    window.addEventListener("storage", storageChanged);
    const bootstrap = async () => {
      try {
        if (pendingSignout()) await finishSignout(api);
        const result = await api("auth/me");
        if (!active) return;
        if (result.user) migrateLegacyLocal(result.user);
        if (pendingSignout()) return;
        activeUser.current = result.user;
        const ticket = rememberSession(result);
        setAuthError("");
        setSession({ checking:false, user:result.user, enrollments:result.enrollments, offlineUntil:ticket?.until || null, offline:false });
      } catch (error) {
        if (!active) return;
        const cached = !pendingSignout() && isUnavailable(error) ? offlineSession(localTicket()) : null;
        if (cached) {
          const workspace = await cachedWorkspace(cached.user).catch(() => null);
          if (!active) return;
          const current = offlineSession(localTicket());
          if (workspace && current?.user.id === cached.user.id && current.user.username === cached.user.username && !pendingSignout()) {
            activeUser.current = cached.user;
            setSession({ checking:false, ...cached, enrollments:workspace.enrollments });
            return;
          }
        }
        if (!active) return;
        setAuthError(error.message || "Connection failed");
        setSession({ checking:false,user:null,enrollments:[] });
      }
    };
    void bootstrap();
    Promise.allSettled([api("catalog"), api("auth/config")]).then(([list, settings]) => {
      if (!active) return;
      if (list.status === "fulfilled") setCatalog(list.value);
      if (settings.status === "fulfilled") setConfig(settings.value);
    });
    const retryLogout = () => { if (pendingSignout()) void finishSignout(api).catch(() => {}); };
    window.addEventListener("online", retryLogout);
    return () => {
      active = false;
      window.removeEventListener("workspace:session-expired", lock);
      window.removeEventListener("storage", storageChanged);
      window.removeEventListener("online", retryLogout);
    };
  }, []);
  // Expired offline access cannot be extended by a local reload.
  useEffect(() => {
    if (!session.user || !session.offlineUntil) return;
    const check = () => {
      if (Date.now() >= session.offlineUntil) {
        activeUser.current = null;
        clearTicket();
        setSession({ checking:false,user:null,enrollments:[] });
      }
    };
    const interval = setInterval(check, 1000);
    return () => clearInterval(interval);
  }, [session.user, session.offlineUntil]);
  async function signIn(mode, form) {
    if (pendingSignout()) await finishSignout(api);
    const result = await api("auth/" + (mode === "register" ? "register" : "login"), {
      method:"POST", body:JSON.stringify(form),
    });
    migrateLegacyLocal(result.user);
    activeUser.current = result.user;
    const ticket = rememberSession(result);
    setAuthError("");
    setSession({ checking:false,user:result.user,enrollments:result.enrollments,offlineUntil:ticket?.until || null,offline:false });
  }
  async function signOut() {
    // Lock immediately even offline. The cookie is revoked when connectivity returns.
    beginSignout(session.user);
    activeUser.current = null;
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setSession({ checking:false,user:null,enrollments:[] });
    try { await finishSignout(api); } catch { /* Logout intent is durable and retried on reconnect. */ }
  }
  function revalidated(result) {
    if (!activeUser.current || activeUser.current.id !== session.user?.id || activeUser.current.username !== session.user?.username || pendingSignout()) return false;
    if (!result.user || result.user.id !== session.user?.id || result.user.username !== session.user?.username) {
      activeUser.current = null;
      clearTicket();
      setSession({ checking:false,user:null,enrollments:[] });
      return false;
    }
    if (pendingSignout()) return false;
    const ticket = rememberSession(result);
    setSession(current => current.user?.id === result.user.id ? { ...current, offline:false,offlineUntil:ticket?.until || null } : current);
    return true;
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
      offline={session.offline}
      offlineUntil={session.offlineUntil}
      onRevalidated={revalidated}
      onLogout={signOut}
    />
  );
}
