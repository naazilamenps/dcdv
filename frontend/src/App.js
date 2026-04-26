import React, { useState, useCallback, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import CinematicScrub from "./components/CinematicScrub";
import GalleryWall from "./components/GalleryWall";
import ProjectModal from "./components/ProjectModal";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

function App() {
  const [openProject, setOpenProject] = useState(null);
  const [active, setActive] = useState("home");

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Active section detection
  useEffect(() => {
    const onScroll = () => {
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
      <CinematicScrub onEnter={() => handleNavigate("cases")} />
      <GalleryWall onOpenProject={(p) => setOpenProject(p)} />
      <AboutSection />
      <ContactSection />
      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </div>
  );
}

export default App;
