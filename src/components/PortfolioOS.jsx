import { Link } from "react-router-dom";
import { homeI18n } from "../data/homeI18n.js";
import { useLanguage } from "../i18n/useLanguage.js";

// "Explore the Portfolio OS" — an orientation layer on the homepage.
//
// Five directional entry points that each map to a REAL route (Lab, two
// case studies, Resume, Thinking). This is wayfinding, not decoration: it
// answers "where can I verify X?" within the first screen of the site.
// Internal links only — nothing here fabricates a destination.
function PortfolioOS() {
  const { lang } = useLanguage();
  const c = (homeI18n[lang] ?? homeI18n.en).os;

  return (
    <section className="section-wrap portfolio-os" aria-labelledby="os-heading">
      <div className="section-heading">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="os-heading">{c.titleA}<br /><span>{c.titleB}</span></h2>
      </div>

      <p className="os-intro">{c.intro}</p>

      <ul className="os-grid">
        {c.rooms.map((room) => (
          <li className="os-cell" key={room.id}>
            <Link to={room.to} className="os-link">
              <span className="os-no">{room.id}</span>
              <h3 className="os-title">{room.title}</h3>
              <p className="os-blurb">{room.blurb}</p>
              <span className="text-link os-cta">{room.cta} <b>↗</b></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PortfolioOS;
