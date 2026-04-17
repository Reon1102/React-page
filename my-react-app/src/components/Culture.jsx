import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function Culture() {
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.culture;

  return (
    <section className="section" id="culture" ref={ref}>
      <div className="container">
        <SectionTitle title={c.title} />
        <div className="culture-row">
          {c.items.map((b, i) => (
            <div key={i} className={`culture-item reveal reveal-delay-${i + 1}`}>
              <TiltCard className={`culture-block ${b.cls}`}>
                <span className="culture-emoji">{b.emoji}</span>
              </TiltCard>
              <div className="culture-text">
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
