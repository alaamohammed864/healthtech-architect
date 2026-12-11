import { phases } from "@/data/healthtech";

export function Roadmap() {
  return (
    <section id="roadmap" className="section" style={{ background: "var(--bg-card)" }}>
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <div
            style={{
              color: "var(--teal-primary)",
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: "0.85rem",
            }}
          >
            خارطة الطريق
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            من <span className="gradient-text">الفكرة</span> إلى الإطلاق في 12 شهراً
          </h2>
        </div>

        <div className="timeline" style={{ position: "relative", maxWidth: 980, margin: "0 auto" }}>
          <div
            style={{
              position: "absolute",
              right: "50%",
              top: 0,
              bottom: 0,
              width: 2,
              background:
                "linear-gradient(to bottom, var(--teal-primary), var(--health-accent), transparent)",
              transform: "translateX(50%)",
            }}
            className="timeline-line"
          />

          {phases.map((p, i) => (
            <div
              key={p.number}
              className="reveal"
              style={{
                display: "flex",
                justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                marginBottom: 50,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: "50%",
                  top: 30,
                  transform: "translate(50%, 0)",
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: p.color,
                  border: "4px solid var(--bg-card)",
                  boxShadow: `0 0 0 2px ${p.color}, 0 0 20px ${p.color}80`,
                  zIndex: 2,
                }}
              />
              <div
                className="glass-card timeline-card"
                style={{
                  width: "45%",
                  padding: 24,
                  transition: "transform 0.3s, border-color 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = p.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--glass-border)";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Cairo",
                      fontWeight: 900,
                      fontSize: "1.6rem",
                      color: p.color,
                    }}
                  >
                    {p.number}
                  </span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      padding: "4px 10px",
                      background: "var(--bg-elevated)",
                      borderRadius: 999,
                      border: "1px solid var(--border-soft)",
                    }}
                  >
                    {p.period}
                  </span>
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: "1.25rem" }}>{p.title}</h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    maxWidth: 700,
                    margin: "0 auto",
                    lineHeight: 1.9,
                  }}
                >
                  المدد والأمثلة إرشادية وليست ضماناً؛ تتغير باختلاف المنتج والسوق والفريق.
                  {p.description}
                </p>
                <p
                  style={{
                    color: "var(--text-primary)",
                    fontSize: "0.85rem",
                    lineHeight: 1.85,
                    marginBottom: 14,
                  }}
                >
                  {p.details}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((t, j) => (
                    <span
                      key={j}
                      style={{
                        background: p.color + "20",
                        color: p.color,
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: "0.72rem",
                        fontWeight: 700,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          #roadmap .timeline-line { right: 20px !important; transform: none !important; }
          #roadmap .timeline > .reveal { justify-content: flex-end !important; padding-right: 50px; }
          #roadmap .timeline > .reveal > div:first-child { right: 20px !important; transform: translate(50%, 0) !important; }
          #roadmap .timeline-card { width: 100% !important; }
        }
      `}</style>
    </section>
  );
}
