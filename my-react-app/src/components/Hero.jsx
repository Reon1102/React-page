import { Logo } from "./Icons";
import { useLang } from "../i18n/LangContext";

export default function Hero() {
  const { tr } = useLang();
  const h = tr.hero;

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-circle c1" aria-hidden="true" />
      <div className="hero-bg-circle c2" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-logo-wrap hero-fade d1"><Logo size={120} /></div>
        <h1 className="hero-title hero-fade d2">OyaTSU</h1>
        <p className="hero-subtitle hero-fade d3">{h.subtitle}</p>
        <div className="hero-desc hero-fade d3">
          <span>{h.line1}</span>
          <span>{h.line2}</span>
        </div>
        <div className="hero-divider hero-fade d4">
          <span className="hero-divider-text">{h.tagline}</span>
        </div>
      </div>
    </section>
  );
}
