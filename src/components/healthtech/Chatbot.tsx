import { useEffect, useRef, useState } from "react";

const botResponses: Record<string, string> = {
  مرحبا: "مرحباً! أنا مساعدك الطبي الذكي. كيف يمكنني مساعدتك اليوم؟",
  السلام: "وعليكم السلام ورحمة الله. كيف يمكنني خدمتك؟",
  صداع: "الصداع قد يكون بسبب التوتر أو الجفاف أو قلة النوم. إذا استمر أكثر من 48 ساعة أو كان شديداً يُنصح بمراجعة طبيب. هل تريد حجز موعد؟",
  حمى: "الحمى التي تتجاوز 38.5°C تستوجب الاهتمام. تناول السوائل واستشر طبيبك إذا استمرت أكثر من يومين.",
  حرارة: "ارتفاع الحرارة قد يكون عرَضاً لعدوى. راقب القراءات كل 4 ساعات وراجع الطبيب إن تجاوزت 39°C.",
  موعد: "يسعدني مساعدتك في حجز موعد. هل تفضل استشارة فيديو أم حضورياً؟ وما التخصص المطلوب؟",
  طبيب: "لدينا شبكة من أكثر من 500 طبيب متخصص متاحين 24/7. يمكنك الاختيار حسب التخصص أو التقييم أو الموقع.",
  دواء: "للحصول على معلومات دوائية دقيقة وتفاعلات الأدوية، يُفضل استشارة الصيدلي. هل تريد التحدث مع صيدلي الآن؟",
  وصفة: "يمكنك رفع صورة الوصفة وسنقوم بمراجعتها وتحضير الدواء للتوصيل خلال ساعات.",
  تأمين: "نقبل أكثر من 30 شركة تأمين. يمكنك التحقق من تغطيتك مباشرة من حسابك في صفحة الإعدادات.",
  default: "شكراً لتواصلك. سأقوم بتحليل استفسارك وتوجيهك للمتخصص المناسب. هل يمكنك توضيح احتياجك أكثر؟",
};

function getBotReply(message: string) {
  const msg = message.trim();
  for (const k of Object.keys(botResponses)) {
    if (k !== "default" && msg.includes(k)) return botResponses[k];
  }
  return botResponses.default;
}

type Msg = { from: "bot" | "user"; text: string };

export function Chatbot() {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "مرحباً! أنا مساعدك الصحي الذكي. اسألني عن الأعراض، الأطباء، المواعيد، أو الأدوية." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    setMessages(m => [...m, { from: "user", text: msg }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { from: "bot", text: getBotReply(msg) }]);
    }, 1300);
  };

  const suggestions = ["صداع", "حجز موعد", "تأمين", "دواء"];

  return (
    <div className="glass-card" style={{
      display: "flex", flexDirection: "column", height: 520, overflow: "hidden",
    }}>
      <div style={{
        padding: 18, borderBottom: "1px solid var(--border-soft)",
        display: "flex", alignItems: "center", gap: 12,
        background: "var(--bg-card)",
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: "linear-gradient(135deg, var(--teal-primary), var(--teal-light))",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#001a18", fontFamily: "Cairo", fontWeight: 900,
        }}>AI</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "Cairo", fontWeight: 700 }}>المساعد الصحي الذكي</div>
          <div style={{ fontSize: "0.78rem", color: "var(--teal-primary)", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", background: "var(--teal-primary)",
              boxShadow: "0 0 8px var(--teal-primary)",
            }} />
            متصل الآن
          </div>
        </div>
      </div>

      <div ref={scrollRef} style={{ flex: 1, padding: 18, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.from === "user" ? "flex-start" : "flex-end",
            maxWidth: "82%",
            background: m.from === "user" ? "linear-gradient(135deg, var(--teal-primary), var(--teal-light))" : "var(--bg-elevated)",
            color: m.from === "user" ? "#001a18" : "var(--text-primary)",
            padding: "10px 14px", borderRadius: 14,
            borderBottomRightRadius: m.from === "user" ? 14 : 4,
            borderBottomLeftRadius: m.from === "user" ? 4 : 14,
            fontSize: "0.92rem", lineHeight: 1.7,
            border: m.from === "bot" ? "1px solid var(--border-soft)" : "none",
          }}>{m.text}</div>
        ))}
        {typing && (
          <div style={{
            alignSelf: "flex-end", padding: "10px 14px", borderRadius: 14,
            background: "var(--bg-elevated)", border: "1px solid var(--border-soft)",
            display: "flex", gap: 4,
          }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                width: 7, height: 7, borderRadius: "50%", background: "var(--teal-primary)",
                animation: `chatdot 1.2s infinite ${i * 0.18}s`,
              }} />
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: "0 18px 8px", display: "flex", flexWrap: "wrap", gap: 6 }}>
        {suggestions.map(s => (
          <button key={s} onClick={() => { setInput(s); }} style={{
            background: "var(--teal-dim)", color: "var(--teal-primary)",
            border: "1px solid var(--glass-border)", padding: "5px 10px",
            borderRadius: 999, fontSize: "0.78rem",
          }}>{s}</button>
        ))}
      </div>

      <div style={{
        padding: 14, borderTop: "1px solid var(--border-soft)",
        display: "flex", gap: 10, background: "var(--bg-card)",
      }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") send(); }}
          placeholder="اكتب رسالتك..."
          style={{
            flex: 1, background: "var(--bg-elevated)", border: "1px solid var(--border-soft)",
            color: "var(--text-primary)", padding: "12px 14px", borderRadius: 10,
            fontFamily: "Tajawal", fontSize: "0.95rem", outline: "none",
          }}
        />
        <button onClick={send} className="btn-primary" style={{ padding: "10px 22px" }}>إرسال</button>
      </div>

      <style>{`
        @keyframes chatdot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}