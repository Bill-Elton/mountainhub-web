import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Hero, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "How we count | Mountain Hub" };

const DEFINITIONS: [string, string][] = [
  ["A company counted as supported", "A company counts as supported only after a Mountain Hub programme of four weeks or more, studio or investment support, or having been built inside MHTECH or a corporate studio we operate. Attending a hackathon or a summit does not count."],
  ["A job created", "A net additional full-time equivalent inside a supported company, counted under the DCED Standard and verified against payroll or contract records. We do not count a role that existed before our involvement, and we do not count ourselves."],
  ["A person placed", "Someone who has entered paid digital, technology or technology-adjacent work, local or remote, evidenced by a contract, an offer letter or a platform earnings history."],
  ["A person trained", "Someone who completed a Mountain Hub programme. Attendance at a single event is not training and is not counted here."],
  ["Programme completion rate", "The share of enrolled participants who complete the programme they started, across all programmes in the period."],
  ["Capital raised", "$1 million raised by 10 portfolio companies over 5 years. The figure never appears anywhere on this site without that qualifier."],
];

const WITHDRAWN: [string, string][] = [
  ["Roughly 3,000 companies founded by alumni", "Withdrawn from public use. It counted companies we could not verify against our own definition of a supported company. The published figure is 500."],
  ["One million jobs and livelihoods by 2035", "Withdrawn as indefensible. A livelihoods figure cannot be verified to the standard we apply to jobs and placements. The published targets are 100,000 jobs and 100,000 placements."],
];

const TARGETS: [string, string, string][] = [
  ["500", "companies still trading", "Built or supported by Mountain Hub, and trading at the point of counting."],
  ["100,000", "jobs inside those companies", "Net additional full-time equivalents, evidenced against payroll or contract records."],
  ["100,000", "people placed", "Into paid digital, technology or technology-adjacent work, local or remote."],
];

