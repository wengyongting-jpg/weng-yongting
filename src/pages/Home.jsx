import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import RadialLiquid from "../components/RadialLiquid.jsx";
import PortfolioOS from "../components/PortfolioOS.jsx";
import HighlightCards from "../components/HighlightCards.jsx";
import { profile } from "../data/index.js";
import { homeI18n } from "../data/homeI18n.js";
import { useLanguage } from "../i18n/useLanguage.js";

// three.js is ~600KB and purely decorative; keep it out of the first bundle.
const ChromeObject = lazy(() => import("../components/ChromeObject.jsx"));

function Home() {
  const { lang } = useLanguage();
  const c = homeI18n[lang] ?? homeI18n.en;
  const { hero, contact } = c;

  return (
    <>
      <section id="top" className="hero">
        <div className="hero-copy reveal">
          <p className="eyebrow">{hero.pillars}</p>
          <h1>
            {hero.headline[0]}<br />
            {hero.headline[1]}<br />
            <span>{hero.headline[2]}</span><br />
            {hero.headline[3]}
          </h1>
          <p className="hero-lede">{hero.lede}</p>
          <p className="intro">{hero.intro}</p>
          <div className="hero-actions">
            <Link to="/work" className="button button-primary">{hero.viewWork} <b>↘</b></Link>
            <Link to="/about" className="button button-quiet">{hero.aboutMe} <b>↗</b></Link>
          </div>
        </div>
        <div className="hero-art" aria-label="Interactive liquid chrome artwork">
          <RadialLiquid />
          <Suspense fallback={null}>
            <ChromeObject />
          </Suspense>
          <p className="art-caption">{hero.captionA}<br />{hero.captionB}</p>
        </div>
        <p className="scroll-note">{hero.scroll} <span>↓</span></p>
      </section>

      <PortfolioOS />
      <HighlightCards />

      <section id="contact" className="contact section-wrap">
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2>{contact.title[0]}<br />{contact.title[1]}<br /><span>{contact.title[2]}</span></h2>
        <div className="contact-row">
          <p>{contact.body}</p>
          <div className="hero-actions">
            <Link to="/about" className="button button-primary">{contact.primary} <b>↗</b></Link>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button button-quiet">{contact.linkedin} <b>↗</b></a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
