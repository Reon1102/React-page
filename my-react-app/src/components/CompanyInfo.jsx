import SectionTitle from "./SectionTitle";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

export default function CompanyInfo() {
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.company;

  return (
    <section className="section" id="company" ref={ref}>
      <div className="container">
        <SectionTitle title={c.title} />
        <div className="card company-card reveal">
          {c.rows.map(([label, value]) => (
            <div className="company-row" key={label}>
              <div className="company-label">{label}</div>
              <div className="company-value">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
