// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";

export default function Navbar({ theme, setTheme }) {
  const links = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#connect", label: "Connect" },
  ];

  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeLink, setActiveLink] = useState(() => window.location.hash || links[0].href);
  const menuRef = useRef(null);

  const toggleMenu = () => setOpen((o) => !o);
  const closeMenu = () => setOpen(false);
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // detect mobile (<768px)
  useEffect(() => {
    function updateSize() {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setOpen(false);
    }
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // sync active link with hash changes (so anchors & refresh keep state)
  useEffect(() => {
    function onHashChange() {
      setActiveLink(window.location.hash || links[0].href);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Close on outside click or Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    function onDocClick(e) {
      if (open && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDocClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDocClick);
    };
  }, [open]);

  // Sidebar theme background & text color logic (kept inline to rely on current JS theme)
  const sidebarBg =
    theme === "light"
      ? "linear-gradient(180deg,#3b0a57 0%, #0047ab 100%)" // deepest purple -> blue
      : "linear-gradient(180deg,#f7f8fb 0%, #eef1f7 100%)"; // light neutral for dark theme

  const sidebarTextColor = theme === "light" ? "#ffffff" : "#0b1020";

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 200 }}>
      <nav
        className="container"
        aria-label="Main navigation"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 0",
        }}
      >
        {/* Brand */}
        <div className="header-row" style={{ alignItems: "center", display: "flex", gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(90deg,var(--accent-start),var(--accent-end))",
              color: "#fff",
              fontWeight: 800,
              fontSize: 18,
            }}
          >
            M
          </div>

          <div>
            <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>Mupprie Ganesh</div>
            <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Portfolio</div>
          </div>
        </div>

        {/* Links + actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Desktop links */}
          <div className="hide-sm" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setActiveLink(l.href)}
                className={`nav-link ${activeLink === l.href ? "active" : ""}`}
                aria-current={activeLink === l.href ? "page" : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Theme Toggle (Font Awesome icons) */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="btn"
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              fontWeight: 600,
              background: "var(--card)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
          >
            {theme === "dark" ? (
              <>
                <i className="fas fa-sun" style={{ color: "#facc15", fontSize: "1.15rem" }} />
                <span style={{ color: "var(--text)" }}>Light Mode</span>
              </>
            ) : (
              <>
                <i className="fas fa-moon" style={{ color: "#6b21a8", fontSize: "1.15rem" }} />
                <span style={{ color: "var(--text)" }}>Dark Mode</span>
              </>
            )}
          </button>

          {/* Mobile menu icon */}
          <button
            onClick={toggleMenu}
            aria-controls="main-menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="icon-btn show-sm"
            style={{
              background: "transparent",
              border: "none",
              fontSize: 24,
              cursor: "pointer",
              color: "var(--text)",
            }}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Overlay when sidebar open */}
      {isMobile && open && (
        <div
          onClick={closeMenu}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(2px)",
            zIndex: 199,
          }}
        />
      )}

      {/* Mobile sidebar */}
      {isMobile && (
        <aside
          ref={menuRef}
          id="main-menu"
          style={{
            position: "fixed",
            top: 0,
            right: open ? 0 : "-280px",
            width: "260px",
            height: "100vh",
            background: sidebarBg,
            color: sidebarTextColor,
            boxShadow: "0 0 18px rgba(0,0,0,0.25)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            transition: "right 0.32s cubic-bezier(.2,.9,.3,1)",
            zIndex: 200,
            WebkitTapHighlightColor: "transparent",
          }}
          aria-hidden={!open}
        >
          <h3 style={{
            fontWeight: 700,
            color: theme === "light" ? "rgba(255,255,255,0.95)" : "#0b1020",
            marginBottom: 12,
          }}>
            Menu
          </h3>

          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => {
                setActiveLink(l.href);
                closeMenu();
              }}
              className={`nav-link ${activeLink === l.href ? "active" : ""}`}
              aria-current={activeLink === l.href ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}

          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
            <a
              href="mailto:mupprieganeshchowdary@gmail.com"
              style={{
                background: theme === "light" ? "rgba(255,255,255,0.06)" : "var(--card)",
                borderRadius: 8,
                padding: "10px 12px",
                textDecoration: "none",
                fontWeight: 600,
                color: sidebarTextColor,
              }}
            >
              📧 Email Me
            </a>

            <a
              href="https://linkedin.com/in/mupprie-ganesh-chowdary-796355251"
              target="_blank"
              rel="noreferrer"
              style={{
                background: theme === "light" ? "rgba(255,255,255,0.12)" : "var(--accent-end)",
                color: "#fff",
                borderRadius: 8,
                padding: "10px 12px",
                textAlign: "center",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              🔗 LinkedIn
            </a>
          </div>
        </aside>
      )}
    </header>
  );
}
