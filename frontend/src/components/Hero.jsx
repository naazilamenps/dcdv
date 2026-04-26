import React from "react";
import { Mouse, ArrowDown } from "lucide-react";
import { assets, profile } from "../data/mock";

const Hero = ({ onEnter }) => {
  return (
    <section id="home" className="hero">
      <img
        src={assets.heroEntrance}
        alt="LEGO Design Museum entrance"
        className="hero-bg"
      />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-eyebrow">Welcome to my</p>
        <h1 className="hero-title">
          <span className="lego-word">LEGO</span>
          <span className="hero-museum">MUSEUM</span>
        </h1>
        <p className="hero-sub">
          {profile.tagline}
          <br />
          {profile.intro}
        </p>

        <button
          onClick={onEnter}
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

      <div className="hero-bottom-hint">
        <Mouse size={18} />
        <span>SCROLL DOWN TO ENTER THE MUSEUM</span>
      </div>
    </section>
  );
};

export default Hero;
