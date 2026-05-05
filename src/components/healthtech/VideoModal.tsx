import { useEffect } from "react";

export type VideoModalData = {
  title: string;
  videoTitle: string;
  videoDesc: string;
  tags: string[];
} | null;

export function VideoModal({ data, onClose }: { data: VideoModalData; onClose: () => void }) {
  useEffect(() => {
    if (!data) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [data, onClose]);

  return (
    <div
      className={`modal-overlay${data ? " open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-hidden={!data}
    >
      {data && (
        <div className="modal-content glass-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--teal-primary)", fontWeight: 700, letterSpacing: 1 }}>محتوى تعليمي</div>
              <h3 style={{ margin: "6px 0 0", fontSize: "1.5rem", color: "var(--text-primary)" }}>{data.title}</h3>
            </div>
            <button onClick={onClose} aria-label="إغلاق" style={{
              background: "var(--bg-elevated)", border: "1px solid var(--glass-border)", color: "var(--text-primary)",
              width: 38, height: 38, borderRadius: 10, fontSize: "1.2rem",
            }}>✕</button>
          </div>

          <div style={{
            aspectRatio: "16/9", borderRadius: 14, overflow: "hidden",
            background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-card))",
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", border: "1px solid var(--glass-border)",
          }}>
            <div style={{
              width: 78, height: 78, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--teal-primary), var(--teal-light))",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 40px rgba(0,196,179,0.5)",
            }}>
              <div style={{
                width: 0, height: 0, borderTop: "14px solid transparent",
                borderBottom: "14px solid transparent", borderRight: "22px solid #001a18",
                marginLeft: -4,
              }} />
            </div>
            <div style={{ position: "absolute", inset: 0, background:
              "radial-gradient(circle at 30% 30%, rgba(0,196,179,0.1), transparent 50%)" }} />
          </div>

          <h4 id="modal-video-title" style={{ marginTop: 22, fontSize: "1.15rem", color: "var(--text-primary)" }}>
            {data.videoTitle}
          </h4>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginTop: 8 }}>{data.videoDesc}</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {data.tags.map((t, i) => (
              <span key={i} style={{
                background: "var(--teal-dim)", color: "var(--teal-primary)",
                padding: "6px 12px", borderRadius: 8, fontSize: "0.78rem", fontWeight: 700,
                border: "1px solid var(--glass-border)",
              }}>{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}