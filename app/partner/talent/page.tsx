import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TalentForm from "@/components/TalentForm";
import { Hero, Crumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Hire our talent | Mountain Hub" };

const WHY: [string, string, string][] = [
  ["01", "Both languages, natively", "French and English are both official languages and both are working languages. A team here serves Paris and London from the same desk, without a translation layer."],
  ["02", "One timezone", "West Africa Time runs one hour ahead of London and one behind Berlin. There is no overnight handover and no three-hour overlap window."],
  ["03", "A deep graduate pool", "Around 120,000 graduates enter the national labour market annually. The constraint has never been ability. It has been the absence of anyone connecting that supply to real work."],
];

const ROLES: [string, string, string?][] = [
  ["Role 1", "Software engineering", "front end, back end, mobile."],
  ["Role 2", "Product and delivery", "product managers, business analysts, project managers."],
  ["Role 3", "Design and research", "product designers, user experience designers, user researchers."],
  ["Role 4", "Quality assurance and testing"],
  ["Role 5", "Data", "analysts, data engineering."],
  ["Role 6", "Customer operations", "support, success, bilingual service desk."],
];

const MODELS: [string, string, string][] = [
  ["01", "Direct placement", "We source, train and place. You employ. We charge a placement fee and we guarantee the placement for an agreed period."],
  ["02", "Managed team", "We assemble and manage a dedicated team working to your roadmap. You direct the work, we carry the employment, the management and the delivery risk."],
  ["03", "Train to hire", "We train a cohort against your specification and your stack. You hire from it at the end."],
  ["04", "Project delivery", "We scope and deliver a defined piece of work through MHTECH, our venture studio, with its own engineering, product and business team."],
];

const STEPS: [string, string][] = [
  ["One", "A scoping conversation. Roles, stack, seniority, volume, timelines."],
  ["Two", "A written proposal with the model, the team shape, the timeline and the cost."],
  ["Three", "Sourcing and training against your specification."],
  ["Four", "Interviews. You select."],
  ["Five", "Onboarding and delivery, with a named Mountain Hub account owner throughout."],
];

export default function Talent() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero image="programmes-hero.jpg">
          <Crumbs items={[["Partner with us", "/partner/"], ["Hire our talent"]]} />
          <p className="eyebrow">Technology teams from Cameroon</p>
          <h1 className="display">Bilingual technology teams, <em>one timezone from Europe</em></h1>
          <p className="lead">Cameroon is the only African country working natively in both French and English. The working day overlaps a full European one and most of a North American morning.</p>
          <p className="body" style={{ color: "rgba(255,255,255,.86)" }}>We train the talent, we build the teams, and we stay accountable for delivery.</p>
          <div><a href="#enquire" className="pill pill-orange">Tell us what you need to build</a></div>
        </Hero>

        {/* Why Cameroon */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <div className="reveal">
              <p className="eyebrow">The case</p>
              <h2 className="h-section">Why <em>Cameroon</em></h2>
            </div>
            <ol className="cards reveal-group plain-list">
              {WHY.map(([n, t, d]) => (
                <li key={n} className="card grey">
                  <span className="mono num">{n}</span>
                  <h3 className="h-card">{t}</h3>
                  <p className="body">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roles */}
        <section className="section bg-sunk">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <div className="reveal">
              <p className="eyebrow">What we can offer</p>
              <h2 className="h-section">Roles we <em>train and place</em></h2>
            </div>
            <ul className="role-grid reveal-group plain-list">
              {ROLES.map(([n, t, d]) => (
                <li key={n} className="card">
                  <span className="eyebrow">{n}</span>
                  <h3 className="h-small">{t}</h3>
                  {d && <p className="small">{d}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Models */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <h2 className="h-section reveal">How we work <em>with you</em></h2>
            <ol className="rows plain-list reveal-group">
              {MODELS.map(([n, t, d]) => (
                <li key={n} className="rowitem">
                  <span className="year">{n}</span>
                  <div className="stack" style={{ gap: 8 }}>
                    <h3 className="h-card">{t}</h3>
                    <p className="body">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Steps + record */}
        <section className="section bg-purple on-dark">
          <div className="container split" style={{ alignItems: "start", gap: 64 }}>
            <div className="stack reveal" style={{ gap: 24 }}>
              <h2 className="h-section">What happens after you <em>get in touch</em></h2>
              <ol className="steps-list">
                {STEPS.map(([n, t]) => (
                  <li key={n}><span className="eyebrow">{n}</span><p className="body">{t}</p></li>
                ))}
              </ol>
            </div>
            <div className="card stack reveal" style={{ gap: 16, padding: 40 }}>
              <h2 className="h-card">Our record</h2>
              <p className="body">10,000 young people trained since 2020. 2,000 placed into digital or remote work. A 90 percent programme completion rate.</p>
              <div><Link href="/methodology" className="textlink">How we count</Link></div>
            </div>
          </div>
        </section>

        {/* Form */}
        <section id="enquire" className="section bg-sunk">
          <div className="container narrow stack" style={{ gap: 32 }}>
            <h2 className="h-section reveal">Tell us what you need <em>to build</em></h2>
            <div className="reveal"><TalentForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
