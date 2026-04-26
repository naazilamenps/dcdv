import React from "react";
import { Sparkles, Layers, PenTool, Users } from "lucide-react";

const skills = [
  { icon: PenTool, label: "UI / Visual Design" },
  { icon: Users, label: "User Research" },
  { icon: Layers, label: "Design Systems" },
  { icon: Sparkles, label: "Motion & Prototyping" },
];

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <div className="about-copy">
          <span className="frame-label">FRAME 04</span>
          <h2>
            ABOUT THE
            <br />
            DESIGNER
          </h2>
          <span className="accent-line" />
          <p>
            I&apos;m a UI/UX designer who loves turning complex problems into
            clear, joyful experiences — brick by brick. With 5+ years across
            consumer apps, dashboards and design systems, every project is an
            exhibit I build with intent.
          </p>
          <p className="muted">
            Currently exploring AI-assisted product design and motion-led
            storytelling.
          </p>
        </div>

        <div id="skills" className="skills-grid">
          {skills.map((s) => (
            <div key={s.label} className="skill-card">
              <span className="skill-icon">
                <s.icon size={20} />
              </span>
              <span className="skill-label">{s.label}</span>
              <span className="skill-studs" aria-hidden="true">
                <i /> <i /> <i /> <i />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
