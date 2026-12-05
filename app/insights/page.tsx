import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InsightsList from "@/components/InsightsList";
import { Arrow, Hero, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Insights | Mountain Hub" };

const PILLARS: [string, "Developing" | "Emerging"][] = [
  ["Founders and startups", "Developing"], ["Capital and investors", "Emerging"], ["Hubs and incubators", "Developing"],
  ["Government and policy", "Emerging"], ["Corporates and enterprise", "Emerging"], ["Talent pipelines", "Developing"],
  ["The diaspora", "Emerging"], ["Ecosystem convening", "Developing"],
];

const EVENTS = [
  { year: "2028", where: "", state: "Upcoming", title: "Regional hackathons and innovation bootcamps", date: "1 January 2028", text: "Ten regional hackathons and ten regional bootcamps, plus a national hackathon for 350 entrepreneurs and a national bootcamp for 150. Each can be sponsored individually.", link: "Details on citscm.com" },
  { year: "2028", where: "Yaoundé", state: "Upcoming", title: "Cameroon International Tech Summit, third edition", date: "26 – 28 October 2028", text: "Sponsorship, exhibition space and speaking positions are available. [Dates to confirm.]", link: "Details on citscm.com" },
  { year: "2026", where: "Yaoundé", state: "Past", title: "Cameroon International Tech Summit, second edition", date: "15 – 17 October 2026", text: "10,000 participants and over 200 exhibitors, with UNDP as Official Sponsor, and the American Embassy and all UN agencies in Cameroon in attendance.", link: "What happened" },
  { year: "2024", where: "Yaoundé", state: "Past", title: "Cameroon International Tech Summit, first edition", date: "10 – 12 October 2024", text: "8,000 participants over three days, with around 200 exhibitors and a 72-hour national hackathon beforehand.", link: "What happened" },
];

export default function Insights() {
  return (
    <>
      <Header active="Insights" />
      <main id="main">
        <Hero image="summit-room.jpg">
          <p className="eyebrow">Insights</p>
          <h1 className="display">How we think about <em>building a market</em></h1>
          <p className="lead">We publish what we learn, including the parts that are not flattering. If you are working on any pillar of this market, we would rather you had our thinking than not.</p>
        </Hero>

        {/* Anchor piece */}
        <section className="section bg-purple on-dark">
          <div className="container split" style={{ alignItems: "start" }}>
            <div className="stack reveal">
              <p className="eyebrow">The anchor piece</p>
              <h2 className="h-section" style={{ fontSize: "clamp(36px, 4.4vw, 56px)" }}>The Eight Pillars</h2>
              <p className="lead">A working digital economy is not a collection of startups. It is eight interdependent structures. We set out all eight, and rate where Cameroon stands on each.</p>
              <p className="lead strong">Four of the eight are waiting for institutional actors to move.</p>
              <div className="row">
                <a href="#" className="pill pill-orange">Read the article <Arrow /></a>
                <a href="#download" className="pill pill-ghost">Download the full report</a>
              </div>
            </div>
            <div className="card reveal" style={{ padding: 32, color: "var(--ink)" }}>
              <ol style={{ listStyle: "none", margin: 0, padding: 0 }} className="reveal-group">
                {PILLARS.map(([p, r], i) => (
                  <li key={p} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: i < 7 ? "1px solid var(--line)" : 0 }}>
                    <span className="mono" style={{ fontSize: 12, color: "var(--muted)", width: 20 }}>0{i + 1}</span>
                    <span style={{ fontWeight: 700, color: "var(--purple-900)", flex: 1 }}>{p}</span>
                    <span className={`tag ${r === "Developing" ? "warm" : "hot"}`}>{r}</span>
                  </li>
                ))}
              </ol>
              <p className="source" style={{ marginTop: 18 }}>Emerging: structures exist in fragments or not at all. Developing: they function, at insufficient scale. Established: they reproduce without intervention. No pillar in Cameroon is established.</p>
            </div>
          </div>
        </section>

        {/* Everything else */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 40 }}>
            <SectionHead title="Everything else we publish" center={false} />
            <InsightsList />
          </div>
        </section>

        {/* Events */}
        <section id="events" className="section bg-sunk">
          <div className="container split" style={{ alignItems: "start", gridTemplateColumns: "minmax(0,.8fr) minmax(0,1.4fr)" }}>
            <div className="stack reveal" style={{ position: "sticky", top: "calc(var(--header-h) + 32px)" }}>
              <p className="eyebrow">Events</p>
              <h2 className="h-section">Where we will be</h2>
              <p className="body">Upcoming events first, then what has already happened. Around the 2026 summit, 1,008 innovators trained across all ten regions. The strongest 150 brought to Yaoundé with costs covered, briefed to close deals. All 150 entered the CITS Incubator. Three winners were accompanied to the German African Business Summit in Ghana.</p>
              <div><Link href="/partner#route-sponsor" className="pill pill-dark">Sponsor an event <Arrow /></Link></div>
            </div>
            <div className="rows reveal-group">
              {EVENTS.map((e) => (
                <div key={e.title} className={`rowitem${e.state === "Past" ? " past" : ""}`}>
                  <div className="stack" style={{ gap: 8 }}>
                    <span className="year">{e.year}</span>
                    {e.where && <span className="small" style={{ fontWeight: 700 }}>{e.where}</span>}
                    <span className={`tag ${e.state === "Upcoming" ? "open" : "grey"}`}>{e.state}</span>
                  </div>
                  <div className="stack" style={{ gap: 10 }}>
                    <h3 className="h-small" style={{ fontSize: 21 }}>{e.title}</h3>
                    <p className="meta">{e.date}</p>
                    <p className="small">{e.text}</p>
                    <a href="https://citscm.com/" className="textlink">{e.link} ↗</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download + newsletter */}
        <section id="download" className="section">
          <div className="container cards two">
            <form className="card grey reveal" style={{ padding: 44 }}>
              <p className="eyebrow">Gated download</p>
              <h2 className="h-card" style={{ fontSize: 28 }}>The Eight Pillars, full report</h2>
              <div className="selects" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(200px,100%),1fr))" }}>
                <label className="field">Name *<input type="text" required /></label>
                <label className="field">Email address *<input type="email" required /></label>
                <label className="field">Organisation<input type="text" /></label>
                <label className="field">Role<input type="text" /></label>
              </div>
              <div><button type="button" className="pill pill-dark">Download <Arrow /></button></div>
              <p className="small">The link is also emailed, so you can find it again.</p>
            </form>
            <form className="card reveal" style={{ padding: 44, background: "var(--purple-900)", color: "#fff" }}>
              <p className="eyebrow" style={{ color: "var(--orange-soft)" }}>Newsletter</p>
              <h2 className="h-card" style={{ fontSize: 28, color: "#fff" }}>Funding and market insights, monthly</h2>
              <p className="small" style={{ color: "rgba(255,255,255,.82)" }}>What we are learning about building a digital economy in Cameroon. No more than one email a month.</p>
              <label className="field foot" style={{ color: "#fff" }}>Email address<input type="email" style={{ background: "rgba(255,255,255,.1)", borderColor: "rgba(255,255,255,.3)", color: "#fff" }} /></label>
              <div><button type="button" className="pill pill-orange">Subscribe</button></div>
              <p style={{ fontSize: 13, color: "var(--sky)" }}>We will not share your address. Unsubscribe in one click.</p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
