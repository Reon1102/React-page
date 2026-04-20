import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function VisionMissionSection() {
  const ref = useReveal();
  const { tr } = useLang();
  const v = tr.vision;

  return (
    <section className="section" ref={ref}>
      <div className="container">

        {/* Vision card — section title + all content INSIDE the card */}
        <div className="vision-wrapper reveal">
          <div className="card vision-card">
            <div className="vision-eye-wrap">
              <span className="vision-eye-icon floating-icon" aria-hidden="true">👁️</span>
            </div>
            <h2 className="vision-section-title">{v.sectionTitle}</h2>
            <div className="vision-section-underline" />
            <h3 className="vision-title-inside">{v.visionTitle}</h3>
            <div className="vision-sub">{v.visionSub}</div>
            <p className="vision-body">{v.visionBody}</p>
            {v.visionHighlight && (
              <p className="vision-highlight">{v.visionHighlight}</p>
            )}
          </div>
        </div>

        {/* Mission card — title inside */}
        <div className="mission-card reveal">
          <div className="mission-deco mission-deco-tr" aria-hidden="true" />
          <div className="mission-deco mission-deco-bl" aria-hidden="true" />
          <div className="mission-icon-wrap">
            <span className="mission-emoji floating-icon">🎯</span>
          </div>
          <h3>{v.missionTitle}</h3>
          <div className="mission-sub">{v.missionSub}</div>
          <p>{v.missionBody}</p>
          <div className="mission-icons">
            {v.items.map(({ emoji, label }) => (
              <div className="mission-icon-item" key={label}>
                <div className="icon-circle">
                  <span className="mission-item-emoji">{emoji}</span>
                </div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
