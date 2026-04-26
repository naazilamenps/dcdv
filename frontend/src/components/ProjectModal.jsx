import React, { useEffect } from "react";
import { X, ExternalLink, Lightbulb, User, Target } from "lucide-react";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} project details`}
        onClick={(e) => e.stopPropagation()}
        style={{ "--tone": project.tone }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-grid">
          <div className="modal-art">
            <div className="modal-art-frame">
              <div className="modal-art-screen">
                <span className="modal-art-num">{project.id}</span>
                <span className="modal-art-name">{project.name}</span>
                <span className="modal-art-summary">{project.summary}</span>
              </div>
            </div>
          </div>

          <div className="modal-body">
            <div className="modal-head">
              <span className="modal-num">{project.id}</span>
              <h3 className="modal-title">{project.name}</h3>
            </div>
            <p className="modal-summary">{project.summary}</p>

            <div className="modal-row">
              <span className="modal-icon"><Lightbulb size={16} /></span>
              <div>
                <span className="modal-label">THE PROBLEM</span>
                <p>{project.problem}</p>
              </div>
            </div>
            <div className="modal-row">
              <span className="modal-icon"><User size={16} /></span>
              <div>
                <span className="modal-label">MY ROLE</span>
                <p>{project.role}</p>
              </div>
            </div>
            <div className="modal-row">
              <span className="modal-icon"><Target size={16} /></span>
              <div>
                <span className="modal-label">THE IMPACT</span>
                <p>{project.impact}</p>
              </div>
            </div>

            <div className="modal-actions">
              <a href={project.figma} target="_blank" rel="noreferrer" className="btn-primary">
                Open in Figma <ExternalLink size={14} />
              </a>
              <a href={project.behance} target="_blank" rel="noreferrer" className="btn-ghost">
                View on Behance <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
