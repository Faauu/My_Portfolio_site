// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id
        ="footer"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
        borderTop: "1px solid rgba(0,0,0,0.05)",
        padding: "50px 20px 20px",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      {/* -------- DESKTOP FULL CONTENT -------- */}
      <div
        className="hide-sm"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 28,
          marginBottom: 40,
          maxWidth: 1100,
          marginInline: "auto",
        }}
      >
        {/* About */}
        <div>
          <h4
            style={{
              fontWeight: 700,
              color: "var(--accent-end)",
              marginBottom: 12,
            }}
          >
            About Me
          </h4>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--muted)",
              lineHeight: 1.6,
            }}
          >
            A passionate learner and MCA student focused on software development
            and cybersecurity. Always exploring new technologies and building my
            foundation step by step toward becoming a professional developer.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              fontWeight: 700,
              color: "var(--accent-end)",
              marginBottom: 12,
            }}
          >
            Quick Links
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              color: "var(--text)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              fontSize: "0.95rem",
            }}
          >
            <li>
              <a href="#hero" style={{ textDecoration: "none", color: "var(--text)" }}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" style={{ textDecoration: "none", color: "var(--text)" }}>
                About
              </a>
            </li>
            <li>
              <a href="#education" style={{ textDecoration: "none", color: "var(--text)" }}>
                Education
              </a>
            </li>
            <li>
              <a href="#contact" style={{ textDecoration: "none", color: "var(--text)" }}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Technologies */}
        <div>
          <h4
            style={{
              fontWeight: 700,
              color: "var(--accent-end)",
              marginBottom: 12,
            }}
          >
            Technologies
          </h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Node.js",
              "Git",
              "Linux",
              "Azure",
            ].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "6px 10px",
                  borderRadius: 999,
                  background: "var(--card)",
                  fontSize: 13,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Learning Goals */}
        <div>
          <h4
            style={{
              fontWeight: 700,
              color: "var(--accent-end)",
              marginBottom: 12,
            }}
          >
            Learning Goals
          </h4>
          <ul
            style={{
              margin: 0,
              paddingLeft: 20,
              color: "var(--muted)",
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            <li>Complete Microsoft AZ-900 & SC-900 certifications</li>
            <li>Build small full-stack web projects</li>
            <li>Strengthen fundamentals in cybersecurity</li>
            <li>Gain internship experience in software development</li>
          </ul>
        </div>
      </div>

      {/* -------- MAIN FOOTER BOTTOM -------- */}
      <div
        className="container"
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Contact Info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontWeight: 600,
          }}
        >
          <a
            href="mailto:mupprieganeshchowdary@gmail.com"
            style={{
              textDecoration: "none",
              color: "var(--text)",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i className="fas fa-envelope" style={{ color: "var(--accent-end)" }} />
            mupprieganeshchowdary@gmail.com
          </a>

          <a
            href="https://linkedin.com/in/mupprie-ganesh-chowdary-796355251"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              color: "var(--text)",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i className="fab fa-linkedin" style={{ color: "var(--accent-end)" }} />
            linkedin.com/in/mupprie-ganesh-chowdary
          </a>

          <a
            href="tel:+919392677761"
            style={{
              textDecoration: "none",
              color: "var(--text)",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i className="fas fa-phone" style={{ color: "var(--accent-end)" }} />
            +91 93926 77761
          </a>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{
            background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
            color: "#fff",
            border: "none",
            borderRadius: 30,
            padding: "10px 18px",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "var(--shadow-sm)",
            transition: "transform 0.3s ease, opacity 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          ↑ Back to Top
        </button>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: 1,
            background: "var(--card)",
            marginTop: 20,
            opacity: 0.6,
          }}
        />

        {/* Copyright Section */}
        <div style={{ textAlign: "center", marginTop: 10 }}>
          <span
            style={{
              background:
                "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
            }}
          >
            © {year}
          </span>{" "}
          <span style={{ color: "var(--muted)" }}>Mupprie Ganesh</span>
          <div
            style={{
              color: "var(--muted)",
              fontSize: 13,
              marginTop: 6,
              opacity: 0.55,
            }}
          >
            tectwithpurpose
          </div>
        </div>
      </div>

      {/* -------- Inline CSS for responsive tweaks -------- */}
      <style>{`
        footer a:hover {
          opacity: 0.85;
          transform: translateY(-1px);
          transition: all 180ms ease;
        }
        footer button:hover {
          opacity: 0.92;
        }
        @media (max-width: 767px) {
          footer .hide-sm {
            display: none !important;
          }
        }
      `}</style>
    </footer>
  );
}
