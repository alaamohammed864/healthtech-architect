import { useEffect, useRef, useState } from "react";
import { techStack, type Tech } from "@/data/healthtech";

export function TechStack() {
  const [selected, setSelected] = useState<Tech | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelected(null);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])",
      );
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [selected]);

  return (
    <section id="tech" className="section" style={{ background: "var(--bg-card)" }}>
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div
            style={{
              color: "var(--teal-primary)",
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: "0.85rem",
            }}
          >
            التقنيات
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            <span className="gradient-text">المكدس التقني</span> لمنصات الصحة
          </h2>
          <p
            style={{ color: "var(--text-muted)", maxWidth: 700, margin: "0 auto", lineHeight: 1.9 }}
          >
            أمثلة على أدوات ومعايير ممكنة؛ الاختيار يعتمد على الاستخدام المقصود والمتطلبات التقنية
            والتنظيمية.
          </p>
        </div>

        <div
          className="reveal-stagger"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
          }}
        >
          {techStack.map((t) => (
            <button
              key={t.name}
              className="reveal tech-card glass-card"
              type="button"
              aria-haspopup="dialog"
              aria-expanded={selected?.name === t.name}
              onClick={() => setSelected(t)}
              style={{
                padding: 20,
                textAlign: "right",
                color: "var(--text-primary)",
                transition: "transform 0.3s, border-color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = t.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "var(--glass-border)";
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  background: t.color + "20",
                  color: t.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Cairo",
                  fontWeight: 900,
                  fontSize: "0.95rem",
                  marginBottom: 14,
                }}
              >
                {t.symbol}
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  marginBottom: 4,
                  letterSpacing: 1,
                }}
              >
                {t.category}
              </div>
              <div
                style={{
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  marginBottom: 8,
                }}
              >
                {t.name}
              </div>
              <p
                style={{
                  fontSize: "0.82rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  marginBottom: 14,
                }}
              >
                {t.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`modal-overlay${selected ? " open" : ""}`}
        aria-hidden={!selected}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
      >
        {selected && (
          <div
            ref={dialogRef}
            className="modal-content glass-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tech-modal-title"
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
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: selected.color + "25",
                    color: selected.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Cairo",
                    fontWeight: 900,
                    fontSize: "1.1rem",
                  }}
                >
                  {selected.symbol}
                </div>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {selected.category}
                  </div>
                  <h3 id="tech-modal-title" style={{ margin: "4px 0 0", fontSize: "1.5rem" }}>
                    {selected.name}
                  </h3>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelected(null)}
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
                ✕
              </button>
            </div>
            <p style={{ color: "var(--text-primary)", lineHeight: 1.9, marginBottom: 18 }}>
              {selected.detail}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
