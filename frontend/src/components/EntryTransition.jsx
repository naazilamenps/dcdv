import React from "react";
import { Mouse, ArrowDown } from "lucide-react";
import { assets } from "../data/mock";

const EntryTransition = ({ progress = 0 }) => {
  // progress 0 -> 1 controls door-opening / fade.
  const doorAngle = Math.min(1, Math.max(0, progress)) * 92;
  const zoom = 1 + Math.min(1, progress) * 0.18;
  const innerOpacity = Math.min(1, progress * 1.4);

  return (
    <section id="transition" className="transition-section">
      <div
        className="transition-stage"
        style={{
          transform: `scale(${zoom})`,
        }}
      >
        <img
          src={assets.heroEntrance}
          alt="Approaching museum doors"
          className="transition-bg"
        />
        <div className="transition-vignette" />
        <div
          className="transition-inner-glow"
          style={{ opacity: innerOpacity }}
        />
        {/* faux door panels */}
        <div
          className="door door-left"
          style={{ transform: `perspective(1200px) rotateY(${-doorAngle}deg)` }}
        />
        <div
          className="door door-right"
          style={{ transform: `perspective(1200px) rotateY(${doorAngle}deg)` }}
        />
      </div>

      <div className="transition-copy">
        <span className="frame-label">FRAME 02</span>
        <h2>
          ENTRY
          <br />
          TRANSITION
        </h2>
        <span className="accent-line" />
        <p>
          The door opens.
          <br />
          A new experience begins.
        </p>
        <div className="scroll-mini">
          <Mouse size={16} />
          <span>SCROLL TO ENTER</span>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  );
};

export default EntryTransition;
