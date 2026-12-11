import { useEffect, useRef, useState } from "react";
import { mvpFeatures } from "@/data/healthtech";
import type { VideoModalData } from "./VideoModal";

export function MvpFeatures({
  openModal,
}: {
  openModal: (d: NonNullable<VideoModalData>) => void;
}) {
  const [active, setActive] = useState(mvpFeatures[0].id);
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = (e.target as HTMLElement).dataset.mvpId;
          if (e.isIntersecting && e.intersectionRatio > 0.55 && id) setActive(id);
        });
      },
      { threshold: [0.4, 0.55, 0.7] },
    );

    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    refs.current[id]?.scrollIntoView({ behavior, block: "center" });
  };

  return (
    <section id="mvp" className="section">
      <div className="container-x">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 50 }}>
          <div
            style={{
              color: "var(--teal-primary)",
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: "0.85rem",
            }}
          >
            MVP
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "10px 0" }}>
            أمثلة على ميزات <span className="gradient-text">النسخة الأولى</span>
          </h2>
          <p
            style={{ color: "var(--text-muted)", maxWidth: 700, margin: "0 auto", lineHeight: 1.9 }}
          >
            أمثلة تعليمية قابلة للتكييف؛ الأولويات والضوابط تتحدد بحسب المنتج والسوق والمخاطر.
          </p>
          <p role="note" style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: 12 }}>
            هذه أمثلة تصميمية وليست وظائف منفذة أو تكاملات جاهزة للاستخدام السريري.
          </p>
        </div>

        <div
          className="mvp-grid"
          style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 32 }}
        >
          <aside
            style={{
              position: "sticky",
              top: 100,
              alignSelf: "start",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              maxHeight: "calc(100vh - 120px)",
              overflowY: "auto",
              paddingLeft: 4,
            }}
            className="mvp-sidebar"
          >
            {mvpFeatures.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-controls={f.id}
                aria-current={active === f.id ? "location" : undefined}
                onClick={() => scrollTo(f.id)}
                className="mvp-item"
                style={{
                  textAlign: "right",
                  padding: "14px 16px",
                  borderRadius: 12,
                  border:
                    "1px solid " + (active === f.id ? "var(--teal-primary)" : "var(--border-soft)"),
                  background: active === f.id ? "var(--teal-dim)" : "var(--bg-card)",
                  color: "var(--text-primary)",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  transition: "all 0.25s",
                }}
              >
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: active === f.id ? "var(--teal-primary)" : "var(--bg-elevated)",
                    color: active === f.id ? "#001a18" : "var(--text-muted)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Cairo",
                    fontWeight: 900,
                    fontSize: "0.85rem",
                    flexShrink: 0,
                    transition: "all 0.25s",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontFamily: "Cairo", fontWeight: 700, fontSize: "0.92rem" }}>
                  {f.title}
                </span>
              </button>
            ))}
          </aside>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {mvpFeatures.map((f) => (
              <div
                key={f.id}
                ref={(el) => {
                  refs.current[f.id] = el;
                }}
                data-mvp-id={f.id}
                id={f.id}
                role="region"
                aria-labelledby={`${f.id}-title`}
                className="glass-card reveal"
                style={{ padding: 32, scrollMarginTop: 100 }}
              >
                <div
                  style={{
                    color: "var(--teal-primary)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: 1.5,
                  }}
                >
                  {f.subtitle}
                </div>
                <h3 id={`${f.id}-title`} style={{ fontSize: "1.7rem", margin: "6px 0 14px" }}>
                  {f.title}
                </h3>
                <p style={{ color: "var(--text-muted)", lineHeight: 1.9, marginBottom: 20 }}>
                  {f.description}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 10,
                    marginBottom: 24,
                  }}
                >
                  {f.bullets.map((b, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: 12,
                        background: "var(--bg-elevated)",
                        borderRadius: 10,
                        fontSize: "0.88rem",
                      }}
                    >
                      <span style={{ color: "var(--teal-primary)", fontWeight: 900 }}>◆</span> {b}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      title: f.title,
                      videoTitle: f.video.title,
                      videoDesc: f.video.desc,
                      tags: f.video.tags,
                    })
                  }
                  className="btn-primary"
                >
                  اعرض الملخص
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #mvp .mvp-grid { grid-template-columns: 1fr !important; }
          #mvp .mvp-sidebar { position: static !important; flex-direction: row !important; overflow-x: auto !important; max-height: none !important; }
        }
      `}</style>
    </section>
  );
}
