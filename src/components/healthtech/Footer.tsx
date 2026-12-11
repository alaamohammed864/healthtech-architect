export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-soft)",
        background: "var(--bg-card)",
        padding: "60px 0 30px",
        marginTop: 40,
      }}
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, var(--teal-primary), var(--teal-light))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#001a18",
                  fontWeight: 900,
                  fontFamily: "Cairo",
                }}
              >
                H+
              </div>
              <span style={{ fontFamily: "Cairo", fontWeight: 900, fontSize: "1.15rem" }}>
                Health<span style={{ color: "var(--teal-primary)" }}>Tech</span>
              </span>
            </div>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "0.92rem" }}>
              مورد تعليمي مبسّط عن تصميم منصات الصحة الرقمية. لا يشكّل استشارة طبية أو قانونية ولا
              يثبت الامتثال التنظيمي.
            </p>
          </div>

          {[
            { title: "تعلّم", items: ["التخصصات", "الامتثال", "MVP", "التقنيات"] },
            { title: "موارد", items: ["خارطة الطريق", "الاختبار", "المدوّنة", "الأسئلة الشائعة"] },
            {
              title: "ملاحظات",
              items: [
                "محتوى تعليمي تجريبي",
                "المتطلبات تختلف حسب السوق",
                "تحقق من المصادر الرسمية",
              ],
            },
          ].map((col, i) => (
            <div key={i}>
              <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: 14 }}>
                {col.title}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {col.items.map((it, j) => (
                  <li key={j} style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid var(--border-soft)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            color: "var(--text-muted)",
            fontSize: "0.85rem",
          }}
        >
          <div>© 2026 HealthTech Academy · Alaa Mohammed — جميع الحقوق محفوظة</div>
          <div>صُمم بعناية لمطوّري الصحة الرقمية</div>
        </div>
      </div>
    </footer>
  );
}
