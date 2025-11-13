// src/components/Education.jsx
import React from "react";

/**
 * Education / Learning timeline (ladder style)
 * - Theme-aware via CSS variables (--accent-start, --accent-end, --card, --bg, --text)
 * - Responsive: vertical timeline on all sizes, with decorative dots and gradient accent
 * - Certificate card (type: "cert" & clickable) opens a PDF in a new tab
 */
export default function Education() {
  const steps = [
    {
      title: "Bachelor of Computer Applications (BCA)",
      subtitle: "Vijayam Science and Arts Degree College",
      period: "Completed — 2024",
      details: [
        "Foundations in programming, DBMS, OS, COA",
        "Practical labs and coursework",
      ],
      type: "education",
    },
    {
      title: "Master of Computer Applications (MCA)",
      subtitle: "VEMU Institute of Technology, Chittoor",
      period: "2025 — 2027 (Ongoing)",
      details: [
        "Advanced CS topics, software engineering, practical labs",
        "Focused on building a strong developer foundation",
      ],
      type: "education",
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      subtitle: "Coursera / Google",
      period: "Completed",
      details: [
        "Security fundamentals, threat analysis, defensive practices",
        "Click to view certificate (PDF)"
      ],
      type: "cert",
      clickable: true,
      file: "public/assets/Google_Azure_certificate.pdf"
    },
    {
      title: "Planned Certifications",
      subtitle: "Microsoft",
      period: "Planned",
      details: ["AZ-900 (Azure Fundamentals)", "SC-900 (Security & Compliance)"],
      type: "plan",
    },
    {
      title: "Current Focus",
      subtitle: "Practical learning",
      period: "Now",
      details: [
        "Improving programming (C, HTML, CSS), DBMS, OS, COA",
        "Working on small exercises and labs; preparing for projects",
      ],
      type: "learning",
    },
  ];

  return (
    <section
      id="education"
      style={{
        padding: "60px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.35s ease, color 0.35s ease",
      }}
    >
      <div className="container" style={{ maxWidth: 1100 }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              margin: 0,
              background:
                "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Education & Learning Path
          </h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Step-by-step progress — from degree foundations to certifications and hands-on learning.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 26 }}>
          {/* vertical line */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: 14,
              top: 12,
              bottom: 12,
              width: 3,
              borderRadius: 3,
              background:
                "linear-gradient(180deg, var(--accent-start), var(--accent-end))",
              opacity: 0.14,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            {steps.map((s, idx) => (
              <article
                key={s.title + idx}
                style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                }}
              >
                {/* dot */}
                <div style={{ width: 28, display: "flex", justifyContent: "center" }}>
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                      background:
                        s.type === "plan"
                          ? "linear-gradient(90deg, rgba(59,10,87,0.12), rgba(0,71,171,0.12))"
                          : "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                      border: "2px solid rgba(255,255,255,0.08)",
                      transform: "translateY(2px)",
                    }}
                    aria-hidden
                  />
                </div>

                {/* content card (clickable when applicable) */}
                <div
                  role={s.clickable ? "button" : undefined}
                  tabIndex={s.clickable ? 0 : undefined}
                  onKeyDown={(e) => {
                    // allow Enter/Space to open certificate for keyboard users
                    if (s.clickable && (e.key === "Enter" || e.key === " ")) {
                      window.open(s.file, "_blank");
                    }
                  }}
                  onClick={() => {
                    if (s.clickable && s.file) {
                      // open PDF in new tab safely
                      window.open(s.file, "_blank", "noopener,noreferrer");
                    }
                  }}
                  style={{
                    background: "var(--card)",
                    padding: 16,
                    borderRadius: 12,
                    boxShadow: "var(--shadow-sm)",
                    flex: 1,
                    transition: "background 0.3s ease, transform 0.2s ease",
                    cursor: s.clickable ? "pointer" : "default",
                    outline: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (s.clickable) e.currentTarget.style.transform = "translateY(-6px)";
                  }}
                  onMouseLeave={(e) => {
                    if (s.clickable) e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
                      {s.title}
                    </h3>
                    <time style={{ color: "var(--muted)", fontSize: 13 }}>{s.period}</time>
                  </div>

                  <div style={{ color: "var(--accent-end)", fontWeight: 700, marginTop: 6, fontSize: 13 }}>
                    {s.subtitle}{" "}
                    {s.type === "cert" && (
                      <span
                        aria-hidden
                        style={{
                          marginLeft: 8,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          fontWeight: 700,
                        }}
                      >
                        <i className="fas fa-file-pdf" style={{ color: "#d73b3b" }} /> PDF
                      </span>
                    )}
                  </div>

                  <ul style={{ marginTop: 10, paddingLeft: 18, color: "var(--text)", lineHeight: 1.7 }}>
                    {s.details.map((d, i) => (
                      <li key={i} style={{ fontSize: 14, color: "var(--text)" }}>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: 28, textAlign: "center" }}>
          <p style={{ color: "var(--muted)", marginBottom: 12 }}>
            I’m actively learning and preparing for certifications. If you have beginner project ideas or mentoring opportunities,
            feel free to <a href="#connect" style={{ color: "var(--accent-end)", fontWeight: 700 }}>get in touch</a>.
          </p>
        </div>
      </div>

      {/* small inline styles for responsive tweaks */}
      <style>{`
        @media (max-width: 767px) {
          section#education { padding: 40px 16px; }
          section#education .container { padding: 0; }
        }

        /* accessible focus ring for clickable cards */
        [role="button"]:focus {
          box-shadow: 0 0 0 4px rgba(0,120,255,0.12);
          transform: translateY(-6px);
        }
      `}</style>
    </section>
  );
}
