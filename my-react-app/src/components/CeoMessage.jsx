import SectionTitle from "./SectionTitle";
import useReveal from "./useReveal";
import { BuildingIcon, PinIcon, BriefcaseIcon } from "./Icons";
import { useLang } from "../i18n/LangContext";

const I = "public/image/OyaTSU合同会社 _ IT開発・Webアプリ・モバイルアプリ・AI開発_files";

export default function CeoMessage() {
  const ref = useReveal();
  const { tr } = useLang();
  const c = tr.ceo;

  return (
    <section className="section" id="ceo" ref={ref}>
      <div className="container">
        <SectionTitle title={c.title} />
        <div className="ceo-layout">
          <div className="card ceo-profile-card reveal">
            <div className="ceo-avatar">
              <img src={`${I}/IMG_6613.png`} alt={c.name} />
            </div>
            <div className="ceo-name">{c.name}</div>
            <div className="ceo-title">{c.role}</div>
            <div className="ceo-info-box">
              <div className="ceo-info-row"><BuildingIcon size={15} color="#6B7280" /><span>{c.info[0]}</span></div>
              <div className="ceo-info-row"><BriefcaseIcon size={15} color="#6B7280" /><span>{c.info[1]}</span></div>
            </div>
          </div>

          <div className="card ceo-message-card reveal reveal-delay-1">
            <div className="quote-svg quote-svg--open" aria-hidden="true">
              <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
                <path d="M0 36 C0 24 4 14 12 6 L18 10 C12 16 10 22 10 28 L10 36 Z" fill="#EAF1FF" />
                <path d="M26 36 C26 24 30 14 38 6 L44 10 C38 16 36 22 36 28 L36 36 Z" fill="#EAF1FF" />
              </svg>
            </div>
            <p className="ceo-message-text">
              {c.message.split("\n\n").map((para, i, arr) => (
                <span key={i}>{para}{i < arr.length - 1 && <><br /><br /></>}</span>
              ))}
            </p>
            <div className="quote-svg quote-svg--close" aria-hidden="true">
              <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
                <path d="M48 0 C48 12 44 22 36 30 L30 26 C36 20 38 14 38 8 L38 0 Z" fill="#EAF1FF" />
                <path d="M22 0 C22 12 18 22 10 30 L4 26 C10 20 12 14 12 8 L12 0 Z" fill="#EAF1FF" />
              </svg>
            </div>
          </div>
        </div>
        <div className="ceo-signature-external">{c.signature}</div>
      </div>
    </section>
  );
}
