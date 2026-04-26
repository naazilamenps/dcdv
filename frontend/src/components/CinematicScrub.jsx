import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data/mock";

const VIDEO_SOURCES = [
  { src: "/media/lego_museum.webm", type: "video/webm" },
  { src: "/media/lego_museum.mp4", type: "video/mp4" },
];
const LAST_FRAME = "/media/lego_last_frame.jpg";

// Hotspots positioned over visible project frames in the LAST frame of the video.
// Coordinates are percentages of the displayed frame (left wall + right wall in perspective).
const HOTSPOTS = [
  // Left wall — closest to viewer to deepest
  { id: 0, side: "left",  left: "24.5%", top: "30%", width: "7.6%",  height: "30%" },
  { id: 1, side: "left",  left: "32.5%", top: "31%", width: "5.5%",  height: "24%" },
  { id: 2, side: "left",  left: "38.6%", top: "32%", width: "4.2%",  height: "20%" },
  // Right wall — deepest to closest
  { id: 3, side: "right", left: "57.6%", top: "32%", width: "4.2%",  height: "20%" },
  { id: 4, side: "right", left: "62.0%", top: "31%", width: "5.5%",  height: "24%" },
  { id: 5, side: "right", left: "68.0%", top: "30%", width: "7.8%",  height: "30%" },
];

const CinematicScrub = ({ onOpenProject }) => {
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
      // Map ONLY the first 65% of scroll to the video duration; the rest is
      // a still-frame hotspot reveal so the scene continues seamlessly.
      const videoP = Math.min(1, p / 0.65);
      const dur =
        isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 0;
      if (dur > 0) {
        targetTimeRef.current = Math.min(
          dur - 0.05,
          Math.max(0, videoP * dur)
        );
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

  // Video load lifecycle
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

  // Phase progress
  // 0  -> 0.65 : video scrub
  // 0.65 -> 0.78 : crossfade video -> still frame, hotspots begin to appear
  // 0.78 -> 1.00 : hotspots fully interactive
  const stillProgress = Math.max(0, Math.min(1, (progress - 0.62) / 0.18));
  const hotspotProgress = Math.max(0, Math.min(1, (progress - 0.7) / 0.18));
  const hotspotsActive = progress >= 0.78;

  return (
    <section id="home" ref={wrapperRef} className="scrub-wrapper">
      <div className="scrub-sticky">
        {/* Layer 1: scrubbing video (visible during the cinematic) */}
        <video
          ref={videoRef}
          className="scrub-video"
          muted
          playsInline
          preload="auto"
          style={{ opacity: 1 - stillProgress * 0.6 }}
        >
          {VIDEO_SOURCES.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>

        {/* Layer 2: still last frame — fades in as video ends, becomes the
            interactive base. Same composition, no jump. */}
        <img
          src={LAST_FRAME}
          alt=""
          aria-hidden="true"
          className="scrub-still"
          style={{ opacity: stillProgress }}
          draggable={false}
        />

        {!ready && (
          <div className="scrub-loading">
            <span className="scrub-loader-brick" />
          </div>
        )}

        {/* Soft vignette to anchor scene */}
        <div
          className="scrub-vignette"
          style={{ opacity: 0.7 + stillProgress * 0.15 }}
        />

        {/* Layer 3: interactive hotspots over the still frame */}
        <div
          className="scene-hotspots"
          style={{
            opacity: hotspotProgress,
            pointerEvents: hotspotsActive ? "auto" : "none",
          }}
          aria-hidden={!hotspotsActive}
        >
          {HOTSPOTS.map((h, i) => {
            const project = projects[i];
            if (!project) return null;
            // stagger appearance: each hotspot fades in slightly later
            const stagger = i * 0.06;
            const op = Math.max(
              0,
              Math.min(1, (hotspotProgress - stagger) / 0.25)
            );
            return (
              <button
                key={h.id}
                className={`scene-hotspot scene-hotspot-${h.side}`}
                style={{
                  left: h.left,
                  top: h.top,
                  width: h.width,
                  height: h.height,
                  opacity: op,
                  "--tone": project.tone,
                }}
                onClick={() => onOpenProject?.(project)}
                aria-label={`Open ${project.name} project`}
              >
                <span className="scene-hotspot-glow" />
                <span className="scene-hotspot-tag">
                  <strong>0{i + 1}</strong> {project.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Persistent minimal hint + progress bar */}
        <div className="scrub-bottom-hint">
          <div
            className="scrub-progress"
            style={{ "--p": `${Math.min(100, progress * 100)}%` }}
            aria-hidden="true"
          >
            <span />
          </div>
          <div
            className="scrub-bottom-inner"
            style={{
              opacity: hotspotProgress > 0.4 ? 0.5 : 1,
            }}
          >
            <span>
              {hotspotsActive
                ? "TAP A FRAME TO EXPLORE"
                : "SCROLL TO CONTINUE"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicScrub;
