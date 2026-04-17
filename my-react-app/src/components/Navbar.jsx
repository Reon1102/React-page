import { useState, useEffect, useRef } from "react";
import { Logo } from "./Icons";
import { useLang } from "../i18n/LangContext";

const langOptions = [
  { code: "JP", label: "日本語" },
  { code: "EN", label: "English" },
];

const navIds = ["portfolio","company","ceo","news","careers","culture","contact"];

export default function Navbar() {
  const { lang, setLang, tr } = useLang();
  const nav = tr.nav;

  const links = [
    { label: nav.portfolio, href: "#portfolio", id: "portfolio" },
    { label: nav.company,   href: "#company",   id: "company" },
    { label: nav.ceo,       href: "#ceo",       id: "ceo" },
    { label: nav.news,      href: "#news",       id: "news" },
    { label: nav.careers,   href: "#careers",   id: "careers" },
    { label: nav.culture,   href: "#culture",   id: "culture" },
    { label: nav.contact,   href: "#contact",   id: "contact" },
  ];

  const [open, setOpen]         = useState(false);
  const [activeId, setActiveId] = useState("portfolio");
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const clickedRef = useRef(false);
  const timerRef   = useRef(null);
  const langRef    = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (clickedRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { threshold: 0, rootMargin: "-30% 0px -60% 0px" }
    );
    navIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    setActiveId(id);
    clickedRef.current = true;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { clickedRef.current = false; }, 1000);
  };

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-logo">
          <Logo size={scrolled ? 30 : 38} />
          <div>
            <div className="logo-text-main">OyaTSU</div>
            <div className="logo-text-sub">{tr.hero.subtitle}</div>
          </div>
        </a>

        <nav className="navbar-nav">
          {links.map((l) => (
            <a key={l.id} href={l.href}
              className={activeId === l.id ? "active" : ""}
              onClick={() => handleClick(l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="navbar-lang-wrap" ref={langRef}>
          <button className="navbar-lang"
            onClick={() => setLangOpen((v) => !v)}
            aria-haspopup="listbox" aria-expanded={langOpen}
          >
            JP&nbsp;{lang}&nbsp;
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"
              style={{ display:"inline", verticalAlign:"middle", transition:"transform 0.2s",
                transform: langOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
              <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {langOpen && (
            <div className="lang-dropdown" role="listbox">
              {langOptions.map((l) => (
                <button key={l.code}
                  className={`lang-option${lang === l.code ? " lang-option--active" : ""}`}
                  role="option" aria-selected={lang === l.code}
                  onClick={() => { setLang(l.code); setLangOpen(false); }}
                >
                  <span className="lang-code">{l.code}</span>
                  <span className="lang-label">{l.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="navbar-hamburger" onClick={() => setOpen((v) => !v)} aria-label="menu">
          <span /><span /><span />
        </button>
      </div>

      <nav className={`navbar-mobile${open ? " open" : ""}`}>
        {links.map((l) => (
          <a key={l.id} href={l.href}
            className={activeId === l.id ? "active" : ""}
            onClick={() => { handleClick(l.id); setOpen(false); }}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
