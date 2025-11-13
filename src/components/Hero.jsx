// src/components/Hero.jsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * Hero component with:
 * - profile image fallback to gradient initial
 * - fade-in greeting + name
 * - typing effect for subtitle
 *
 * Props:
 * - profileSrc (string) optional URL for profile photo
 */
export default function Hero({ profileSrc = null }) {
  const name = "Mupprie Ganesh";

  // the full subtitle we will type out
  const fullSubtitle = "Aspiring Software Developer | MCA Student | Learning Cloud & Cybersecurity";

  // typing state
  const [typed, setTyped] = useState("");
  const [cursorOn, setCursorOn] = useState(true);

  // use a stable typing speed and delay
  const typingSpeed = 28; // ms per character
  const typingStartDelay = 350; // ms before typing starts
  const cursorBlinkInterval = 500;

  useEffect(() => {
    let mounted = true;
    let idx = 0;
    const startTimer = setTimeout(() => {
      function step() {
        if (!mounted) return;
        if (idx <= fullSubtitle.length) {
          setTyped(fullSubtitle.slice(0, idx));
          idx += 1;
          setTimeout(step, typingSpeed);
        }
      }
      step();
    }, typingStartDelay);

    return () => {
      mounted = false;
      clearTimeout(startTimer);
    };
  }, [fullSubtitle]);

  // blinking cursor
  useEffect(() => {
    const t = setInterval(() => setCursorOn((s) => !s), cursorBlinkInterval);
    return () => clearInterval(t);
  }, []);

  // small animation delays so things fade in nicely
  const fadeDelay = useMemo(() => ({ greeting: 80, name: 260, subtitle: 460, ctas: 680 }), []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "calc(100vh - var(--nav-height))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "48px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      {/* small style block for keyframes & cursor */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-fade {
          opacity: 0;
          animation: fadeUp 520ms ease forwards;
        }
        .hero-profile {
          width: 120px;
          height: 120px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          transition: transform 420ms ease;
        }
        .hero-profile:hover { transform: translateY(-4px) scale(1.02); }
        .hero-cursor {
          display: inline-block;
          width: 10px;
          margin-left: 6px;
          vertical-align: bottom;
          opacity: 1;
          transition: opacity 160ms linear;
        }
        .hero-cursor.hidden { opacity: 0; }
      `}</style>

      <div style={{ maxWidth: 980, width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          {/* Profile / initial */}
          <div
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.greeting}ms`,
              marginBottom: 6,
            }}
          >
            {profileSrc ? (
              <img
                src={profileSrc}
                alt={`${name} profile`}
                className="hero-profile"
                style={{
                  objectFit: "cover",
                  width: 120,
                  height: 120,
                  borderRadius: "999px",
                }}
              />
            ) : (
              <div
                className="hero-profile"
                style={{
                  background: "linear-gradient(135deg, var(--accent-start), var(--accent-end))",
                  color: "#fff",
                }}
                aria-hidden
              >
                <span style={{ fontWeight: 800, fontSize: "2rem" }}>{name.charAt(0)}</span>
              </div>
            )}
          </div>

          {/* Greeting */}
          <div
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.greeting}ms`,
            }}
          >
            <div style={{ color: "var(--muted)", fontWeight: 600 }}>Hi, I'm</div>
          </div>

          {/* Name */}
          <h1
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.name}ms`,
              margin: "6px 0 6px",
              fontSize: "2.6rem",
              fontWeight: 800,
              lineHeight: 1.02,
              // gradient text
              background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {name}
          </h1>

          {/* Typing subtitle */}
          <div
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.subtitle}ms`,
              maxWidth: 820,
            }}
          >
            <h2
              style={{
                fontSize: "1.05rem",
                fontWeight: 600,
                margin: 0,
                color: "var(--muted)",
                minHeight: 28,
                whiteSpace: "pre-wrap",
              }}
              aria-live="polite"
            >
              {typed}
              <span
                className={`hero-cursor ${cursorOn ? "" : "hidden"}`}
                style={{
                  background: "var(--text)",
                  height: 18,
                  borderRadius: 3,
                  display: "inline-block",
                  width: 8,
                }}
                aria-hidden
              />
            </h2>
          </div>

          {/* CTAs */}
          <div
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.ctas}ms`,
              marginTop: 22,
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="#projects"
              className="btn btn-accent"
              style={{
                padding: "12px 20px",
                fontSize: "1rem",
                borderRadius: "var(--radius-md)",
                textDecoration: "none",
              }}
            >
              View My Work
            </a>
            <a
              href="tel:+919392677761"
              className="btn btn-ghost"
              style={{
                border: "1px solid rgba(0,0,0,0.08)",
                fontSize: "1rem",
                borderRadius: "var(--radius-md)",
                textDecoration: "none",
              }}
            >
              Contact Me
            </a>
          </div>

          {/* short bio */}
          <p
            className="hero-fade"
            style={{
              animationDelay: `${fadeDelay.ctas + 160}ms`,
              maxWidth: 780,
              marginTop: 26,
              color: "var(--muted)",
              fontSize: "1rem",
              lineHeight: 1.6,
            }}
          >
            I’m a motivated learner passionate about software development, cloud, and cybersecurity. 
            I’m currently improving my programming and 
            IT fundamentals while building real-world skills for my future career.
          </p>
        </div>
      </div>
    </section>
  );
}
