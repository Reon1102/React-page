import { useEffect, useState, useRef, useCallback } from "react";

/* ── Card image area: 1 img = full width, 2 imgs = side by side ── */
function CardImages({ imgs, img, title }) {
  const images = imgs ?? (img ? [img] : []);
  if (images.length === 0) return <div className="pd-card-image" />;
  return (
    <div className="pd-card-image">
      {images.map((src, i) => (
        <img key={i} src={src} alt={title || ""} />
      ))}
    </div>
  );
}

/* ── Modal slider: one image at a time, manual nav ─────────────── */
function ModalSlider({ imgs, img, title }) {
  const images = imgs ?? (img ? [img] : []);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(null);
  const [animating, setAnimating] = useState(false);

  const go = useCallback((next, direction) => {
    if (animating || images.length < 2) return;
    setDir(direction);
    setAnimating(true);
    setTimeout(() => { setIdx(next); setAnimating(false); setDir(null); }, 320);
  }, [animating, images.length]);

  const prev = (e) => { e.stopPropagation(); go((idx - 1 + images.length) % images.length, "right"); };
  const next = (e) => { e.stopPropagation(); go((idx + 1) % images.length, "left"); };

  if (images.length === 0) return <div className="pj-modal-image" />;

  return (
    <div className="pj-modal-image">
      <div className={`ms-track${dir ? ` ms-track--${dir}` : ""}`}>
        <img src={images[idx]} alt={title || ""} className="ms-img" draggable={false} />
      </div>
      {images.length > 1 && (
        <>
          <button className="ms-btn ms-btn--prev" onClick={prev} aria-label="Previous">‹</button>
          <button className="ms-btn ms-btn--next" onClick={next} aria-label="Next">›</button>
          <div className="ms-dots">
            {images.map((_, i) => (
              <span key={i}
                className={`ms-dot${i === idx ? " ms-dot--active" : ""}`}
                onClick={(e) => { e.stopPropagation(); go(i, i > idx ? "left" : "right"); }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ── Modal ───────────────────────────────────────────────────────── */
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
        <ModalSlider imgs={project.imgs} img={project.img} title={project.title} />
        <div className="pj-modal-body">
          <span className="pj-modal-tag">{project.tag}</span>
          <h2 className="pj-modal-title">{project.title}</h2>
          <p className="pj-modal-desc">{project.desc}</p>
          {project.features?.length > 0 && (
            <>
              <p className="pj-modal-features-label">Key Features</p>
              <div className="pj-modal-features">
                {project.features.map((f, i) => (
                  <span key={i} className="pj-modal-feature-pill">
                    <span className="pj-modal-feature-dot" />{f}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Loader ──────────────────────────────────────────────────────── */
function ModalLoader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="pj-modal-backdrop">
      <div className="pj-modal-loader">
        <svg className="pj-spinner" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="14" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="18" cy="18" r="14" stroke="#4F7EF7" strokeWidth="2"
            strokeLinecap="round" strokeDasharray="22 66" strokeDashoffset="0" />
          <circle cx="18" cy="4" r="2" fill="#4F7EF7" />
        </svg>
      </div>
    </div>
  );
}

/* ── Main ────────────────────────────────────────────────────────── */
export default function PortfolioDetail({ item, onClose }) {
  const [activeProject, setActiveProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const pendingProject = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleCardClick = (project) => { pendingProject.current = project; setLoading(true); };
  const handleLoaderDone = () => { setLoading(false); setActiveProject(pendingProject.current); };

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
              <div key={i} className="pd-card" onClick={() => handleCardClick(project)}>
                <CardImages imgs={project.imgs} img={project.img} title={project.title} />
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
      {loading && <ModalLoader onDone={handleLoaderDone} />}
      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}
