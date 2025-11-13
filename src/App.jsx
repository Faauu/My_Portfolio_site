// src/App.jsx
import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer"; // ✅ Added footer import
import "./styles/variable.css";
import "./styles/global.css";
import ContactForm from "./components/ContactForm";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  // Apply data-theme attribute so CSS can react
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      {/* Main content wrapper */}
      <div className="app-root">
        <Navbar theme={theme} setTheme={setTheme} />
        <Hero />
        <About />
        <Education/>
        <Projects />
        <Skills/>
        <ContactForm/>
      </div>

      {/* ✅ Footer placed outside main content */}
      <Footer />
    </>
  );
}
