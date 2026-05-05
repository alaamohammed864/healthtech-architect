import { useState } from "react";
import { quizData } from "@/data/healthtech";

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const letters = ["أ", "ب", "ج", "د"];

  if (done) {
    const pct = Math.round((score / quizData.length) * 100);
    const label = pct >= 80 ? "ممتاز!" : pct >= 60 ? "جيد!" : "تحتاج مراجعة";
    return (
      <section id="quiz" className="section">
        <div className="container-x" style={{ maxWidth: 720 }}>
          <div className="glass-card" style={{ padding: 50, textAlign: "center" }}>
            <div style={{
              fontFamily: "Cairo", fontWeight: 900, fontSize: "5rem",
              background: "linear-gradient(135deg, var(--teal-primary), var(--teal-light))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>{pct}%</div>
            <h3 style={{ fontSize: "1.8rem", margin: "8px 0" }}>{label}</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: 28 }}>
              أجبت على {score} من {quizData.length} أسئلة بشكل صحيح
            </p>
            <button
              className="btn-primary"
              onClick={() => { setCurrent(0); setScore(0); setSelected(null); setDone(false); }}
            >إعادة الاختبار</button>
          </div>
        </div>
      </section>
    );
  }

  const q = quizData[current];
  const progress = (current / quizData.length) * 100;
  const isCorrect = selected === q.correct;

  const next = () => {
    if (current + 1 >= quizData.length) setDone(true);
    else { setCurrent(c => c + 1); setSelected(null); }
  };

  const onSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct) setScore(s => s + 1);
  };

  return (
    <section id="quiz" className="section">
      <div className="container-x" style={{ maxWidth: 820 }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ color: "var(--accent)", fontWeight: 700, letterSpacing: 2, fontSize: "0.85rem" }}>
            اختبر معلوماتك
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            هل أنت <span className="gradient-text">جاهز للبناء</span>؟
          </h2>
        </div>

        <div className="glass-card reveal" style={{ padding: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>التقدم</span>
            <span style={{ color: "var(--teal-primary)", fontWeight: 700, fontSize: "0.85rem" }}>
              {current + 1} / {quizData.length}
            </span>
          </div>
          <div style={{ height: 6, background: "var(--bg-elevated)", borderRadius: 999, overflow: "hidden", marginBottom: 26 }}>
            <div style={{
              width: `${progress}%`, height: "100%",
              background: "linear-gradient(90deg, var(--teal-primary), var(--accent))",
              transition: "width 0.4s",
            }} />
          </div>

          <h3 style={{ fontSize: "1.3rem", lineHeight: 1.7, margin: "0 0 22px" }}>{q.question}</h3>

          <div style={{ display: "grid", gap: 10 }}>
            {q.options.map((opt, i) => {
              let cls = "quiz-option";
              if (selected !== null) {
                if (i === q.correct) cls += " correct";
                else if (i === selected) cls += " wrong";
              }
              return (
                <button key={i} className={cls} disabled={selected !== null} onClick={() => onSelect(i)}>
                  <span className="letter">{letters[i]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div style={{
              marginTop: 20, padding: 16, borderRadius: 12,
              background: isCorrect ? "rgba(0,196,179,0.12)" : "rgba(255,107,53,0.12)",
              border: "1px solid " + (isCorrect ? "var(--teal-primary)" : "var(--accent)"),
            }}>
              <div style={{
                fontFamily: "Cairo", fontWeight: 700, marginBottom: 6,
                color: isCorrect ? "var(--teal-primary)" : "var(--accent)",
              }}>{isCorrect ? "إجابة صحيحة!" : "إجابة خاطئة"}</div>
              <p style={{ margin: 0, color: "var(--text-primary)", fontSize: "0.9rem", lineHeight: 1.85 }}>
                {q.explanation}
              </p>
              <button className="btn-primary" style={{ marginTop: 14 }} onClick={next}>
                {current + 1 >= quizData.length ? "عرض النتيجة" : "السؤال التالي ←"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}