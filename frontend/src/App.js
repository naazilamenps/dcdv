import React, { useState, useCallback, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import EntryTransition from "./components/EntryTransition";
import GalleryWall from "./components/GalleryWall";
import ProjectModal from "./components/ProjectModal";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

function App() {
  const [openProject, setOpenProject] = useState(null);
  const [active, setActive] = useState("home");
  const [transProgress, setTransProgress] = useState(0);

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Detect transition section progress
  useEffect(() => {
    const onScroll = () => {
      const t = document.getElementById("transition");
      if (!t) return;
      const r = t.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when section bottom enters viewport, 1 when section top leaves top
      const total = r.height + vh;
      const passed = vh - r.top;
      const p = Math.min(1, Math.max(0, passed / total));
      setTransProgress(p);

      // Active section detection
      const sections = ["home", "about", "cases", "contact"];
      let current = "home";
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (!sec) continue;
        const sr = sec.getBoundingClientRect();
        if (sr.top <= 120 && sr.bottom > 120) {
          current = id;
          break;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="App">
      <Header active={active} onNavigate={handleNavigate} />
      <Hero onEnter={() => handleNavigate("transition")} />
      <EntryTransition progress={transProgress} />
      <GalleryWall onOpenProject={(p) => setOpenProject(p)} />
      <AboutSection />
      <ContactSection />
      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </div>
  );
}

export default App;
