import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CameroonMap from "@/components/CameroonMap";
import { Hero, Photo, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Programmes | Mountain Hub" };

const REGIONS = ["Adamawa", "Centre", "East", "Far North", "Littoral", "North", "North-West", "South", "South-West", "West"];

const OPEN = [
  {
    n: 1, region: "South-West", title: "MHTech Internship", slug: "mhtech-internship",
    text: "The MHTECHIN internship program is a 3-to-6-month structured training and live-project opportunity designed to bridge academic study with real-world software engineering and IT consulting. Interns work alongside experienced teams on business applications, cloud infrastructure, and digital transformation projects.",
    dates: "Next intake: 15 November 2026 · Applications close: 29 November 2026",
  },
  {
    n: 2, region: "Littoral, North-West, South-West", title: "Design Bootcamp", slug: "design-bootcamp", lang: "fr",
    text: "Le programme de stage MHTECHIN est une opportunité structurée de formation et de projets concrets d'une durée de 3 à 6 mois, conçue pour faire le pont entre les études académiques et le monde réel du génie logiciel et du conseil en informatique. Les stagiaires travaillent aux côtés d'équipes expérimentées sur des applications d'entreprise, des infrastructures cloud et des projets de transformation numérique.",
    dates: "Next intake: 1 December 2026 · Applications close: 30 December 2026",
  },
  {
    n: 3, region: "North-West, South-West", title: "Call for Applications IYBA WE4A", slug: "greensmeapplication",
    text: "Key Areas: Sustainable Agriculture & Agro-Processing – Renewable Energy – Circular Economy & Waste Management (incl. Biomass) – Eco-Construction – Blue Economy & Aquaculture – Eco-Transport & Logistics – Eco-Tourism",
    dates: "Next intake: 16 November 2026 · Applications close: 26 November 2026",
  },
  {
    n: 4, region: "All ten regions", title: "National Innovation Bootcamp", slug: "national-innovation-bootcamp",
    text: "The 150 strongest innovators from the ten regional bootcamps, brought to Yaoundé with costs covered and briefed to close deals at the summit.",
    dates: "Next intake: 1 January 2027 · Applications close: 3 March 2027",
  },
];

const GALLERY: [string, string, string][] = [
  ["programmes-hero.jpg", "A participant speaking with a microphone to a hall of young people seated at long tables during the Bafoussam innovation bootcamp", "r-43"],
  ["far-north.jpg", "A participant taking notes at a table during the Maroua innovation bootcamp", "r-tall"],
  ["west-registration.jpg", "Participants signing in at the registration table on the first morning of a bootcamp", "r-sq"],
  ["far-north-lunch.jpg", "Participants and facilitators talking over lunch at an outdoor table in Maroua", "r-43"],
  ["west-tables.jpg", "Participants seated around tables with laptops and water bottles during a bootcamp session", "r-sq"],
  ["far-north-team.jpg", "Five participants standing together in front of the partner wall at the Maroua innovation bootcamp", "r-tall"],
  ["talent.jpg", "Four participants working together over a table during a group exercise in Maroua", "r-43"],
  ["summit-room.jpg", "A participant presenting to the room at a community innovation bootcamp", "r-43"],
];

export default function Programmes() {
  return (
    <>
      <Header active="Programmes" />
      <main id="main">
        <Hero image="programmes-hero.jpg">
          <p className="eyebrow">Programmes</p>
          <h1 className="display">What we run</h1>
          <p className="lead">Three lines of work, in all ten regions of Cameroon. We build the market, we build the companies, and we build the people who will staff them.</p>
        </Hero>

        <nav className="subnav" aria-label="Explore programmes">
          <div className="container">
            <span><b>Explore programmes</b> · Choose an area of work</span>
            <a href="#ecosystem"><span className="mono">01</span>Digital market development</a>
            <a href="#ventures"><span className="mono">02</span>Venture building</a>
            <a href="#talent"><span className="mono">03</span>Talent acceleration</a>
            <a href="#communities"><span className="mono">04</span>The ten communities</a>
            <a href="#open"><span className="mono">05</span>Open for applications</a>
          </div>
        </nav>

        {/* Line one */}
        <section id="ecosystem" className="section">
          <div className="container stack-lg" style={{ gap: 64 }}>
            <div className="overlap">
              <Photo src="digital-market.jpg" className="reveal" alt="Young participants seated around long tables, listening to a session at the Bafoussam innovation bootcamp" />
              <div className="card-float reveal">
                <p className="eyebrow">Line one</p>
                <h2 className="h-section">Digital market development</h2>
                <p className="body">A brilliant entrepreneur with a great idea, operating in a broken market, will still fail. So one of our central tasks is to build a market that works, connecting the players so that a young person anywhere in Cameroon has the tools to create, to build and to innovate their way into work.</p>
                <p className="body">To do that we use a model of eight pillars. A working digital economy needs all eight, and Cameroon currently has none of them fully established. We publish that assessment openly.</p>
                <div><Link href="/insights" className="pill pill-dark">Read the eight pillars</Link></div>
              </div>
            </div>
            <div className="stack" style={{ gap: 24 }}>
              <h3 className="h-small reveal">What we run under this line:</h3>
              <div className="cards reveal-group">
                {[
                  "Regional hackathons in all ten regions, plus a national hackathon. The most recent national edition brought 350 entrepreneurs to Yaoundé.",
                  "Regional innovation bootcamps in all ten regions, plus a national bootcamp for 150 entrepreneurs.",
                  "startupcameroon.cm, the national digital directory, where we identify, map and curate every player building in Cameroon.",
                  "The Cameroon International Tech Summit, the largest technology gathering in the country.",
                ].map((t, i) => (
                  <div key={i} className="card grey lift"><span className="num">0{i + 1}</span><p className="small">{t}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Line two */}
        <section id="ventures" className="section bg-sunk">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <div className="overlap flip">
              <Photo src="venture.jpg" className="reveal" alt="A founder pitching to a judge at the Bafoussam innovation bootcamp" />
              <div className="card-float reveal">
                <p className="eyebrow">Line two</p>
                <h2 className="h-section">Venture support and venture building</h2>
                <p className="body">Startups create new markets, new products and new jobs. That has worked in other countries and it can work here, given the right conditions around them.</p>
              </div>
            </div>
            <dl className="tones reveal-group" style={{ margin: 0 }}>
              <div className="tone"><dt className="h-small" style={{ color: "#fff" }}>MHTECH, our venture studio.</dt><dd className="bottom">We build products and take them to market ourselves, with a full engineering, product and business team. The studio is how we prove that companies can be built here rather than only supported here.</dd></div>
              <div className="tone"><dt className="h-small" style={{ color: "#fff" }}>Incubation with AIMS Cameroon.</dt><dd className="bottom">Delivered with the African Institute for Mathematical Sciences Cameroon.</dd></div>
              <div className="tone"><dt className="h-small" style={{ color: "#fff" }}>The MTN Startup Studio.</dt><dd className="bottom">The first corporate venture studio in Cameroon, run with MTN Cameroon. It exists to show what a corporation can contribute to building a startup economy.</dd></div>
              <div className="tone"><dt className="h-small" style={{ color: "#fff" }}>The CITS Incubator.</dt><dd className="bottom">For the 150 innovators selected from the national bootcamp during the Cameroon International Tech Summit.</dd></div>
            </dl>
            <div className="center reveal"><Link href="/portfolio" className="pill pill-outline">See the portfolio</Link></div>
          </div>
        </section>

        {/* Line three */}
        <section id="talent" className="section">
          <div className="container split">
            <div className="stack reveal">
              <p className="eyebrow">Line three</p>
              <h2 className="h-section">Technology <em>talent acceleration</em></h2>
              <p className="lead">Cameroonian universities are not keeping pace with what employers need. Students train for roles that either do not exist or will have changed by the time they graduate.</p>
              <p className="body">We close that gap by retraining graduates from any degree into technology and adjacent careers. A sociology graduate can become a user researcher. An anthropology graduate can become a product designer or a people manager. Almost nobody tells them so.</p>
              <p className="body">We do this because neither government nor the corporate sector is going to create jobs for 120,000 graduates a year. So we are building an outsourcing capability at scale, working with European and North American companies, on an advantage no other African country holds in the same form: we are the only country working natively in French and English, in a timezone convenient to Europe.</p>
              <p className="body strong">We do not only train technology skills. We train everything needed to build or work in a technology company.</p>
              <div className="row">
                <a href="#open" className="pill pill-orange">Apply to a programme</a>
                <Link href="/partner#route-talent" className="pill pill-outline">Hire our talent</Link>
              </div>
            </div>
            <Photo src="talent.jpg" className="r-tall reveal" alt="Four participants working together over a table during a group exercise in Maroua" />
          </div>
        </section>

        {/* Communities */}
        <section id="communities" className="section bg-sky">
          <div className="container stack-lg" style={{ gap: 64 }}>
            <SectionHead eyebrow="All ten regions" title={<>Ten communities. <em>Ten regions.</em></>}>
              <p className="body">Most support in Cameroon concentrates in two cities. We run innovation communities in all ten regions, because a founder in Garoua or Bertoua faces the same market failure as one in Douala, with less around them.</p>
              <p className="body strong">Find the community nearest you and join it.</p>
            </SectionHead>
            <CameroonMap items={REGIONS.map((r) => ({
              region: r, href: "https://entrepreneurs.mountainhub.africa/", cta: `Join – ${r}`,
              note: r === "Centre" ? "Next activity: Cameroon International Tech Summit, third edition, 26 October 2028, Yaoundé" : undefined,
            }))} />
            <p className="source center">Map outline: Natural Earth. Markers show each region’s capital.</p>
          </div>
        </section>

        {/* Innovation in action */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="In the communities" title="Innovation in action">
              <p className="body">Scenes from innovation bootcamps, technology gatherings and workshops across the Mountain Hub ecosystem.</p>
            </SectionHead>
            <div className="gallery reveal-group">
              {GALLERY.map(([src, alt, r]) => <Photo key={src} src={src} alt={alt} className={r} />)}
            </div>
          </div>
        </section>

        {/* Open for applications */}
        <section id="open" className="section bg-purple on-dark">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="Open now" title="Open for applications">
              <p className="body">Each programme below is currently accepting applications. If nothing fits, join a regional community and we will tell you when the next intake opens.</p>
            </SectionHead>
            <div className="cards two reveal-group">
              {OPEN.map((p) => (
                <article key={p.n} className="card lift" style={{ color: "var(--ink)" }}>
                  <div className="row" style={{ gap: 8 }}>
                    <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>Programme / {p.n}</span>
                    <span className="tag open">Open</span>
                    <span className="tag">{p.region}</span>
                  </div>
                  <h3 className="h-card">{p.title}</h3>
                  <p className="small" lang={p.lang}>{p.text}</p>
                  <p className="meta foot" style={{ borderTop: "1px solid var(--line)", paddingTop: 16 }}>{p.dates}</p>
                  <div className="row">
                    <Link href={`/apply?programme=${p.slug}`} className="pill pill-dark">Apply now</Link>
                    <Link href={`/programmes/${p.slug}`} className="textlink">See the programme</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
