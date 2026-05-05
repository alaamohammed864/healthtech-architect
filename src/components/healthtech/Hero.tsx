import { useEffect, useMemo, useRef, useState } from "react";
import { useCounter } from "@/hooks/useCounter";

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        size: 4 + Math.random() * 10,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 10 + Math.random() * 10,
        color: i % 3 === 0 ? "var(--accent)" : "var(--teal-primary)",
      })),
    []
  );
  return (
    <>
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            width: p.size, height: p.size,
            top: `${p.top}%`, left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </>
  );
}

function ECG() {
  const pathRef = useRef<SVGPathElement>(null);
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = String(len);
    p.style.strokeDashoffset = String(len);
    requestAnimationFrame(() => {
      p.style.transition = "stroke-dashoffset 2.6s cubic-bezier(0.4,0,0.2,1) 0.4s";
      p.style.strokeDashoffset = "0";
    });
  }, []);
  return (
    <svg viewBox="0 0 400 100" style={{ width: "100%", height: 90 }}>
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

function Stat({ value, suffix = "", label, start }: { value: number; suffix?: string; label: string; start: boolean }) {
  const v = useCounter(value, 1800, start);
  return (
    <div>
      <div style={{ fontFamily: "Cairo", fontWeight: 900, fontSize: "2.2rem", color: "var(--teal-primary)" }}>
        {v.toLocaleString("en-US")}{suffix}
      </div>
      <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: 4 }}>{label}</div>
    </div>
  );
}

export function Hero() {
  const [start, setStart] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStart(true), 250); return () => clearTimeout(t); }, []);

  return (
    <section id="hero" style={{
      position: "relative", paddingTop: 140, paddingBottom: 100, overflow: "hidden",
      minHeight: "100vh", display: "flex", alignItems: "center",
    }}>
      {/* layered background */}
      <div className="hero-grid" style={{ position: "absolute", inset: 0, opacity: 0.55 }} />
      <div className="hero-glow" style={{ position: "absolute", top: "10%", right: "-10%", width: 600, height: 600 }} />
      <div className="hero-glow-2" style={{ position: "absolute", bottom: "-20%", left: "-10%", width: 700, height: 700 }} />
      <Particles />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, transparent 0%, var(--bg-deep) 100%)",
        pointerEvents: "none",
      }} />

      <div className="container-x" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <div className="hero-grid-cols" style={{
          display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 60, alignItems: "center",
        }}>
          {/* Right side in RTL = first column */}
          <div className="reveal visible">
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "var(--teal-dim)", border: "1px solid var(--glass-border)",
              padding: "8px 16px", borderRadius: 999, marginBottom: 24,
              animation: "pulse-badge 2.4s infinite",
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%",
                background: "var(--teal-primary)", boxShadow: "0 0 10px var(--teal-primary)",
              }} />
              <span style={{ color: "var(--teal-primary)", fontSize: "0.82rem", fontWeight: 700 }}>
                منصة تعليمية تفاعلية
              </span>
            </div>

            <h1 style={{
              fontSize: "clamp(2.4rem, 5vw, 4.2rem)", lineHeight: 1.15, margin: 0,
              fontFamily: "Cairo", fontWeight: 900,
            }}>
              ابنِ <span className="gradient-text">منصات HealthTech</span>
              <br />تُغيّر مستقبل الرعاية الصحية
            </h1>

            <p style={{
              color: "var(--text-muted)", fontSize: "1.1rem", lineHeight: 1.9,
              margin: "24px 0 36px", maxWidth: 560,
            }}>
              دليلك الشامل لتصميم وتطوير وإطلاق منصات صحية رقمية متوافقة مع HIPAA و GDPR،
              من فكرة المشروع إلى التوسع التجاري — بأمثلة عملية ومحتوى عربي حصري.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#niches" className="btn-primary" style={{ textDecoration: "none", display: "inline-block" }}>
                ابدأ الرحلة
              </a>
              <a href="#ai" className="btn-ghost" style={{ textDecoration: "none", display: "inline-block" }}>
                شاهد المقدمة ▶
              </a>
            </div>

            <div style={{
              marginTop: 48, paddingTop: 28, borderTop: "1px solid var(--border-soft)",
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24,
            }}>
              <Stat value={500} suffix="+" label="مشروع تم بناؤه" start={start} />
              <Stat value={50000} suffix="+" label="مريض مستفيد" start={start} />
              <Stat value={98} suffix="%" label="رضا المستخدمين" start={start} />
            </div>
          </div>

          {/* Dashboard card */}
          <div className="reveal visible">
            <div className="glass-card" style={{ padding: 24, position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>لوحة المريض</div>
                  <div style={{ fontFamily: "Cairo", fontWeight: 700, fontSize: "1.1rem" }}>أحمد العتيبي</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6B35" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFD93D" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#00C4B3" }} />
                </div>
              </div>

              <div style={{
                background: "var(--bg-elevated)", borderRadius: 12, padding: 16,
                border: "1px solid var(--border-soft)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>تخطيط القلب — لحظي</span>
                  <span style={{ fontSize: "0.82rem", color: "var(--teal-primary)", fontWeight: 700 }}>72 BPM</span>
                </div>
                <ECG />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
                {[
                  { label: "ضغط الدم", value: "120/80", unit: "mmHg", color: "var(--teal-primary)" },
                  { label: "الأكسجين", value: "98", unit: "%", color: "var(--teal-light)" },
                  { label: "الحرارة", value: "36.7", unit: "°C", color: "var(--accent)" },
                  { label: "السكر", value: "94", unit: "mg/dL", color: "var(--teal-primary)" },
                ].map((m, i) => (
                  <div key={i} style={{
                    background: "var(--bg-elevated)", borderRadius: 10, padding: "12px 14px",
                    border: "1px solid var(--border-soft)",
                  }}>
                    <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{m.label}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
                      <span style={{ fontFamily: "Cairo", fontWeight: 700, fontSize: "1.2rem", color: m.color }}>{m.value}</span>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{m.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: 14, padding: 12, background: "var(--teal-dim)",
                borderRadius: 10, border: "1px dashed var(--glass-border)",
                fontSize: "0.85rem", color: "var(--text-primary)",
              }}>
                <span style={{ color: "var(--teal-primary)", fontWeight: 700 }}>● </span>
                موعدك القادم: د. سارة الشمري — اليوم 4:30 م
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