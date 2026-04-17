import { useEffect, useState } from "react";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pj-modal-backdrop" onClick={onClose}>
      <div className="pj-modal" onClick={(e) => e.stopPropagation()}>
        <button className="pj-modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="pj-modal-image" />
        <div className="pj-modal-body">
          <span className="pj-modal-tag">{project.tag}</span>
          <h2 className="pj-modal-title">{project.title}</h2>
          <p className="pj-modal-desc">{project.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioDetail({ item, onClose }) {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  if (!item) return null;

  return (
    <>
      <div className="pd-overlay">
        <div className="pd-page">

          <div className="pd-header">
            <button className="pd-back" onClick={onClose}>← 制作実績に戻る</button>
          </div>

          <div className="pd-hero">
            <div className="pd-hero-icon">{item.emoji}</div>
            <div>
              <h1 className="pd-hero-title">{item.title}</h1>
              <p className="pd-hero-desc">{item.desc}</p>
            </div>
          </div>

          <div className="pd-grid">
            {(item.projects || []).map((project, i) => (
              <div
                key={i}
                className="pd-card"
                onClick={() => setActiveProject(project)}
              >
                <div className="pd-card-image" />
                <div className="pd-card-body">
                  <span className="pd-card-tag">{project.tag}</span>
                  <h3 className="pd-card-title">{project.title}</h3>
                  <p className="pd-card-desc">{project.desc}</p>
                  <span className="pd-card-link">詳細を見る →</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}
