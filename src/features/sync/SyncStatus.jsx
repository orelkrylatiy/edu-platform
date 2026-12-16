export function SyncStatus({ status, t, retry, resolve }) {
  const { state, durable, pending, conflicts } = status;
  const label = !durable ? t("Только онлайн: локальное хранилище недоступно", "Online only: local storage unavailable")
    : conflicts.length ? t("Нужна проверка конфликтов", "Conflicts need review")
    : pending ? t("Локально сохранено · к отправке: ", "Saved locally · queued: ") + pending
    : state === "offline" ? t("Нет связи · локальный режим", "Offline · local mode")
    : state === "syncing" ? t("Синхронизация…", "Syncing…")
    : state === "auth" ? t("Войдите снова для синхронизации", "Sign in again to sync")
    : t("Синхронизировано", "Synced");
  return <section className="sync-status" aria-label={t("Синхронизация данных", "Data synchronization")}>
    <div className="sync-status-inner">
      <div className="sync-line"><span data-testid="sync-status" role="status" className={pending || conflicts.length || state === "offline" ? "sync-warning" : ""}>{label}</span>
        {status.lastSync && <small className="muted">{t("Последняя связь", "Last sync")}: {new Date(status.lastSync).toLocaleTimeString()}</small>}
        <button className="text-button" onClick={retry}>{t("Синхронизировать", "Sync now")}</button>
      </div>
      {conflicts.map(item => <details className="sync-conflict" key={item.key} open>
        <summary>{item.key} — {item.type === "rejected" ? t("Запись отклонена", "Write rejected") : t("Изменение на другом устройстве", "Changed on another device")}</summary>
        {item.type === "rejected" ? <p>{item.message}</p> : <div className="sync-versions"><div><strong>{t("На этом устройстве", "This device")}</strong><pre>{JSON.stringify(item.local, null, 2)}</pre></div><div><strong>{t("На сервере", "On server")}</strong><pre>{JSON.stringify(item.remote?.value ?? null, null, 2)}</pre></div></div>}
        <div className="sync-actions">{item.type === "conflict" && <button className="secondary" onClick={() => resolve(item.key, true)}>{t("Оставить мою версию", "Keep my version")}</button>}<button className="secondary" onClick={() => resolve(item.key, false)}>{t("Принять серверную версию", "Use server version")}</button></div>
      </details>)}
    </div>
  </section>;
}
