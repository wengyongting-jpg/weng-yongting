import { useEffect, useState } from "react";
import { Outlet, Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data/index.js";
import { useLanguage } from "../i18n/useLanguage.js";

const NAV = [
  { to: "/about", label: { en: "ABOUT", zh: "关于" } },
  { to: "/work", label: { en: "PROJECTS", zh: "项目" } },
  { to: "/campus", label: { en: "CAMPUS", zh: "校园" } },
  { to: "/resume", label: { en: "RESUME", zh: "简历" } },
];

const AVAILABILITY = {
  en: "AVAILABLE FOR AI / DATA / FINANCE OPPORTUNITIES",
  zh: "开放 AI / 数据 / 财务机会",
};

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu and reset scroll on every route change.
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${isHome ? "on-dark" : ""}`}>
        <Link className="wordmark" to="/">{profile.wordmark}</Link>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to}>{n.label[lang]}</NavLink>
          ))}
        </nav>
        <div className="lang-switch" role="group" aria-label="Language / 语言">
          <button type="button" className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" className={lang === "zh" ? "is-active" : ""} onClick={() => setLang("zh")}>中</button>
        </div>
        <p className="availability"><i /> {AVAILABILITY[lang]}</p>
      </header>

      <main className="portfolio">
        <Outlet />
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.wordmark}</span>
        <span>{profile.focus}</span>
        <span className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="footer-link">GITHUB <b>↗</b></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">LINKEDIN <b>↗</b></a>
        </span>
      </footer>
    </>
  );
}

export default Layout;
