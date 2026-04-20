import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function Careers() {
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.careers;

  return (
    <section className="section" id="careers" ref={ref}>
      <div className="container">
        <SectionTitle title={c.title} />
        <div className="grid-2">
          {c.items.map((job, i) => (
            <TiltCard key={i} className={`card career-card reveal reveal-delay-${Math.min(i + 1, 4)}`}>
              <h3>{job.title}</h3>
              <div className="career-tags">
                {job.tags.map((tag) => (
                  <span key={tag} className={`career-tag ${tag === "fullTime" ? "full-time" : tag === "contract" ? "contract" : "remote"}`}>
                    {c.tags[tag]}
                  </span>
                ))}
              </div>
              <p>{job.desc}</p>
              <a href="#contact" className="btn-blue">{c.cta}</a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
