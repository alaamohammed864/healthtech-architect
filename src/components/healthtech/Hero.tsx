import { useEffect, useRef } from "react";
import { compliance, niches, quizData } from "@/data/healthtech";

function ECG() {
  const pathRef = useRef<SVGPathElement>(null);
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = String(len);
    p.style.strokeDashoffset = String(len);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      p.style.strokeDashoffset = "0";
      return;
    }
    const frame = requestAnimationFrame(() => {
      p.style.transition = "stroke-dashoffset 2.6s cubic-bezier(0.4,0,0.2,1) 0.4s";
      p.style.strokeDashoffset = "0";
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <svg aria-hidden="true" viewBox="0 0 400 100" style={{ width: "100%", height: 90 }}>
      <defs>
        <linearGradient id="ecg-grad" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--teal-primary)" />
          <stop offset="100%" stopColor="var(--teal-light)" />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        d="M0,50 L60,50 L75,50 L82,20 L92,80 L102,30 L115,50 L180,50 L195,50 L205,15 L215,85 L225,40 L240,50 L320,50 L335,50 L345,25 L355,75 L365,50 L400,50"
        fill="none"
        stroke="url(#ecg-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "Cairo",
          fontWeight: 900,
          fontSize: "2.2rem",
          color: "var(--teal-primary)",
        }}
      >
        {value}
      </div>
      <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: 4 }}>{label}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        paddingTop: 140,
        paddingBottom: 100,
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* layered background */}
      <div className="hero-grid" style={{ position: "absolute", inset: 0, opacity: 0.55 }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, transparent 0%, var(--bg-deep) 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-x" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <div
          className="hero-grid-cols"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          {/* Right side in RTL = first column */}
          <div className="reveal visible">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "var(--teal-dim)",
                border: "1px solid var(--glass-border)",
                padding: "8px 16px",
                borderRadius: 999,
                marginBottom: 24,
                animation: "pulse-badge 2.4s infinite",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--teal-primary)",
                  boxShadow: "0 0 10px var(--teal-primary)",
                }}
              />
              <span style={{ color: "var(--teal-primary)", fontSize: "0.82rem", fontWeight: 700 }}>
                منصة تعليمية تفاعلية
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                lineHeight: 1.15,
                margin: 0,
                fontFamily: "Cairo",
                fontWeight: 900,
              }}
            >
              ابنِ <span className="gradient-text">منصات HealthTech</span>
              <br />
              تُسهم في مستقبل الرعاية الصحية
            </h1>

            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1.1rem",
                lineHeight: 1.9,
                margin: "24px 0 36px",
                maxWidth: 560,
              }}
            >
              دليل تعليمي لاستكشاف تصميم منصات الصحة الرقمية، مع أمثلة توضيحية عن الخصوصية والتنظيم
              والذكاء الاصطناعي. تختلف المتطلبات حسب الخدمة والبلد.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href="#niches"
                className="btn-primary"
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                ابدأ الرحلة
              </a>
              <a
                href="#ai"
                className="btn-ghost"
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                استكشف الذكاء الاصطناعي
              </a>
            </div>

            <div
              style={{
                marginTop: 48,
                paddingTop: 28,
                borderTop: "1px solid var(--border-soft)",
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 24,
              }}
            >
              <Stat value={niches.length} label="مجالات تعليمية" />
              <Stat value={compliance.length} label="أطر تنظيمية معروضة" />
              <Stat value={quizData.length} label="أسئلة في الاختبار" />
            </div>
          </div>

          {/* Dashboard card */}
          <div className="reveal visible">
            <div className="glass-card" style={{ padding: 24, position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    واجهة توضيحية
                  </div>
                  <div style={{ fontFamily: "Cairo", fontWeight: 700, fontSize: "1.1rem" }}>
                    ملف افتراضي
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span
                    style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6B35" }}
                  />
                  <span
                    style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFD93D" }}
                  />
                  <span
                    style={{ width: 10, height: 10, borderRadius: "50%", background: "#00C4B3" }}
                  />
                </div>
              </div>

              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.82rem",
                  lineHeight: 1.7,
                  margin: "0 0 12px",
                }}
              >
                بيانات افتراضية لأغراض التصميم فقط؛ ليست قياسات فعلية ولا سجلاً لمريض.
              </p>
              <div
                style={{
                  background: "var(--bg-elevated)",
                  borderRadius: 12,
                  padding: 16,
                  border: "1px solid var(--border-soft)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                    رسم توضيحي غير مرتبط بجهاز
                  </span>
                  <span
                    style={{ fontSize: "0.82rem", color: "var(--teal-primary)", fontWeight: 700 }}
                  >
                    بيانات تجريبية
                  </span>
                </div>
                <ECG />
              </div>

              <div
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}
              >
                {[
                  {
                    label: "ضغط الدم",
                    value: "120/80",
                    unit: "mmHg",
                    color: "var(--teal-primary)",
                  },
                  { label: "الأكسجين", value: "98", unit: "%", color: "var(--teal-light)" },
                  { label: "الحرارة", value: "36.7", unit: "°C", color: "var(--health-accent)" },
                  { label: "السكر", value: "94", unit: "mg/dL", color: "var(--teal-primary)" },
                ].map((m, i) => (
                  <div
                    key={i}
                    style={{
                      background: "var(--bg-elevated)",
                      borderRadius: 10,
                      padding: "12px 14px",
                      border: "1px solid var(--border-soft)",
                    }}
                  >
                    <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{m.label}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                      <span
                        style={{
                          fontFamily: "Cairo",
                          fontWeight: 700,
                          fontSize: "1.2rem",
                          color: m.color,
                        }}
                      >
                        {m.value}
                      </span>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                        {m.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  background: "var(--teal-dim)",
                  borderRadius: 10,
                  border: "1px dashed var(--glass-border)",
                  fontSize: "0.85rem",
                  color: "var(--text-primary)",
                }}
              >
                <span style={{ color: "var(--teal-primary)", fontWeight: 700 }}>ملاحظة: </span>
                القيم والموعد افتراضية لأغراض التصميم وليست قياسات أو مواعيد فعلية.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hero .hero-grid-cols { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
