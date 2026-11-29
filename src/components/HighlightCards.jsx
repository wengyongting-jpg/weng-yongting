import { Link } from "react-router-dom";

// Four evidence cards for one method: deterministic gates, verifiable
// evaluation, human-in-the-loop. Each card states what was built, the hard
// part, and one checkable result.
const EVIDENCE = [
  {
    kind: "CASE / 01",
    title: "POLICY RAG",
    claim: "Retrieval thresholds decide answer / clarify / abstain before the model speaks.",
    hard: "Hard part: refusing when the evidence is absent, without blocking answerable cases.",
    result: "22/22 routing, 17/17 grounding, 10/12 answers; the two failures are published.",
    to: "/work/grounded-enterprise-policy-assistant",
    cta: "READ CASE",
  },
  {
    kind: "CASE / 02",
    title: "TEXT-TO-SQL",
    claim: "JOIN paths are computed by graph traversal, not guessed by the model.",
    hard: "Hard part: multi-hop paths, cycles, and unreachable fields as explicit errors.",
    result: "BFS + topological ordering over a correlation graph; repository is currently private.",
    cta: "PRIVATE REPOSITORY",
  },
  {
    kind: "CASE / 03",
    title: "SALES AGENT",
    claim: "Rules own scoring, state transitions and human handoff; the model only assists.",
    hard: "Hard part: keeping customer and staff surfaces different by payload shape.",
    result: "354 backend + 283 frontend tests (team project, attribution documented).",
    to: "/work/salespilot",
    cta: "READ CASE",
  },
  {
    kind: "CASE / 04",
    title: "CONSUMER GUARDRAIL",
    claim: "Memory is only stored after the user confirms the extracted record.",
    hard: "Hard part: four urgent symptoms must always surface a seek-care card.",
    result: "12 unit tests over extraction and the safety layer; no model in the loop.",
    to: "/work/period",
    cta: "READ CASE",
  },
];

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
  return (
    <section className="section-wrap highlights">
      <div className="section-heading">
        <p className="eyebrow">DETERMINISTIC GATES · VERIFIABLE EVALS · HUMAN IN THE LOOP</p>
        <h2>ONE METHOD.<br /><span>FOUR PROOFS.</span></h2>
      </div>
      <div className="highlight-grid">
        {EVIDENCE.map((item) => (
          <Card item={item} key={item.title} />
        ))}
      </div>
    </section>
  );
}

export default HighlightCards;
