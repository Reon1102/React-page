import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function News() {
  const ref = useReveal();
  const { tr } = useLang();
  const n = tr.news;

  return (
    <section className="section" id="news" ref={ref}>
      <div className="container">
        <SectionTitle title={n.title} />
        <div className="news-list">
          {n.items.map((item, i) => (
            <TiltCard key={i} className={`card news-card reveal reveal-delay-${Math.min(i + 1, 4)}`}>
              <div className="news-date">{item.date}</div>
              <span className="news-tag">{item.tag}</span>
              <div className="news-body">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
