import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CameroonMap from "@/components/CameroonMap";
import { Hero, Photo, SectionHead, img } from "@/components/ui";

export const metadata: Metadata = { title: "About | Mountain Hub" };

const NETWORK = [
  { tag: "Operating / 1", name: "Startup Cameroon", text: "The national ecosystem directory. We identify, map and curate every player building in Cameroon.", link: ["startupcameroon.cm", "https://startupcameroon.cm/"] },
  { tag: "Operating / 2", name: "Cameroon International Tech Summit", text: "The largest technology gathering in the country, and the recurring moment when every stakeholder group sits in one room.", link: ["citscm.com", "https://citscm.com/"] },
  { tag: "Operating / 3", name: "MHTECH", text: "Our venture studio, with a full engineering, product and business team. It validates for twelve weeks before writing production code." },
  { tag: "Operating / 4", name: "MOCU", text: "A credit union built for entrepreneurs.", link: ["mocu.digital", "https://mocu.digital/"] },
  { tag: "In development / 5", name: "Manangels", text: "An angel network built for the $1,000 to $20,000 gap, which very few structures in Cameroon can fill.", link: ["manangels.org", "https://manangels.org/"], dev: true },
];

const TEAM = [
  ["Ayuk Etta", "Chief Executive", "Over ten years in fintech and venture building. President of the Cameroon Fintech Association.", "AE", "team-ayuk-etta.jpg"],
  ["Berlinda Esoh", "Chief Operating Officer", "Over eight years in product development operations and product ownership.", "BE", "team-berlinda-esoh.jpg"],
  ["Mirabel Tieseh", "Chief Financial Officer", "Over eight years in finance and accounting.", "MT", "team-mirabel-tieseh.jpg"],
  ["Martin Elonge", "Innovation, Research and Development", "Over ten years.", "ME", "team-martin-elonge.jpg"],
  ["Bill-Elton Ndoh", "User Experience Research", "Over five years.", "BN", "team-bill-elton-ndoh.jpg"],
];

const PARTNERS: [string, [string, string][]][] = [
  ["Development partners", [["logo-undp.svg", "UNDP"], ["logo-giz.png", "GIZ"]]],
  ["Government", [["logo-minpostel.png", "Ministry of Posts and Telecommunications"]]],
  ["Corporate and delivery", [["logo-mtn.svg", "MTN Cameroon"]]],
  ["Ecosystem and network", [["logo-aims.png", "AIMS Cameroon"], ["logo-enovation.png", "Enovation Factory"], ["logo-afrilabs.png", "AfriLabs"]]],
  ["Technology", [["logo-google.png", "Google for Startups"], ["logo-aws.png", "AWS"]]],
];

const FAQ: [string, React.ReactNode][] = [
  ["Who can apply to a Mountain Hub programme?", "Any young person in Cameroon building something with technology, or wanting to. We run in all ten regions, and we take graduates from any discipline, not only computer science. Each programme states its own eligibility on its page, including who it is not for."],
  ["Do your programmes cost anything?", "No. Our programmes are free to the participant. They are funded by development partners, corporates and sponsors, which is why we publish what we deliver against that funding."],
  ["Do you take equity in the companies you support?", "For most programmes, no. For specific programmes we take a small equity stake, between 1 and 8 per cent, and the programme page says so plainly before you apply. Companies built inside MHTECH, our venture studio, are a separate arrangement agreed in writing before any work starts."],
  ["Where are you based and do I need to be there?", "Our head office is in Buea and we have a hub in Yaoundé. Our work is national, through a network of hubspots and an innovation community in each of the ten regions. Most programmes run in the region they serve. The programme page says whether yours requires you to be there."],
  ["How do I join my regional innovation community?", "Find your region on the Programmes page and use the join link. If nothing is scheduled near you yet, join anyway. We will tell you when the next activity in your region opens."],
  ["How can my organisation partner with Mountain Hub?", "Five routes, set out on Partner with us: fund a programme, hire our talent, partner as a corporate, sponsor an event, or invest. One form covers all five, and we reply within two working days."],
  ["Can I hire from your talent pool?", "Yes. We have trained 10,000 people since 2020 and placed 2,000 into digital or remote work. Hire our talent sets out four ways to work with us: direct placement, a managed team, train to hire, and project delivery through MHTECH."],
  ["Can I book your space for an event?", <>Our Buea office has space to hire for events, training and launches, and desks for coworking. Yaoundé does not. Use the partner form and choose Event sponsorship, or write to <a href="mailto:hq@mountainhub.africa">hq@mountainhub.africa</a>.</>],
  ["How do you measure your results?", "Against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+ and job quality assessed against ILO decent work indicators. Jobs are verified against payroll and contract records, placements against a contract, an offer letter or a platform earnings history. The full method is published."],
];

