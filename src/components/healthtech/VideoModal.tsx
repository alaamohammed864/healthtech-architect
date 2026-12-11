import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export type VideoModalData = {
  title: string;
  videoTitle: string;
  videoDesc: string;
  tags: string[];
} | null;

export function VideoModal({ data, onClose }: { data: VideoModalData; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!data) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);
      if (!first || !last) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [data]);

  return (
    <div
      className={`modal-overlay${data ? " open" : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-hidden={!data}
    >
      {data && (
        <div
          ref={dialogRef}
          className="modal-content glass-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabIndex={-1}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 18,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--teal-primary)",
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                محتوى تعليمي
              </div>
              <h3
                id="modal-title"
                style={{ margin: "6px 0 0", fontSize: "1.5rem", color: "var(--text-primary)" }}
              >
                {data.title}
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--glass-border)",
                color: "var(--text-primary)",
                width: 38,
                height: 38,
                borderRadius: 10,
                fontSize: "1.2rem",
              }}
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <div
            role="note"
            style={{
              minHeight: 120,
              borderRadius: 14,
              padding: 20,
              background: "var(--bg-elevated)",
              border: "1px solid var(--glass-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "var(--text-muted)",
            }}
          >
            لا يتوفر فيديو مرفق. يعرض هذا الحوار ملخصاً نصياً للمحتوى التعليمي.
          </div>

          <h4
            id="modal-video-title"
            style={{ marginTop: 22, fontSize: "1.15rem", color: "var(--text-primary)" }}
          >
            {data.videoTitle}
          </h4>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginTop: 8 }}>
            {data.videoDesc}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {data.tags.map((t, i) => (
              <span
                key={i}
                style={{
                  background: "var(--teal-dim)",
                  color: "var(--teal-primary)",
                  padding: "6px 12px",
                  borderRadius: 8,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  border: "1px solid var(--glass-border)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
