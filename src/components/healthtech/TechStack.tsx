import { useState } from "react";
import { techStack, type Tech } from "@/data/healthtech";

export function TechStack() {
  const [selected, setSelected] = useState<Tech | null>(null);

  return (
    <section id="tech" className="section" style={{ background: "var(--bg-card)" }}>
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: "var(--teal-primary)", fontWeight: 700, letterSpacing: 2, fontSize: "0.85rem" }}>
            التقنيات
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            <span className="gradient-text">المكدس التقني</span> لمنصات الصحة
          </h2>
          <p style={{ color: "var(--text-muted)", maxWidth: 700, margin: "0 auto", lineHeight: 1.9 }}>
            ثمانية تقنيات أساسية تشكّل العمود الفقري لأي منصة HealthTech ناجحة.
          </p>
        </div>

        <div className="reveal-stagger" style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18,
        }}>
          {techStack.map(t => (
            <button
              key={t.name}
              className="reveal tech-card glass-card"
              onClick={() => setSelected(t)}
              style={{
                padding: 20, textAlign: "right", color: "var(--text-primary)",
                transition: "transform 0.3s, border-color 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = t.color; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "var(--glass-border)"; }}
            >
              <div style={{
                width: 50, height: 50, borderRadius: 12,
                background: t.color + "20", color: t.color,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Cairo", fontWeight: 900, fontSize: "0.95rem",
                marginBottom: 14,
              }}>{t.symbol}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 4, letterSpacing: 1 }}>
                {t.category}
              </div>
              <div style={{ fontFamily: "Cairo", fontWeight: 700, fontSize: "1.1rem", marginBottom: 8 }}>{t.name}</div>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 14 }}>
                {t.description}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: "0.78rem" }}>
                <span style={{ color: "var(--text-muted)" }}>الإتقان</span>
                <span style={{ color: t.color, fontWeight: 700 }}>{t.level}%</span>
              </div>
              <div style={{ height: 6, background: "var(--bg-elevated)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${t.level}%`,
                  background: `linear-gradient(90deg, ${t.color}, ${t.color}AA)`,
                  borderRadius: 999,
                }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`modal-overlay${selected ? " open" : ""}`}
        onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
      >
        {selected && (
          <div className="modal-content glass-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 60, height: 60, borderRadius: 14,
                  background: selected.color + "25", color: selected.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Cairo", fontWeight: 900, fontSize: "1.1rem",
                }}>{selected.symbol}</div>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{selected.category}</div>
                  <h3 style={{ margin: "4px 0 0", fontSize: "1.5rem" }}>{selected.name}</h3>
                </div>
              </div>
              <button onClick={() => setSelected(null)} aria-label="إغلاق" style={{
                background: "var(--bg-elevated)", border: "1px solid var(--glass-border)", color: "var(--text-primary)",
                width: 38, height: 38, borderRadius: 10, fontSize: "1.2rem",
              }}>✕</button>
            </div>
            <p style={{ color: "var(--text-primary)", lineHeight: 1.9, marginBottom: 18 }}>{selected.detail}</p>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: "0.85rem" }}>
                <span style={{ color: "var(--text-muted)" }}>مستوى الإتقان المطلوب</span>
                <span style={{ color: selected.color, fontWeight: 700 }}>{selected.level}%</span>
              </div>
              <div style={{ height: 10, background: "var(--bg-elevated)", borderRadius: 999, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${selected.level}%`,
                  background: `linear-gradient(90deg, ${selected.color}, ${selected.color}AA)`,
                }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}