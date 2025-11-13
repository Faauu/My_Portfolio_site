// src/components/About.jsx
import React from "react";

export default function About() {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 1100,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Section Title */}
        <h2
          style={{
            fontSize: "2.2rem",
            fontWeight: 800,
            textAlign: "center",
            marginBottom: "10px",
            background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          About Me
        </h2>

        {/* Intro */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--muted)",
            textAlign: "center",
            maxWidth: 850,
            margin: "0 auto 20px",
            lineHeight: 1.6,
          }}
        >
          Hi, I’m <strong style={{ color: "var(--accent-end)" }}>Muppire Ganesh</strong>, an
          aspiring software developer currently pursuing my{" "}
          <strong>Master of Computer Applications (MCA)</strong> at{" "}
          <strong>VEMU Institute of Technology, Chittoor (2025–2027)</strong>. I
          completed my <strong>Bachelor of Computer Applications (BCA)</strong> from{" "}
          <strong>Vijayam Science and Arts Degree College (2024)</strong>, where I built
          a strong foundation in computer science and discovered my passion for
          technology.
        </p>

        {/* Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            marginTop: 10,
          }}
        >
          {/* Education / Certifications */}
          <div
            style={{
              background: "var(--card)",
              borderRadius: "var(--radius-md)",
              padding: "24px",
              boxShadow: "var(--shadow-sm)",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
          >
            <h3
              style={{
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "var(--accent-end)",
                marginBottom: "10px",
              }}
            >
              🎓 Education & Learning
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                color: "var(--text)",
              }}
            >
              <li>
                <strong>BCA</strong> — Vijayam Science and Arts Degree College (2024)
              </li>
              <li>
                <strong>MCA</strong> — VEMU Institute of Technology, Chittoor (2025–2027)
              </li>
              <li>
                <strong>Google Cybersecurity Professional Certificate</strong> (Completed)
              </li>
              <li>
                <strong>Preparing:</strong> Microsoft AZ-900 & SC-900 Certifications
              </li>
            </ul>
          </div>

          {/* Career Goals */}
          <div
            style={{
              background: "var(--card)",
              borderRadius: "var(--radius-md)",
              padding: "24px",
              boxShadow: "var(--shadow-sm)",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
          >
            <h3
              style={{
                fontWeight: 700,
                fontSize: "1.2rem",
                color: "var(--accent-end)",
                marginBottom: "10px",
              }}
            >
              🚀 Career Interests
            </h3>
            <p
              style={{
                lineHeight: 1.6,
                color: "var(--text)",
                marginBottom: 12,
              }}
            >
              I’m passionate about exploring the world of technology — from
              software development to cybersecurity and cloud computing. My
              long-term goal is to become a <strong>software engineer</strong> or{" "}
              <strong>cybersecurity specialist</strong>, combining both coding and
              security knowledge to build reliable, secure digital systems.
            </p>
            <ul
              style={{
                listStyle: "disc",
                marginLeft: "20px",
                color: "var(--text)",
                lineHeight: 1.6,
              }}
            >
              <li>Learning programming and IT fundamentals</li>
              <li>Exploring cloud computing and network security</li>
              <li>Building hands-on skills through projects & labs</li>
              <li>Preparing for real-world software roles</li>
            </ul>
          </div>
        </div>

        {/* Personal Line */}
        <p
          style={{
            textAlign: "center",
            maxWidth: 750,
            margin: "40px auto 0",
            fontSize: "1rem",
            color: "var(--muted)",
            lineHeight: 1.6,
          }}
        >
          🌱 I may be at the beginning of my journey, but I’m constantly learning,
          practicing, and growing every day. My curiosity and consistency drive me to
          become a better developer and IT professional with every step.
        </p>
      </div>
    </section>
  );
}
