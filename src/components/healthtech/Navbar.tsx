import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#niches", label: "التخصصات" },
  { href: "#compliance", label: "الامتثال" },
  { href: "#mvp", label: "MVP" },
  { href: "#tech", label: "التقنيات" },
  { href: "#ai", label: "الذكاء الاصطناعي" },
  { href: "#roadmap", label: "خارطة الطريق" },
  { href: "#quiz", label: "الاختبار" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav
      id="navbar"
      aria-label="التنقل الرئيسي"
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        left: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11,29,46,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--glass-border)" : "1px solid transparent",
        transition: "all 0.3s",
      }}
    >
      <div
        className="container-x"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <a
          href="#hero"
          style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
        >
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
              boxShadow: "0 6px 20px rgba(0,196,179,0.4)",
            }}
          >
            H+
          </div>
          <span
            style={{
              fontFamily: "Cairo",
              fontWeight: 900,
              fontSize: "1.15rem",
              color: "var(--text-primary)",
            }}
          >
            Health<span style={{ color: "var(--teal-primary)" }}>Tech</span>
          </span>
        </a>

        <div className="nav-links" style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: "0.9rem",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--teal-primary)";
                e.currentTarget.style.background = "var(--teal-dim)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="nav-mobile-btn"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          style={{
            display: "none",
            background: "var(--bg-elevated)",
            border: "1px solid var(--glass-border)",
            color: "var(--text-primary)",
            borderRadius: 8,
            padding: "8px 12px",
            fontSize: "1.2rem",
          }}
        >
          {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav-panel"
          role="region"
          aria-label="روابط التنقل"
          style={{
            background: "rgba(11,29,46,0.98)",
            borderTop: "1px solid var(--glass-border)",
            padding: "12px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: "var(--text-primary)",
                textDecoration: "none",
                padding: "10px 12px",
                borderRadius: 8,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          #navbar .nav-links { display: none !important; }
          #navbar .nav-mobile-btn { display: inline-flex !important; }
        }
      `}</style>
    </nav>
  );
}
