import { useLanguage } from "../i18n/useLanguage.js";
import { resumeI18n } from "../data/resumeI18n.js";

function Resume() {
  const { lang } = useLanguage();
  const c = resumeI18n[lang] ?? resumeI18n.en;
  const h = c.headings;

  return (
    <section className="section-wrap resume">
      <div className="section-heading">
        <p className="eyebrow">{h.eyebrow}</p>
        <h2>{h.titleA}<br /><span>{h.titleB}</span></h2>
      </div>
      <p className="resume-print-row">
        <button className="button button-primary" type="button" onClick={() => window.print()}>
          {c.print} <b>↗</b>
        </button>
      </p>

      <h3 className="resume-subhead">{h.experience}</h3>
      <div className="timeline">
        {c.experiences.map((e, i) => (
          <article className="timeline-item" key={`exp-${i}`}>
            <div className="timeline-year">{e.year}</div>
            <div className="timeline-content">
              <p className="date-line">{e.date}</p>
              <h3>{e.company}</h3>
              <h4>{e.role}</h4>
              <ul className="achievements">
                {e.achievements.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h3 className="resume-subhead">{h.projects}</h3>
      <div className="timeline">
        {c.projects.map((p, i) => (
          <article className="timeline-item" key={`proj-${i}`}>
            <div className="timeline-year">{p.year}</div>
            <div className="timeline-content">
              <p className="date-line">{p.meta}</p>
              <h3>{p.name}</h3>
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

      <h3 className="resume-subhead">{h.leadership}</h3>
      <div className="timeline">
        {c.leadership.map((l, i) => (
          <article className="timeline-item" key={`lead-${i}`}>
            <div className="timeline-year">{l.year}</div>
            <div className="timeline-content">
              <p className="date-line">{l.period}</p>
              <h3>{l.org}</h3>
              <h4>{l.role}</h4>
              <ul className="achievements">
                {l.achievements.map((a, j) => <li key={j}>{a}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h3 className="resume-subhead">{h.education}</h3>
      <div className="metadata">
        <div>
          <small>{c.education.institution.toUpperCase()}</small>
          <strong>{c.education.degree}</strong>
        </div>
        <div>
          <small>{h.studyDirections}</small>
          <strong>{c.education.directions.join(" · ")}</strong>
        </div>
        <div>
          <small>{c.education.undergradLabel}</small>
          <strong>
            {c.education.courses.map((course) => `${course.name} — ${course.grade}`).join(" · ")}
          </strong>
        </div>
      </div>

      <h3 className="resume-subhead">{h.skills}</h3>
      <div className="metadata">
        {c.skills.map((group) => (
          <div key={group.label}>
            <small>{group.label.toUpperCase()}</small>
            <strong>{group.items.join(" · ")}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Resume;
