import React, { useEffect, useRef, useState } from "react";
import { Mouse, ArrowDown } from "lucide-react";

const VIDEO_SOURCES = [
  { src: "/media/lego_museum.webm", type: "video/webm" },
  { src: "/media/lego_museum.mp4", type: "video/mp4" },
];

const CinematicScrub = ({ onEnter }) => {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const targetTimeRef = useRef(0);
  const rafRef = useRef(null);

  // Map scroll position to video.currentTime
  useEffect(() => {
    const onScroll = () => {
      const wrap = wrapperRef.current;
      const vid = videoRef.current;
      if (!wrap || !vid) return;
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(0, -rect.top), Math.max(1, total));
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      const dur =
        isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
      if (dur > 0) {
        targetTimeRef.current = Math.min(dur - 0.05, Math.max(0, p * dur));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Smooth currentTime updates via rAF
  useEffect(() => {
    const tick = () => {
      const vid = videoRef.current;
      if (vid && !isNaN(vid.duration) && vid.readyState >= 2) {
        const target = targetTimeRef.current;
        if (Math.abs((vid.currentTime || 0) - target) > 0.03) {
          try {
            vid.currentTime = target;
          } catch (e) {
            // ignore
          }
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Handle video load state
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    const onMeta = () => setReady(true);
    vid.addEventListener("loadedmetadata", onMeta);
    vid.addEventListener("canplay", onMeta);
    vid.addEventListener("loadeddata", onMeta);
    vid.muted = true;
    vid.playsInline = true;
    try {
      vid.load();
    } catch (e) {
      // ignore
    }
    return () => {
      vid.removeEventListener("loadedmetadata", onMeta);
      vid.removeEventListener("canplay", onMeta);
      vid.removeEventListener("loadeddata", onMeta);
    };
  }, []);

  // Overlay opacity windows (0-1 progress)
  const exteriorOpacity = Math.max(0, 1 - progress / 0.18);
  const transitionOpacity =
    progress > 0.18 && progress < 0.7
      ? Math.min(1, (progress - 0.18) / 0.1) *
        Math.min(1, (0.7 - progress) / 0.1)
      : 0;
  const interiorOpacity =
    progress > 0.72 ? Math.min(1, (progress - 0.72) / 0.12) : 0;

  return (
    <section id="home" ref={wrapperRef} className="scrub-wrapper">
      <div className="scrub-sticky">
        <video
          ref={videoRef}
          className="scrub-video"
          muted
          playsInline
          preload="auto"
        >
          {VIDEO_SOURCES.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>

        {!ready && (
          <div className="scrub-loading">
            <span className="scrub-loader-brick" />
            <span>Loading exhibit...</span>
          </div>
        )}

        <div className="scrub-vignette" />

        {/* SECTION 1 — Exterior (minimal — video already has the LEGO MUSEUM text) */}
        <div
          className="scrub-overlay overlay-exterior"
          style={{
            opacity: exteriorOpacity,
            pointerEvents: exteriorOpacity > 0.3 ? "auto" : "none",
          }}
        >
          <span className="frame-label">FRAME 01 · EXTERIOR</span>
          <h2 className="exterior-h2">
            STEP INSIDE
            <br /> THE EXHIBITION
          </h2>
          <span className="accent-line" />
          <p>
            A scroll-driven walkthrough of my work,
            <br /> framed like exhibits in a quiet gallery.
          </p>
          <button
            onClick={() => {
              const wrap = wrapperRef.current;
              if (!wrap) return;
              window.scrollTo({
                top:
                  wrap.offsetTop + wrap.offsetHeight - window.innerHeight,
                behavior: "smooth",
              });
            }}
            className="scroll-pill"
            aria-label="Scroll to enter the museum"
          >
            <span className="scroll-pill-brick" aria-hidden="true">
              <span /> <span /> <span /> <span />
            </span>
            <span className="scroll-pill-text">
              <strong>SCROLL TO ENTER</strong>
              <em>The exhibit awaits</em>
            </span>
            <ArrowDown size={16} className="scroll-pill-arrow" />
          </button>
        </div>

        {/* SECTION 2 — Transition */}
        <div
          className="scrub-overlay overlay-transition"
          style={{
            opacity: transitionOpacity,
            pointerEvents: transitionOpacity > 0.3 ? "auto" : "none",
          }}
        >
          <span className="frame-label">FRAME 02</span>
          <h2 className="transition-h2">
            ENTRY
            <br /> TRANSITION
          </h2>
          <span className="accent-line" />
          <p>The door opens. A new experience begins.</p>
        </div>

        {/* SECTION 3 — Interior reveal */}
        <div
          className="scrub-overlay overlay-interior"
          style={{
            opacity: interiorOpacity,
            pointerEvents: interiorOpacity > 0.3 ? "auto" : "none",
          }}
        >
          <span className="frame-label">FRAME 03</span>
          <h2 className="interior-h2">
            INSIDE
            <br /> THE GALLERY
          </h2>
          <span className="accent-line" />
          <p>Six exhibits await. Keep scrolling to explore.</p>
          <button onClick={onEnter} className="scroll-pill scroll-pill-warm">
            <span className="scroll-pill-brick" aria-hidden="true">
              <span /> <span /> <span /> <span />
            </span>
            <span className="scroll-pill-text">
              <strong>EXPLORE EXHIBITS</strong>
              <em>Begin the tour</em>
            </span>
            <ArrowDown size={16} className="scroll-pill-arrow" />
          </button>
        </div>

        {/* Persistent bottom hint + progress */}
        <div className="scrub-bottom-hint">
          <div className="scrub-bottom-inner">
            <Mouse size={16} />
            <span>SCROLL TO ENTER THE MUSEUM</span>
          </div>
          <div
            className="scrub-progress"
            style={{ "--p": `${Math.min(100, progress * 100)}%` }}
            aria-hidden="true"
          >
            <span />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicScrub;