export default function Methodology() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero image="far-north.jpg">
          <p className="eyebrow">Methodology</p>
          <h1 className="display" id="methodology-title">How we <em>count</em></h1>
          <p className="lead">Most organisations in our sector publish attendance figures. We publish a method.</p>
          <p className="body" style={{ color: "rgba(255,255,255,.86)", maxWidth: 640 }}>Every number on this site can be traced to a definition, a source and a verification step. This page sets them out. If you are assessing Mountain Hub as a funder, a partner or a prospective employer, this is the page to read first.</p>
        </Hero>

        <nav className="subnav" aria-label="On this page">
          <div className="container">
            <span><b>How we count</b> · Standards, definitions and targets</span>
            <a href="#standards"><span className="mono">01</span>Standards</a>
            <a href="#verification"><span className="mono">02</span>Verification</a>
            <a href="#limits"><span className="mono">03</span>What we do not claim</a>
            <a href="#definitions"><span className="mono">04</span>Definitions</a>
            <a href="#withdrawn"><span className="mono">05</span>Withdrawn figures</a>
            <a href="#targets"><span className="mono">06</span>2035 targets</a>
          </div>
        </nav>

        {/* Standards, verification, limits */}
        <section className="section">
          <div className="container rows">
            <section id="standards" className="rowitem method-row reveal" aria-labelledby="standards-title">
              <div>
                <p className="eyebrow"><span className="mono">01</span> The standards we follow</p>
                <h2 className="h-card" id="standards-title">The standards we follow</h2>
              </div>
              <div className="stack" style={{ gap: 16 }}>
                <p className="body">We count jobs as net additional full-time equivalents, following the DCED Standard for Results Measurement published by the Donor Committee for Enterprise Development. Our metric definitions are aligned to IRIS+, the catalogue maintained by the Global Impact Investing Network. Job quality is assessed against ILO decent work indicators.</p>
                <p className="body">We use these standards because our funders use them, and because a number that cannot be compared to anything is not a number worth publishing.</p>
                <div className="chips-static" aria-label="Standards">
                  <span className="tag">DCED Standard</span><span className="tag">IRIS+</span><span className="tag">ILO decent work</span>
                </div>
              </div>
            </section>

            <section id="verification" className="rowitem method-row reveal" aria-labelledby="verification-title">
              <div>
                <p className="eyebrow"><span className="mono">02</span> How we verify</p>
                <h2 className="h-card" id="verification-title">How we verify</h2>
              </div>
              <div className="stack" style={{ gap: 16 }}>
                <p className="body">We do not count a job because someone told us about it. For jobs inside companies we work from payroll and contract records, with an employer survey where records are not available. For placements we require an employment contract, an offer letter, a platform account with an earnings history, or written employer confirmation.</p>
                <p className="body">Where we cannot verify, we say so. Figures are labelled verified, partially verified or estimated. A company we could not reach in a reporting cycle is reported as unverified. We do not record it as zero and we do not carry forward last year’s number.</p>
                <div className="chips-static" aria-label="Verification labels">
                  <span className="tag dark">Verified</span><span className="tag">Partially verified</span><span className="tag">Estimated</span>
                </div>
              </div>
            </section>

            <section id="limits" className="rowitem method-row reveal" aria-labelledby="limits-title">
              <div>
                <p className="eyebrow"><span className="mono">03</span> What we do not claim</p>
                <h2 className="h-card" id="limits-title">What we do not claim</h2>
              </div>
              <div className="stack" style={{ gap: 16 }}>
                <p className="body">We cannot measure displacement. Where a company we support grows, some of that growth may come at the expense of a competitor we do not work with. This is difficult to measure and we do not claim to have solved it.</p>
                <p className="body">We cannot follow everyone. Our long-run follow-up is a sample, not a census, and it reaches around three quarters of those approached. The people hardest to reach may differ systematically from those we reach, which would push our figures in one direction or the other. We publish the response rate so you can judge this for yourself.</p>
                <p className="body">Our monitoring is conducted internally. We have not yet commissioned an independent external evaluation. We will say so plainly until we have.</p>
                <p className="body">We do not claim sole credit for results produced with partners.</p>
              </div>
            </section>
          </div>
        </section>

        {/* Definitions */}
        <section id="definitions" className="section bg-sunk" aria-labelledby="definitions-title">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <div className="reveal">
              <p className="eyebrow"><span className="mono">04</span> The definitions</p>
              <h2 className="h-section" id="definitions-title">Every figure, and <em>what it means</em></h2>
            </div>
            <dl className="def-grid reveal-group">
              {DEFINITIONS.map(([term, def]) => (
                <div key={term} className="card">
                  <dt className="h-small">{term}</dt>
                  <dd className="body">{def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Withdrawn */}
        <section id="withdrawn" className="section bg-purple on-dark" aria-labelledby="withdrawn-title">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <div className="split" style={{ alignItems: "end" }}>
              <div className="reveal">
                <p className="eyebrow"><span className="mono">05</span> What we have withdrawn</p>
                <h2 className="h-section" id="withdrawn-title">Figures we <em>no longer publish</em></h2>
              </div>
              <p className="lead reveal">Two figures appeared in earlier Mountain Hub material and have been withdrawn. They are listed here rather than quietly dropped, because a method is only worth reading if it also records what it rejected.</p>
            </div>
            <dl className="cards two reveal-group">
              {WITHDRAWN.map(([fig, why]) => (
                <div key={fig} className="card withdrawn-card">
                  <span className="tag hot">Withdrawn</span>
                  <dt className="h-card"><s>{fig}</s></dt>
                  <dd className="body">{why}</dd>
                </div>
              ))}
            </dl>
            <div id="changes" className="changes reveal">
              <h3 className="h-small">When a figure changes</h3>
              <p className="body">We review the impact figures quarterly against this page, and we restate rather than quietly revise. Where a figure moves, the previous figure and the reason stay on the record.</p>
            </div>
          </div>
        </section>

        {/* Targets */}
        <section id="targets" className="section" aria-labelledby="targets-title">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <SectionHead eyebrow="06 Where we are going" title={<>The 2035 targets, <em>counted the same way</em></>}>
              <p className="body">We have committed to 500 companies still trading, 100,000 jobs inside them, and 100,000 people placed into digital and remote work by 2035. Both job figures are counted by the definitions above. We do not publish a wider livelihoods or indirect employment figure, because we could not verify one to the same standard.</p>
            </SectionHead>
            <ul className="stats reveal-group" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {TARGETS.map(([n, label, note]) => (
                <li key={label} className="stat">
                  <span className="fig" style={{ fontSize: 56 }}>{n}</span>
                  <span className="h-small">{label}</span>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
            <div className="reveal" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/partner" className="pill pill-orange">Partner with us</Link>
              <Link href="/about" className="pill pill-outline">About Mountain Hub</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
