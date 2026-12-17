import { ArrowRight, PanelRightClose } from "lucide-react";
import { Md } from "../../components/Markdown.jsx";
import { PanelResize } from "../../components/WorkspacePrimitives.jsx";
import { useWorkspaceContext } from "./WorkspaceContext.js";

export function WorkspaceChatPanel() {
  const { chatOpen, setChatOpen, chatPanel,
    chatWidth,
    setChatWidth,
    historyOpen,
    setHistoryOpen,
    setHistoryKey,
    t,
    activeDocument,
    activeLesson,
    course,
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
    busy,
    busyKey,
    chatKey,
    draft,
    setDraft,
    send } = useWorkspaceContext();
  return (
    <>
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
                      onKeyDown={(e) => {
                        if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
                        e.preventDefault();
                        if (!busy && draft.trim()) e.currentTarget.form?.requestSubmit();
                      }}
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
    </>
  );
}
