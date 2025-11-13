// src/components/Projects.jsx
import React from "react";

/**
 * Projects section with cloud & cybersecurity focused dummy projects.
 * Replace placeholder links/details with real project info when ready.
 */
export default function Projects() {
  const projects = [
    {
      id: "p-azure-lab",
      title: "Azure Basics Lab",
      short:
        "Hands-on labs to practice Azure fundamentals (AZ-900 topics): resource groups, VMs, and simple deployments.",
      tags: ["Azure", "Cloud", "AZ-900", "Bash"],
      github: "#",
      demo: "#",
    },
    {
      id: "p-cloud-manager",
      title: "Cloud Resource Manager (Practice)",
      short:
        "A small React dashboard to list and manage mock cloud resources — practice for cloud concepts and REST APIs.",
      tags: ["React", "API", "Azure", "Frontend"],
      github: "#",
      demo: "#",
    },
    {
      id: "p-security-toolkit",
      title: "Security Toolkit — Basic Audit Scripts",
      short:
        "Collection of beginner-friendly scripts for basic host checks, open port reporting, and simple vulnerability notes.",
      tags: ["Python", "Bash", "Security", "Scripting"],
      github: "#",
      demo: "#",
    },
    {
      id: "p-cybersafe",
      title: "CyberSafe — Vulnerability Tracker (Demo)",
      short:
        "Minimal demo app to record discovered issues and recommended fixes — useful practice after Google Cybersecurity modules.",
      tags: ["Node.js", "Express", "MongoDB", "Security"],
      github: "#",
      demo: "#",
    },
    {
      id: "p-network-sim",
      title: "Network Concepts Lab (OS & COA Practice)",
      short:
        "Small exercises that document and simulate OS/network behaviors for learning OS and COA concepts.",
      tags: ["OS", "COA", "Docs", "Labs"],
      github: "#",
      demo: "https://harshaportfoilo.netlify.app/",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        padding: "60px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.35s ease, color 0.35s ease",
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
            Projects — Cloud & Security Focus
          </h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Starter projects that reflect cloud fundamentals (Azure) and cybersecurity practice.
            Replace placeholders with your real project details as you build them.
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 18,
          }}
        >
          {projects.map((p) => (
            <article
              key={p.id}
              style={{
                background: "var(--card)",
                padding: 18,
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                minHeight: 160,
                transition: "transform 220ms ease, box-shadow 220ms ease",
              }}
              className="project-card"
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{p.title}</h3>
              </div>

              <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>{p.short}</p>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 12,
                      padding: "6px 8px",
                      borderRadius: 999,
                      background: "transparent",
                      border: "1px solid rgba(0,0,0,0.06)",
                      color: "var(--text)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "transparent",
                    border: "1px solid rgba(0,0,0,0.08)",
                    color: "var(--text)",
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  View Code
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 13,
                    marginLeft: "auto",
                  }}
                >
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Empty state guidance */}
        <div style={{ marginTop: 26, textAlign: "center", color: "var(--muted)" }}>
          <p style={{ margin: 0 }}>
            Tip: As you build cloud labs and security exercises, replace each card with a short description,
            the stack used, and links to code or a demo (if available).
          </p>
        </div>
      </div>

      {/* small CSS tweaks */}
      <style>{`
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(2,6,23,0.12);
        }
        @media (max-width: 767px) {
          section#projects { padding: 40px 16px; }
        }
      `}</style>
    </section>
  );
}
