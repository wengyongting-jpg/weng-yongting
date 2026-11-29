import { useLanguage } from "../i18n/useLanguage.js";
import { resumeI18n } from "../data/resumeI18n.js";
import { profile } from "../data/index.js";

function Resume() {
  const { lang } = useLanguage();
  const c = resumeI18n[lang] ?? resumeI18n.en;

  return (
    <section className="section-wrap resume">
      <div className="resume-head">
        <div className="resume-head-main">
          <p className="eyebrow">{c.eyebrow}</p>
          <h1 className="resume-title">{c.roleLine}</h1>
          <p className="resume-chips">
            {c.chips.map((chip) => <span key={chip}>{chip}</span>)}
          </p>
          <p className="resume-headline">{c.headline}</p>
          <p className="resume-summary">{c.summary}</p>
          <p className="resume-note">{c.note}</p>
          <p className="resume-contact">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LINKEDIN <b>↗</b></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-link">GITHUB <b>↗</b></a>
            <a href={`mailto:${profile.email}`} className="text-link">EMAIL <b>↗</b></a>
          </p>
        </div>
        <p className="resume-print-row">
          <button className="button button-primary" type="button" onClick={() => window.print()}>{c.print} <b>↗</b></button>
        </p>
      </div>

      <div className="proof-strip">
        {c.proof.map((item, i) => (
          <div className="proof-cell" key={`proof-${i}`}>
            <strong className="proof-value">{item.value}</strong>
            <span className="proof-label">{item.label}</span>
            <small className="proof-note">{item.note}</small>
          </div>
        ))}
      </div>

      <h3 className="resume-subhead">{c.sections.work}</h3>
      <div className="resume-list">
        {c.projects.map((p, i) => (
          <article className="resume-entry" key={`proj-${i}`}>
            <div className="resume-entry-side">
              <span className="resume-year">{p.year}</span>
              <span className="resume-badge">{p.domain}</span>
              <span className="resume-badge is-role">{p.role}</span>
            </div>
            <div className="resume-entry-main">
              <p className="date-line">{p.meta}</p>
              <h4>{p.name}</h4>
              <ul className="achievements">
                {p.achievements.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
              {p.links?.length > 0 && (
                <p className="resume-links">
                  {p.links.map((lnk) => (
                    <a key={lnk.url} href={lnk.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {lnk.label} <b>↗</b>
                    </a>
                  ))}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <h3 className="resume-subhead">{c.sections.experience}</h3>
      <div className="resume-list">
        {c.experiences.map((e, i) => (
          <article className="resume-entry" key={`exp-${i}`}>
            <div className="resume-entry-side"><span className="resume-year">{e.year}</span></div>
            <div className="resume-entry-main">
              <p className="date-line">{e.date}</p>
              <h4>{e.company}</h4>
              <p className="resume-role">{e.role}</p>
              <ul className="achievements">
                {e.achievements.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h3 className="resume-subhead">{c.sections.skills}</h3>
      <div className="resume-skill-grid">
        {c.skills.map((g) => (
          <div className="resume-skill-group" key={g.label}>
            <small>{g.label}</small>
            <ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>

      <h3 className="resume-subhead">{c.sections.education}</h3>
      <div className="resume-metadata">
        <div>
          <small>{c.education.institution}</small>
          <strong>
            {c.education.degree}
            <em> · {c.education.directions.join(" · ")}</em>
          </strong>
        </div>
        <div>
          <small>{c.education.undergradLabel}</small>
          <strong>
            {c.education.courses.map((course) => `${course.name} — ${course.grade}`).join(" · ")}
          </strong>
        </div>
      </div>

      <h3 className="resume-subhead">{c.sections.leadership}</h3>
      <div className="resume-list">
        {c.leadership.map((l, i) => (
          <article className="resume-entry" key={`lead-${i}`}>
            <div className="resume-entry-side"><span className="resume-year">{l.year}</span></div>
            <div className="resume-entry-main">
              <p className="date-line">{l.period}</p>
              <h4>{l.org}</h4>
              <p className="resume-role">{l.role}</p>
              <ul className="achievements">
                {l.achievements.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {c.life?.length > 0 && (
        <>
          <h3 className="resume-subhead">{c.sections.life}</h3>
          <ul className="resume-life">
            {c.life.map((line, i) => <li key={i}>{line}</li>)}
          </ul>
        </>
      )}
    </section>
  );
}

export default Resume;
