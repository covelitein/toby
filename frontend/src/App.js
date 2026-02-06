import React, { useState, useEffect } from "react";
import "@fontsource/fira-code/400.css";
import "@fontsource/fira-code/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./App.css";

import Navbar from "./components/portfolio/Navbar";
import Hero from "./components/portfolio/Hero";
import About from "./components/portfolio/About";
import Skills from "./components/portfolio/Skills";
import Projects from "./components/portfolio/Projects";
import Timeline from "./components/portfolio/Timeline";
import CaseStudies from "./components/portfolio/CaseStudies";
import Testimonials from "./components/portfolio/Testimonials";
import Contact from "./components/portfolio/Contact";
import Footer from "./components/portfolio/Footer";
import CommandPalette from "./components/portfolio/CommandPalette";
import MatrixRain from "./components/portfolio/animations/MatrixRain";

function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [showMatrix, setShowMatrix] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Open command palette with Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Handle reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      document.documentElement.style.setProperty("--animation-duration", "0.01ms");
      setShowMatrix(false);
    }

    const handleChange = (e) => {
      setShowMatrix(!e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Matrix Rain Background */}
      {showMatrix && <MatrixRain opacity={0.02} />}

      {/* Navigation */}
      <Navbar onCommandPaletteOpen={() => setIsCommandPaletteOpen(true)} />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <CaseStudies />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />
    </div>
  );
}

export default App;
