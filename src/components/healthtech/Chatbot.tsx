import { useEffect, useRef, useState } from "react";

function getDemoReply(message: string) {
  const text = message.trim().toLocaleLowerCase();

  if (/طوارئ|ألم صدر|ضيق تنفس|إغماء|نزيف/.test(text)) {
    return "هذا العرض لا يقيّم الحالات العاجلة. اتصل برقم الطوارئ المحلي أو توجّه إلى أقرب قسم طوارئ الآن.";
  }
  if (/موعد|حجز|طبيب|عيادة|تأمين/.test(text)) {
    return "هذه واجهة توضيحية فقط؛ لا تتصل بأطباء أو مواعيد أو شركات تأمين ولا تستطيع إجراء حجز.";
  }
  if (/دواء|جرعة|وصفة|تفاعل دوائي/.test(text)) {
    return "لا يقدّم هذا العرض إرشادات دوائية. لا تبدأ دواءً أو توقفه أو تغيّر جرعته بناءً على هذه المحاكاة؛ اسأل طبيباً أو صيدلياً مرخّصاً.";
  }
  if (/أعراض|صداع|حمى|حرارة|ألم|مرض|تشخيص/.test(text)) {
    return "لا أستطيع تشخيص الأعراض أو تحديد علاج. تواصل مع مختص صحي مؤهل، واطلب رعاية عاجلة إذا كانت الأعراض شديدة أو مفاجئة.";
  }
  if (/مرحبا|مرحباً|السلام/.test(text)) {
    return "أهلاً بك. هذا عرض محلي مبسّط يشرح حدود المساعد؛ لا يوفّر رعاية صحية أو خدمة متصلة.";
  }
  return "هذا نموذج تفاعلي محلي بمحتوى ثابت، وليس خدمة ذكاء اصطناعي أو رعاية طبية. جرّب سؤالاً عن المواعيد أو الأدوية لمعرفة حدود العرض.";
}

type Msg = { from: "bot" | "user"; text: string };

const suggestions = ["معلومات عامة", "المواعيد", "الأدوية"];

export function Chatbot() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "هذا نموذج توضيحي محلي، وليس مساعداً طبياً متصلاً. لا تشارك معلومات صحية أو شخصية هنا.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(
    () => () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    },
    [],
  );

  const send = () => {
    const message = input.trim();
    if (!message || typing) return;

    setMessages((current) => [...current, { from: "user", text: message }]);
    setInput("");
    setTyping(true);
    replyTimerRef.current = setTimeout(() => {
      setMessages((current) => [...current, { from: "bot", text: getDemoReply(message) }]);
      setTyping(false);
      replyTimerRef.current = null;
    }, 500);
  };

  return (
    <div
      className="glass-card"
      style={{ display: "flex", flexDirection: "column", height: 520, overflow: "hidden" }}
    >
      <div
        style={{
          padding: 18,
          borderBottom: "1px solid var(--border-soft)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "var(--bg-card)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: "linear-gradient(135deg, var(--teal-primary), var(--teal-light))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#001a18",
            fontFamily: "Cairo",
            fontWeight: 900,
          }}
        >
          AI
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "Cairo", fontWeight: 700 }}>مساعد صحي تجريبي</div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            محاكاة محلية · غير متصل بخدمة طبية
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="رسائل العرض التوضيحي"
        style={{
          flex: 1,
          padding: 18,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {messages.map((message, index) => (
          <div
            key={`${index}-${message.from}`}
            style={{
              alignSelf: message.from === "user" ? "flex-start" : "flex-end",
              maxWidth: "82%",
              background:
                message.from === "user"
                  ? "linear-gradient(135deg, var(--teal-primary), var(--teal-light))"
                  : "var(--bg-elevated)",
              color: message.from === "user" ? "#001a18" : "var(--text-primary)",
              padding: "10px 14px",
              borderRadius: 14,
              borderBottomRightRadius: message.from === "user" ? 14 : 4,
              borderBottomLeftRadius: message.from === "user" ? 4 : 14,
              fontSize: "0.92rem",
              lineHeight: 1.7,
              border: message.from === "bot" ? "1px solid var(--border-soft)" : "none",
            }}
          >
            {message.text}
          </div>
        ))}
        {typing && (
          <div
            role="status"
            style={{
              alignSelf: "flex-end",
              padding: "10px 14px",
              borderRadius: 14,
              background: "var(--bg-elevated)",
              color: "var(--text-muted)",
            }}
          >
            جارٍ تجهيز رد توضيحي
          </div>
        )}
      </div>

      <div style={{ padding: "0 18px 8px", display: "flex", flexWrap: "wrap", gap: 6 }}>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setInput(suggestion)}
            style={{
              background: "var(--teal-dim)",
              color: "var(--teal-primary)",
              border: "1px solid var(--glass-border)",
              padding: "5px 10px",
              borderRadius: 999,
              fontSize: "0.78rem",
            }}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
        style={{
          padding: 14,
          borderTop: "1px solid var(--border-soft)",
          display: "flex",
          gap: 10,
          background: "var(--bg-card)",
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229))
              event.preventDefault();
          }}
          aria-label="رسالتك للعرض التوضيحي"
          maxLength={500}
          placeholder="اكتب سؤالاً عاماً، دون بيانات شخصية"
          style={{
            flex: 1,
            minWidth: 0,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-soft)",
            color: "var(--text-primary)",
            padding: "12px 14px",
            borderRadius: 10,
            fontFamily: "Tajawal",
            fontSize: "0.95rem",
          }}
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          className="btn-primary"
          style={{ padding: "10px 22px" }}
        >
          إرسال
        </button>
      </form>
      <p
        style={{
          margin: 0,
          padding: "0 14px 12px",
          background: "var(--bg-card)",
          color: "var(--text-muted)",
          fontSize: "0.78rem",
        }}
      >
        لا تدخل أعراضاً أو معلومات صحية أو بيانات تعريفية.
      </p>
    </div>
  );
}
