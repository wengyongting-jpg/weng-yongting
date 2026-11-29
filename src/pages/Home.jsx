import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import RadialLiquid from "../components/RadialLiquid.jsx";
import PortfolioOS from "../components/PortfolioOS.jsx";
import HighlightCards from "../components/HighlightCards.jsx";
import { profile } from "../data/index.js";

// three.js is ~600KB and purely decorative; keep it out of the first bundle.
const ChromeObject = lazy(() => import("../components/ChromeObject.jsx"));

function Home() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero-copy reveal">
          <p className="eyebrow">{profile.pillars.join(" × ")}</p>
          <h1>GATED<br />GENERATION.<br /><span>MEASURED</span><br />RESULTS.</h1>
          <p className="hero-lede">AI agents that decide deterministically before a model speaks — and can prove the outcome.</p>
          <p className="intro">
            Enterprise AI master's student building grounded agents with verifiable evaluation,
            explicit guardrails and human-in-the-loop control.
          </p>
          <div className="hero-actions">
            <Link to="/work" className="button button-primary">VIEW WORK <b>↘</b></Link>
            <Link to="/about" className="button button-quiet">ABOUT ME <b>↗</b></Link>
          </div>
        </div>
        <div className="hero-art" aria-label="Interactive liquid chrome artwork">
          <RadialLiquid />
          <Suspense fallback={null}>
            <ChromeObject />
          </Suspense>
          <p className="art-caption">SIGNAL / 001<br />LIQUID SYSTEM</p>
        </div>
        <p className="scroll-note">SCROLL TO EXPLORE <span>↓</span></p>
      </section>

      <PortfolioOS />
      <HighlightCards />

      <section id="contact" className="contact section-wrap">
        <p className="eyebrow">07 / CONTACT</p>
        <h2>LET'S BUILD<br />SOMETHING<br /><span>INTELLIGENT.</span></h2>
        <div className="contact-row">
          <p>Open to opportunities involving AI products, automation, data analytics and digital transformation.</p>
          <div className="hero-actions">
            <Link to="/about" className="button button-primary">GET IN TOUCH <b>↗</b></Link>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button button-quiet">LINKEDIN <b>↗</b></a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
