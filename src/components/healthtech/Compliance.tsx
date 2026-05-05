import { compliance } from "@/data/healthtech";
import type { VideoModalData } from "./VideoModal";

export function Compliance({ openModal }: { openModal: (d: NonNullable<VideoModalData>) => void }) {
  return (
    <section id="compliance" className="section" style={{ background: "var(--bg-card)" }}>
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: "var(--accent)", fontWeight: 700, letterSpacing: 2, fontSize: "0.85rem" }}>
            الامتثال
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            القوانين <span className="gradient-text">التي يجب أن تعرفها</span>
          </h2>
          <p style={{ color: "var(--text-muted)", maxWidth: 700, margin: "0 auto", lineHeight: 1.9 }}>
            تجاهل الامتثال يعني توقف منتجك أو غرامات بالملايين. هذه أهم الأطر التنظيمية عالمياً.
          </p>
        </div>

        <div className="reveal-stagger" style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22,
        }}>
          {compliance.map(c => (
            <div key={c.id} className="reveal compliance-card glass-card" style={{
              padding: 26, position: "relative", transition: "transform 0.3s, border-color 0.3s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = c.color; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "var(--glass-border)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: c.color + "25", color: c.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 900, fontFamily: "Cairo", fontSize: "1.1rem",
                }}>{c.icon}</div>
                <span
                  className="tooltip-trigger"
                  data-tooltip={c.tooltipText}
                  style={{
                    background: "var(--accent-dim)", color: "var(--accent)",
                    padding: "6px 12px", borderRadius: 999, fontSize: "0.72rem", fontWeight: 700,
                    border: "1px solid " + c.color + "40",
                  }}
                >{c.badge} ⓘ</span>
              </div>

              <h3 style={{ fontSize: "1.4rem", margin: "0 0 4px", color: c.color }}>{c.title}</h3>
              <div style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 12 }}>{c.subtitle}</div>
              <p style={{ color: "var(--text-primary)", fontSize: "0.92rem", lineHeight: 1.85, marginBottom: 16 }}>
                {c.description}
              </p>

              <div style={{ display: "grid", gap: 8, marginBottom: 18 }}>
                {c.requirements.map((r, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    fontSize: "0.85rem", color: "var(--text-muted)",
                  }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: 4,
                      background: c.color + "30", color: c.color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.7rem", fontWeight: 900, flexShrink: 0,
                    }}>✓</span>
                    {r}
                  </div>
                ))}
              </div>

              <button
                onClick={() => openModal({ title: c.title, videoTitle: c.video.title, videoDesc: c.video.desc, tags: c.video.tags })}
                style={{
                  width: "100%", padding: 12, background: "var(--bg-elevated)",
                  color: c.color, border: "1px solid " + c.color + "40", borderRadius: 10,
                  fontFamily: "Cairo", fontWeight: 700, fontSize: "0.88rem",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = c.color + "20"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--bg-elevated)"; }}
              >شاهد الشرح ▶</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}