import { Logo } from "./Icons";
import { useLang } from "../i18n/LangContext";

export default function Footer() {
  const { tr } = useLang();
  const f = tr.footer;

  return (
    <footer className="footer">
      <div className="footer-logo">
        <Logo size={36} />
        <span className="footer-logo-name">OyaTSU</span>
      </div>
      <p className="footer-company">{f.company}</p>
      <p className="footer-desc">{f.desc}</p>
      <div className="footer-line" aria-hidden="true" />
      <p className="footer-copy">{f.copy}</p>
    </footer>
  );
}
