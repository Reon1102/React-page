import { useState } from "react";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import useReveal from "./useReveal";
import { useLang } from "../i18n/LangContext";
import PortfolioDetail from "./PortfolioDetail";

export default function Portfolio() {
  const ref = useReveal();
  const { tr } = useLang();
  const p = tr.portfolio;
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <section className="section" id="portfolio" ref={ref}>
        <div className="container">
          <SectionTitle title={p.title} subtitle={p.subtitle} />
          <div className="grid-3 portfolio-grid">
            {p.items.map((item, i) => (
              <TiltCard
                key={i}
                className={`card portfolio-card reveal reveal-delay-${i + 1}`}
                onClick={() => setSelectedItem(item)}
              >
                <span className="badge">{p.badge}</span>
                <div className="card-icon">
                  <span className="card-emoji floating-icon">{item.emoji}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <PortfolioDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  );
}
