import { Link } from "react-router-dom";
import { homeI18n } from "../data/homeI18n.js";
import { useLanguage } from "../i18n/useLanguage.js";

// Four evidence cards for one method: deterministic gates, verifiable
// evaluation, human-in-the-loop. Each card states what was built, the hard
// part, and one checkable result.
function Card({ item }) {
  const body = (
    <>
      <small>{item.kind}</small>
      <h3>{item.title}</h3>
      <p>{item.claim}</p>
      <p>{item.hard}</p>
      <p className="highlight-result">{item.result}</p>
      <span className="text-link">
        {item.cta}{(item.href || item.to) && <b> ↗</b>}
      </span>
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        className="highlight-card"
        target="_blank"
        rel="noopener noreferrer"
      >
        {body}
      </a>
    );
  }
  if (item.to) {
    return (
      <Link to={item.to} className="highlight-card">
        {body}
      </Link>
    );
  }
  return <div className="highlight-card">{body}</div>;
}

function HighlightCards() {
  const { lang } = useLanguage();
  const c = (homeI18n[lang] ?? homeI18n.en).highlights;

  return (
    <section className="section-wrap highlights">
      <div className="section-heading">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2>{c.titleA}<br /><span>{c.titleB}</span></h2>
      </div>
      <div className="highlight-grid">
        {c.cards.map((item) => (
          <Card item={item} key={item.title} />
        ))}
      </div>
    </section>
  );
}

export default HighlightCards;
