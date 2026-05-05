import { useState } from "react";
import { niches } from "@/data/healthtech";
import type { VideoModalData } from "./VideoModal";

export function Niches({ openModal }: { openModal: (d: NonNullable<VideoModalData>) => void }) {
  const [active, setActive] = useState(niches[0].key);
  const [fade, setFade] = useState(false);
  const data = niches.find(n => n.key === active)!;

  const switchTo = (key: string) => {
    if (key === active) return;
    setFade(true);
    setTimeout(() => { setActive(key); setFade(false); }, 200);
  };

  return (
    <section id="niches" className="section">
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: "var(--teal-primary)", fontWeight: 700, letterSpacing: 2, fontSize: "0.85rem" }}>
            التخصصات
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            خمسة <span className="gradient-text">مجالات</span> تشكّل مستقبل الصحة
          </h2>
          <p style={{ color: "var(--text-muted)", maxWidth: 640, margin: "0 auto", lineHeight: 1.9 }}>
            اختر التخصص الذي يناسب فكرتك واستكشف معماريته، تقنياته، وفرصه السوقية.
          </p>
        </div>

        <div className="reveal" style={{
          display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 40,
        }}>
          {niches.map(n => (
            <button
              key={n.key}
              data-niche={n.key}
              className={`niche-tab${n.key === active ? " active" : ""}`}
              onClick={() => switchTo(n.key)}
              style={{
                padding: "12px 20px", borderRadius: 12, fontFamily: "Cairo", fontWeight: 700,
                fontSize: "0.92rem",
                background: n.key === active ? "linear-gradient(135deg, var(--teal-primary), var(--teal-light))" : "var(--bg-card)",
                color: n.key === active ? "#001a18" : "var(--text-primary)",
                border: "1px solid " + (n.key === active ? "transparent" : "var(--border-soft)"),
                transition: "all 0.2s",
                boxShadow: n.key === active ? "0 8px 24px rgba(0,196,179,0.3)" : "none",
              }}
            >{n.title}</button>
          ))}
        </div>

        <div className="glass-card reveal" style={{
          padding: 36,
          opacity: fade ? 0 : 1,
          transform: fade ? "translateY(10px)" : "translateY(0)",
          transition: "opacity 0.2s, transform 0.2s",
        }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center",
          }} className="niche-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{
                  padding: "6px 12px", borderRadius: 8, fontSize: "0.75rem",
                  background: data.color + "20", color: data.color, fontWeight: 700, letterSpacing: 1,
                }}>{data.subtitle}</div>
              </div>
              <h3 style={{ fontSize: "2rem", margin: "0 0 14px" }}>{data.title}</h3>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 22 }}>{data.description}</p>

              <div style={{ display: "grid", gap: 10 }}>
                {data.features.map((f, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: 12, background: "var(--bg-elevated)", borderRadius: 10,
                    border: "1px solid var(--border-soft)",
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: data.color + "20", color: data.color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontWeight: 900, fontFamily: "Cairo",
                    }}>{f.icon}</div>
                    <span style={{ fontSize: "0.92rem" }}>{f.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openModal({ title: data.title, videoTitle: data.video.title, videoDesc: data.video.desc, tags: data.video.tags })}
                className="btn-primary"
                style={{ marginTop: 22 }}
              >شاهد الشرح ▶</button>
            </div>

            <div style={{
              background: "linear-gradient(135deg, " + data.color + "15, transparent)",
              border: "1px solid " + data.color + "40",
              borderRadius: 16, padding: 32, textAlign: "center",
            }}>
              <div style={{
                fontFamily: "Cairo", fontWeight: 900,
                fontSize: "clamp(3rem, 6vw, 5rem)",
                color: data.color,
                lineHeight: 1,
              }}>{data.stat}</div>
              <div style={{ color: "var(--text-muted)", marginTop: 12, fontSize: "0.95rem" }}>{data.statLabel}</div>

              <div style={{ marginTop: 28, display: "grid", gap: 8, textAlign: "right" }}>
                {["تحليل السوق", "الجدوى التقنية", "متطلبات الامتثال"].map((s, i) => (
                  <div key={i} style={{
                    padding: "10px 14px", background: "var(--bg-deep)",
                    borderRadius: 8, fontSize: "0.85rem", color: "var(--text-muted)",
                    border: "1px solid var(--border-soft)",
                  }}>
                    <span style={{ color: data.color, marginLeft: 8 }}>✓</span> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          #niches .niche-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}