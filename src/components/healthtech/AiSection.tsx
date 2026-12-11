import { Chatbot } from "./Chatbot";

const aiCases = [
  {
    icon: "Dx",
    title: "دعم القرار السريري",
    desc: "استخدام بحث وتقييم سريريين قبل إدخال أي نموذج في مسار الرعاية.",
  },
  {
    icon: "Rx",
    title: "مراجعة الدواء",
    desc: "أي تنبيهات دوائية تحتاج مصادر موثوقة ومراجعة صيدلي مؤهل.",
  },
  {
    icon: "Pr",
    title: "تقدير المخاطر",
    desc: "النماذج الاحتمالية ليست تشخيصاً، وتتطلب تحققاً ومراقبة مستمرين.",
  },
  {
    icon: "NL",
    title: "معالجة اللغة الطبية",
    desc: "حماية السجلات واختبار جودة الاستخراج قبل أي استخدام سريري.",
  },
];

export function AiSection() {
  return (
    <section id="ai" className="section">
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div
            style={{
              color: "var(--health-accent)",
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: "0.85rem",
            }}
          >
            الذكاء الاصطناعي
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            ذكاء اصطناعي <span className="gradient-text">يدعم القرار الطبي</span>
          </h2>
          <p
            style={{ color: "var(--text-muted)", maxWidth: 700, margin: "0 auto", lineHeight: 1.9 }}
          >
            أمثلة تعليمية عن تطبيقات الذكاء الاصطناعي الصحي. لا تُعد هذه الواجهة منتجاً طبياً ولا تقدّم
            توصيات سريرية.
          </p>
        </div>

        <div
          className="ai-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
            alignItems: "stretch",
          }}
        >
          <div
            className="reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              alignContent: "start",
            }}
          >
            {aiCases.map((c, i) => (
              <div
                key={i}
                className="glass-card"
                style={{
                  padding: 22,
                  transition: "transform 0.3s, border-color 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "var(--teal-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--glass-border)";
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    marginBottom: 12,
                    background: i % 2 ? "var(--health-accent-dim)" : "var(--teal-dim)",
                    color: i % 2 ? "var(--health-accent)" : "var(--teal-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Cairo",
                    fontWeight: 900,
                  }}
                >
                  {c.icon}
                </div>
                <h4 style={{ margin: "0 0 6px", fontSize: "1.05rem" }}>{c.title}</h4>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {c.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="reveal">
            <Chatbot />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #ai .ai-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
