import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function Services() {
  const ref = useReveal();
  const { tr } = useLang();
  const s = tr.services;

  return (
    <section className="section" id="services" ref={ref}>
      <div className="container">
        <SectionTitle title={s.title} />
        <div className="grid-3 services-grid">
          {s.items.map(({ emoji, title, desc }, i) => (
            <TiltCard key={i} className={`card service-card reveal reveal-delay-${i + 1}`}>
              <div className="card-icon">
                <span className="card-emoji floating-icon">{emoji}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
