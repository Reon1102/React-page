import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";

const BG_COLORS = ["#FFF9E6", "#EAF4FF", "#EDF9F0", "#FFF0F5"];

export default function Culture() {
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.culture;

  return (
    <section className="section" id="culture" ref={ref}>
      <div className="container">

        {/* ── Section heading ── */}
        <div className="culture-heading">
          <h2 className="culture-main-title">{c.title}</h2>
          <div className="culture-title-bar" />
          {c.subtitle && <p className="culture-subtitle">{c.subtitle}</p>}
        </div>

        {/* ── Value cards row ── */}
        <div className="culture-values">
          {c.items.map((item, i) => (
            <div key={i} className={`culture-value-card reveal reveal-delay-${i + 1}`}>
              <div className="culture-value-img-wrap" style={{ background: BG_COLORS[i % BG_COLORS.length] }}>
                <img src={item.img} alt={item.title} className="culture-value-img" />
              </div>
              <h3 className="culture-value-title">{item.title}</h3>
              <p className="culture-value-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Daily life grid ── */}
        {c.daily?.length > 0 && (
          <div className="culture-daily">
            <h3 className="culture-daily-title">{c.dailyTitle}</h3>
            <div className="culture-daily-grid">
              {c.daily.map((src, i) => (
                <div key={i} className="culture-daily-cell">
                  <img src={src} alt="" className="culture-daily-img" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
