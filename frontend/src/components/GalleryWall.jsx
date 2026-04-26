import React, { useEffect, useRef, useState } from "react";
import { ChevronRight, Mouse, ArrowDown, Landmark } from "lucide-react";
import { projects, assets } from "../data/mock";

/**
 * GalleryWall
 *  - Pinned via sticky positioning while wrapper section scrolls vertically.
 *  - Vertical scroll progress maps to translateX of the wall (mobile = stacked cards).
 */
const GalleryWall = ({ onOpenProject }) => {
  const wrapperRef = useRef(null);
  const stickyRef = useRef(null);
  const wallRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0 -> 1
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const handle = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(
        Math.max(0, -rect.top),
        Math.max(1, total)
      );
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      const idx = Math.min(
        projects.length - 1,
        Math.max(0, Math.round(p * (projects.length - 1)))
      );
      setActiveIdx(idx);
    };
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, [isMobile]);

  // Compute X offset. Wall image is wider than viewport. We translate it left as we scroll.
  // Wall reference image dims natural aspect ~ panoramic. We render at fixed height = viewport.
  // We assume the wall content (frames) spans ~70% of image width starting from ~24%.
  const translatePct = -progress * 55; // moves wall left up to 55% of its width

  if (isMobile) {
    return (
      <section id="cases" className="gallery-mobile">
        <div className="gallery-mobile-head">
          <span className="frame-label">FRAME 03</span>
          <h2>FIRST WALL</h2>
          <span className="accent-line" />
          <p>Each exhibit represents a project I&apos;ve worked on with purpose and impact.</p>
        </div>
        <div className="gallery-mobile-grid">
          {projects.map((p) => (
            <button
              key={p.id}
              className="mobile-card"
              onClick={() => onOpenProject(p)}
              style={{ "--tone": p.tone }}
            >
              <div className="mobile-card-num">{p.id}</div>
              <div className="mobile-card-art" />
              <div className="mobile-card-body">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="cases"
      ref={wrapperRef}
      className="gallery-wrapper"
      style={{ height: `${100 * (projects.length * 0.6 + 1)}vh` }}
    >
      <div ref={stickyRef} className="gallery-sticky">
        <div className="gallery-sidebar">
          <span className="frame-label">FRAME 03</span>
          <h2>
            FIRST WALL
            <span className="sub">SINGLE FOCUS</span>
          </h2>
          <span className="accent-line" />
          <p>
            Each exhibit represents
            <br />a project I&apos;ve worked on
            <br />
            with purpose and impact.
          </p>
          <div className="scroll-mini gallery-scroll-hint">
            <Mouse size={16} />
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </div>
        </div>

        <div className="gallery-stage">
          <div
            ref={wallRef}
            className="gallery-wall"
            style={{ transform: `translate3d(${translatePct}%, 0, 0)` }}
          >
            <img
              src={assets.galleryWall}
              alt="LEGO museum gallery wall with 6 framed projects"
              className="wall-image"
              draggable={false}
            />

            {/* Hotspots positioned over each frame in the source image */}
            <div className="hotspots">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  className={`hotspot hotspot-${i + 1} ${
                    i === activeIdx ? "is-active" : "is-dim"
                  }`}
                  onClick={() => onOpenProject(p)}
                  aria-label={`Open ${p.name} project`}
                  style={{ "--tone": p.tone }}
                >
                  <span className="hotspot-glow" />
                  <span className="hotspot-tag">
                    <strong>{p.id}</strong> {p.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            className="next-arrow"
            aria-label="Next exhibit"
            onClick={() => {
              const nextIdx = Math.min(projects.length - 1, activeIdx + 1);
              const targetP = nextIdx / (projects.length - 1);
              const el = wrapperRef.current;
              if (!el) return;
              const total = el.offsetHeight - window.innerHeight;
              const top = el.offsetTop + targetP * total;
              window.scrollTo({ top, behavior: "smooth" });
            }}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Bottom progress dock */}
      <div className="gallery-dock">
        <div className="dock-left">
          <Mouse size={16} />
          <div>
            <span className="dock-l1">SCROLL DOWN</span>
            <span className="dock-l2">TO EXPLORE THE EXHIBITS</span>
          </div>
        </div>
        <div className="dock-progress">
          <div className="dock-track">
            {projects.map((_, i) => (
              <span
                key={i}
                className={`dock-dot ${i <= activeIdx ? "on" : ""}`}
              />
            ))}
            <span className="dock-museum">
              <Landmark size={18} />
            </span>
            {projects.map((_, i) => (
              <span key={`r-${i}`} className="dock-dot" />
            ))}
          </div>
        </div>
        <div className="dock-right">
          <span>LET&apos;S CONNECT</span>
          <div className="dock-socials">
            <a href="#" aria-label="Behance">Bē</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">◎</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryWall;