const CITIES: Record<string, string> = {
  Adamawa: "Ngaoundéré", Centre: "Yaoundé", East: "Bertoua", "Far North": "Maroua", Littoral: "Douala",
  North: "Garoua", "North-West": "Bamenda", West: "Bafoussam", South: "Ebolowa", "South-West": "Buea",
};

export default function About() {
  return (
    <>
      <Header active="About" />
      <main id="main">
        <Hero image="about-hero.jpg">
          <p className="eyebrow">About</p>
          <h1 className="display">Founded in 2020, from <em>experience and necessity</em></h1>
          <p className="lead">Mountain Hub exists to build a thriving national digital economy in Cameroon, where any young person can use technology to find a path to decent work and a decent life.</p>
        </Hero>

        <nav className="subnav" aria-label="Discover the organisation">
          <div className="container">
            <span><b>Discover the organisation</b> · Our story, people and network</span>
            <a href="#story"><span className="mono">01</span>The story</a>
            <a href="#where"><span className="mono">02</span>Where we work</a>
            <a href="#network"><span className="mono">03</span>The network</a>
            <a href="#team"><span className="mono">04</span>Team</a>
            <a href="#partners"><span className="mono">05</span>Partners</a>
            <a href="#governance"><span className="mono">06</span>Governance</a>
            <a href="#faq"><span className="mono">07</span>FAQ</a>
          </div>
        </nav>

        {/* Story */}
        <section id="story" className="section">
          <div className="container split" style={{ alignItems: "start" }}>
            <div className="stack reveal">
              <p className="eyebrow">The story</p>
              <h2 className="h-section">Why we exist</h2>
              <Photo src="west-registration.jpg" className="r-43" alt="Participants signing in at the registration table on the first morning of a bootcamp" style={{ marginTop: 12 }} />
            </div>
            <div className="stack reveal">
              <p className="lead">Around 120,000 graduates leave Cameroonian universities each year. Government, the largest single employer, can take about 3 percent. Every other formal employer takes a small fraction more. The rest are left to find their own way.</p>
              <p className="body">At least 14,000 attempt to leave the country each year. Most aim for Europe or North America, many by irregular routes, and not all of them arrive.</p>
              <p className="body">Government policy says the answer is entrepreneurship backed by technology. Yet no university in Cameroon teaches anyone how to build a business. Students are trained to collect degrees for jobs that do not exist. The result is a country where the further you go in formal education, the more likely you are to be unemployed.</p>
              <div className="card" style={{ background: "var(--purple-900)", color: "#fff", padding: 36 }}>
                <p style={{ fontSize: 19, lineHeight: 1.6, fontWeight: 600 }}>We do not accept that as fixed. A young man or woman anywhere in Cameroon, with a computer, a connection and the right structures around them, can build a way out for themselves, their family and their community. Mountain Hub exists to build those structures.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Where we work */}
        <section id="where" className="section bg-sky">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="Where we work" title={<>Buea, Yaoundé, <em>and all ten regions</em></>}>
              <p className="body">Our hubs are in Buea and Yaoundé. Our work is national, delivered through a network of hubs and hubspots and ten innovation communities, one in each region of Cameroon, in close partnership with Enovation Factory.</p>
            </SectionHead>
            <div className="cards two reveal-group">
              <div className="card lift">
                <span className="tag dark">Head office</span>
                <h3 className="h-card" style={{ fontSize: 30 }}>Buea</h3>
                <p className="small">PO Box 138, Buea, Cameroon<br />+237 682 37 72 37, telephone and WhatsApp<br />Space to hire and desks for coworking</p>
                <div className="foot"><a href="https://www.google.com/maps/search/?api=1&query=PO%20Box%20138%2C%20Buea%2C%20Cameroon" target="_blank" rel="noopener noreferrer" className="textlink">Open in maps<span className="sr-only"> (opens in a new tab)</span></a></div>
              </div>
              <div className="card lift">
                <span className="tag">Hub</span>
                <h3 className="h-card" style={{ fontSize: 30 }}>Yaoundé</h3>
                <p className="small">Nouvelle Route Bastos, adjacent to the World Bank office, Enovation Factory, Yaoundé, Cameroon<br />+237 682 37 72 37, telephone and WhatsApp</p>
                <div className="foot"><a href="https://www.google.com/maps/search/?api=1&query=Nouvelle%20Route%20Bastos%2C%20Enovation%20Factory%2C%20Yaound%C3%A9%2C%20Cameroon" target="_blank" rel="noopener noreferrer" className="textlink">Open in maps<span className="sr-only"> (opens in a new tab)</span></a></div>
              </div>
            </div>
            <div className="stack" style={{ gap: 24 }}>
              <p className="eyebrow center reveal">Ten regions</p>
              <CameroonMap hq={["South-West", "Centre"]} items={Object.keys(CITIES).map((r) => ({ region: r }))} />
            </div>
            <div className="center reveal"><Link href="/programmes#communities" className="pill pill-dark">See the communities</Link></div>
          </div>
        </section>

        {/* Network */}
        <section id="network" className="section bg-purple on-dark">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="The network" title="What we have built">
              <p className="body">Mountain Hub operates several structures, each addressing a different part of the market.</p>
            </SectionHead>
            <div className="cards five reveal-group">
              {NETWORK.map((n) => (
                <div key={n.name} className={`card lift${n.dev ? " dashed" : ""}`} style={{ padding: 28, ...(n.dev ? { color: "#fff" } : {}) }}>
                  <span className="mono" style={{ fontSize: 11, color: n.dev ? "#f0a860" : "var(--muted)" }}>{n.tag.toUpperCase()}</span>
                  <h3 className="h-small" style={n.dev ? { color: "#fff" } : undefined}>{n.name}</h3>
                  <p className="small" style={n.dev ? { color: "rgba(255,255,255,.82)" } : undefined}>{n.text}</p>
                  {n.link && <a href={n.link[1]} className="textlink foot" style={n.dev ? { color: "var(--orange-soft)" } : undefined}>{n.link[0]}</a>}
                </div>
              ))}
            </div>
            <p className="body center narrow reveal">Five structures, each addressing a different pillar. The diaspora pillar is the one we have not yet built against, and we would rather say so than claim otherwise.</p>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="section">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="Team" title="Who does the work">
              <p className="body">The leadership team across Mountain Hub and MHTECH, our venture studio.</p>
            </SectionHead>
            <div className="cards five reveal-group">
              {TEAM.map(([name, role, bio, , photo]) => (
                <div key={name} className="team-card">
                  <div className="team-photo">
                    <img src={img(photo)} alt={`Portrait of ${name}`} loading="lazy" />
                  </div>
                  <div className="team-body">
                    <h3 className="h-small">{name}</h3>
                    <p className="eyebrow" style={{ letterSpacing: ".06em" }}>{role}</p>
                    <p className="small">{bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section id="partners" className="section bg-sunk">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <SectionHead eyebrow="Partners" title="Everyone we work with" />
            <div className="stack-lg reveal-group" style={{ gap: 32 }}>
              {PARTNERS.map(([group, logos]) => (
                <div key={group} className="split" style={{ gridTemplateColumns: "minmax(0,.35fr) minmax(0,1fr)", gap: 24, alignItems: "center" }}>
                  <h3 className="h-small">{group}</h3>
                  <div className="logo-grid">
                    {logos.map(([f, n]) => <div key={n} className="logo-chip"><img src={img(f)} alt={n} /></div>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* People and partnerships */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <SectionHead eyebrow="People and partnerships" title="Building together, in every region.">
              <p className="body">A look at the community, collaboration and learning that power our work.</p>
            </SectionHead>
            <div className="cards reveal-group">
              <Photo src="summit-expo.jpg" className="r-tall" alt="Two participants talking at an exhibition at the Cameroon International Tech Summit" />
              <Photo src="summit-room.jpg" className="r-tall" alt="Participants seated in a meeting room at a technology event" />
              <Photo src="far-north.jpg" className="r-tall" alt="A participant taking notes at a table during the Maroua innovation bootcamp" />
            </div>
          </div>
        </section>

        {/* Governance */}
        <section id="governance" className="section tight bg-sky">
          <div className="container split" style={{ alignItems: "start" }}>
            <div className="stack reveal">
              <p className="eyebrow">Governance</p>
              <h2 className="h-section">Governance and accountability</h2>
            </div>
            <div className="stack reveal">
              <p className="body">Registered as Mountain Hub. Founded in 2020, operating from Buea and Yaoundé, Cameroon. [Registration number, legal form and country of registration to supply.]</p>
              <p className="body">Mountain Hub is grant and partnership funded. [Board or governance structure to supply.]</p>
              <p className="body">We count our results against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+, and we publish the method in full.</p>
              <div><Link href="/methodology" className="pill pill-outline">How we count</Link></div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <div className="container split" style={{ alignItems: "start", gridTemplateColumns: "minmax(0,.7fr) minmax(0,1.3fr)" }}>
            <div className="stack reveal">
              <p className="eyebrow">FAQ</p>
              <h2 className="h-section">Questions people ask</h2>
            </div>
            <div className="faq reveal">
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <div><p className="body">{a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
