import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { clamp, readLocal } from "../app/runtime.js";
import { Md } from "./Markdown.jsx";

export function Modal({ title, children, onClose }) {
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

export function PanelResize({ side, value, onChange, t }) {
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

export function PageTitle({ eyebrow, title }) {
  return (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
    </div>
  );
}
export function Editor({ label, initial, onSave, t, draftKey, namespace = "" }) {
  const draftStorageKey = namespace + "draft:" + draftKey;
  const draftBaseKey = namespace + "draft-base:" + draftKey;
  const [value, setValue] = useState(() => readLocal(draftStorageKey, initial));
  const [saved, setSaved] = useState(() => readLocal(draftStorageKey, null) !== null ? readLocal(draftBaseKey, initial) : initial);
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
      if (await saveRef.current(snapshot, saved)) setSaved(snapshot);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }
  useEffect(() => {
    if (!pending && value === saved && initial !== saved) {
      setSaved(initial);
      setValue(initial);
    }
  }, [initial, pending, value, saved]);
  useEffect(() => {
    if (value === saved || pending) return;
    localStorage.setItem(draftStorageKey, JSON.stringify(value));
    localStorage.setItem(draftBaseKey, JSON.stringify(saved));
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
            localStorage.setItem(draftBaseKey, JSON.stringify(saved));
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
