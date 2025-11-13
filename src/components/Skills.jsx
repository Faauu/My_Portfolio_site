// src/components/Skills.jsx
import React from "react";

/**
 * Skills section
 * - Uses CSS variables for colors so it adapts to light/dark themes
 * - Designed to match the Hero/About/Footer visual language
 */
export default function Skills() {
  // Example skill levels for illustration (beginner -> intermediate)
  const programming = [
    { name: "C", level: 65 },
    { name: "HTML", level: 70 },
    { name: "CSS", level: 65 },
    { name: "JavaScript", level: 40 }, // learning
  ];

  const coreCS = [
    { name: "DBMS", level: 60 },
    { name: "Operating Systems", level: 55 },
    { name: "Computer Organization & Architecture (COA)", level: 50 },
    { name: "Data Structures & Algorithms (theory)", level: 40 },
  ];

  const tools = ["VS Code", "GitHub","Chrome DevTools"];

  const certsAndLearning = [
    "Google Cybersecurity Professional Certificate (Completed)",
    "Preparing: Microsoft AZ-900 (Azure Fundamentals)",
    "Preparing: Microsoft SC-900 (Security & Compliance Fundamentals)",
  ];

  const skillCardStyle = {
    background: "var(--card)",
    padding: 18,
    borderRadius: "var(--radius-md)",
    boxShadow: "var(--shadow-sm)",
    transition: "background 0.3s ease, color 0.3s ease",
  };

  return (
    <section
      id="skills"
      style={{
        padding: "60px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      <div className="container" style={{ maxWidth: 1100 }}>
        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              margin: 0,
              background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Skills & Learning
          </h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Building a solid foundation — coursework, certifications, and hands-on practice.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            alignItems: "start",
          }}
        >
          {/* Programming */}
          <div style={skillCardStyle}>
            <h3 style={{ marginTop: 0, color: "var(--accent-end)" }}>Programming</h3>
            <p style={{ marginTop: 6, color: "var(--muted)", marginBottom: 12 }}>
              Core languages and web fundamentals I'm currently practicing.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {programming.map((s) => (
                <div key={s.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                      fontWeight: 700,
                      color: "var(--text)",
                      fontSize: 14,
                    }}
                  >
                    <span>{s.name}</span>
                    <span style={{ color: "var(--muted)", fontWeight: 600 }}>{s.level}%</span>
                  </div>

                  {/* progress track */}
                  <div
                    role="progressbar"
                    aria-valuenow={s.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    style={{
                      width: "100%",
                      height: 10,
                      background: "rgba(0,0,0,0.06)",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${s.level}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                        transition: "width 600ms cubic-bezier(.2,.9,.3,1)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core CS Subjects */}
          <div style={skillCardStyle}>
            <h3 style={{ marginTop: 0, color: "var(--accent-end)" }}>Core CS Subjects</h3>
            <p style={{ marginTop: 6, color: "var(--muted)", marginBottom: 12 }}>
              University subjects and fundamentals I’m studying and revising.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {coreCS.map((s) => (
                <div key={s.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                      fontWeight: 700,
                      color: "var(--text)",
                      fontSize: 14,
                    }}
                  >
                    <span>{s.name}</span>
                    <span style={{ color: "var(--muted)", fontWeight: 600 }}>{s.level}%</span>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={s.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    style={{
                      width: "100%",
                      height: 10,
                      background: "rgba(0,0,0,0.06)",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${s.level}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                        transition: "width 600ms cubic-bezier(.2,.9,.3,1)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div style={skillCardStyle}>
            <h3 style={{ marginTop: 0, color: "var(--accent-end)" }}>Tools & Platforms</h3>
            <p style={{ marginTop: 6, color: "var(--muted)", marginBottom: 12 }}>
              Tools I use for development and learning.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {tools.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: "8px 10px",
                    background: "transparent",
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 999,
                    fontSize: 13,
                    color: "var(--text)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Certifications & Learning */}
          <div style={skillCardStyle}>
            <h3 style={{ marginTop: 0, color: "var(--accent-end)" }}>Certifications & Learning</h3>
            <p style={{ marginTop: 6, color: "var(--muted)", marginBottom: 12 }}>
              Progress, certificates and planned learning milestones.
            </p>

            <ul style={{ margin: 0, paddingLeft: 18, color: "var(--text)", lineHeight: 1.8 }}>
              {certsAndLearning.map((c) => (
                <li key={c} style={{ fontSize: 14 }}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* closing / CTA */}
        <div style={{ marginTop: 24, textAlign: "center" }}>
          <p style={{ color: "var(--muted)", margin: "0 auto", maxWidth: 760 }}>
            I’m actively studying and building small exercises to apply what I learn.
            If you’d like to mentor, collaborate, or suggest a beginner project, feel free to{" "}
            <a href="#contact" style={{ color: "var(--accent-end)", fontWeight: 700, textDecoration: "none" }}>
              get in touch
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
