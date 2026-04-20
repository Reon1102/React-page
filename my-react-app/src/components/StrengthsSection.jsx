import SectionTitle from "./SectionTitle";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function StrengthsSection() {
  const ref = useReveal();
  const { tr } = useLang();
  const s = tr.strengths;

  return (
    <section className="section" id="strengths" ref={ref}>
      <div className="container">
        <SectionTitle title={s.title} />
        <div className="card strengths-card reveal">
          <p className="strengths-desc">
            {s.desc.split("\n").map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </p>
          <div className="pill-grid">
            {s.pills.map((p) => <div className="pill" key={p}>{p}</div>)}
          </div>
          <ul className="strengths-bullets">
            {s.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
