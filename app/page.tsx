import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tabs from "@/components/Tabs";
import Quotes from "@/components/Quotes";
import { Arrow, Hero, Photo, PhotoBand, SectionHead, img } from "@/components/ui";

export const metadata: Metadata = { title: "Mountain Hub | Building Cameroon’s digital economy" };

const PARTNERS: [string, string][] = [
  ["logo-undp.svg", "UNDP"], ["logo-giz.png", "GIZ"], ["logo-mtn.svg", "MTN Cameroon"],
  ["logo-minpostel.png", "Ministry of Posts and Telecommunications"], ["logo-aims.png", "AIMS Cameroon"],
  ["logo-afrilabs.png", "AfriLabs"], ["logo-google.png", "Google for Startups"], ["logo-aws.png", "AWS"],
  ["logo-enovation.png", "Enovation Factory"],
];

const QUOTES = [
  {
    kind: "Development partner", initials: "MH", name: "Martin Hart-Hansen",
    role: "Deputy Resident Representative at UNDP in Cameroon, UNDP-Cameroon",
    text: "“Mountain Hub demonstrates how innovation and entrepreneurship can drive sustainable development in Cameroon. Through our partnership, we are supporting local talent, strengthening entrepreneurial ecosystems, and creating opportunities for young innovators to develop solutions that address real challenges and transform communities.”",
  },
  {
    kind: "Portfolio founder", initials: "SD", name: "Songfack, D. Manuel", role: "Co-Founder, Ubuntu-X",
    text: "“Mountain Hub transformed Ubuntu X from an idea into a structured business. Through mentorship, accountability, strategic connections, and market insights, we learned to understand customers, refine our business model, navigate regulations, and build a stronger foundation for sustainable growth.”",
  },
  {
    kind: "Portfolio founder", initials: "DF", name: "Duclair Fopa Kuete", role: "Co-Founder & CEO, Inreach",
    text: "“We started without ideal conditions, but with a room at CITS, Mountain Hub’s network, and UNDP’s belief in our vision. That early credibility gave us a foundation. Everything since has been driven by persistence and a refusal to give up.”",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero align="center" slides={["home-hero.jpg", "summit-hall.jpg", "venture.jpg", "bamenda-3.jpg", "digital-market.jpg"]}>
          <p className="eyebrow">Cameroon’s digital economy</p>
          <h1 className="display">120,000 graduates yearly. <em>Fewer than 5% find formal jobs.</em></h1>
          <p className="lead">Every year Cameroon’s universities produce around 120,000 graduates. Between 2 and 5 percent enter formal employment in their first year. Across the economy, 86.6 percent of all jobs are informal.</p>
          <p className="lead strong">Mountain Hub builds the companies, the skills and the market that absorb the rest.</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link href="/partner" className="pill pill-orange">Partner with us <Arrow /></Link>
            <Link href="/programmes" className="pill pill-ghost">See our programmes</Link>
          </div>
          <p className="source" style={{ maxWidth: 560 }}>Figures compiled from MINESUP and the National Institute of Statistics of Cameroon (EESI3, 2022). Full sourcing on our <a href="#">methodology page</a>.</p>
        </Hero>

        {/* Statement + the model, as tabbed paths */}
        <section className="section">
          <div className="container">
            <SectionHead title={<>A young person with a computer, a connection and <em>the right structures</em> around them can build a way out.</>}>
              <p className="lead strong">Most of Cameroon has the first two. We build the third.</p>
              <p className="body">Mountain Hub is architecting a national digital economy where technology is a route to work, to ownership and to a decent life. Not in two cities. In all ten regions.</p>
            </SectionHead>

            <div style={{ marginTop: 96 }}>
              <SectionHead eyebrow="The model" title="Three things we do">
                <p className="body">A brilliant founder with a great idea, operating in a broken market, still fails. So we work on the market and the companies at the same time.</p>
              </SectionHead>
              <Tabs label="Three things we do" items={[
                {
                  id: "market", label: "01 Digital market development", panel: (<>
                    <div className="stack">
                      <span className="mono" style={{ color: "var(--orange-ink)", fontWeight: 700 }}>01 /</span>
                      <h3 className="h-card" style={{ fontSize: 30 }}>Digital market development</h3>
                      <p className="body">Ten innovation communities across ten regions. Regional and national hackathons and bootcamps. startupcameroon.cm, the national directory that maps every player building here. The Cameroon International Tech Summit, where all of them sit in one room.</p>
                      <p className="body">Our work is organised around eight pillars, and we publish that model openly.</p>
                      <div><Link href="/programmes#ecosystem" className="pill pill-dark">Explore <Arrow /></Link></div>
                    </div>
                    <Photo src="digital-market.jpg" className="r-43" />
                  </>),
                },
                {
                  id: "ventures", label: "02 Venture support and venture building", panel: (<>
                    <div className="stack">
                      <span className="mono" style={{ color: "var(--orange-ink)", fontWeight: 700 }}>02 /</span>
                      <h3 className="h-card" style={{ fontSize: 30 }}>Venture support and venture building</h3>
                      <p className="body">MHTECH, our venture studio, with a full engineering, product and business team building products and taking them to market. Incubation with AIMS Cameroon. The MTN Startup Studio, the first corporate venture studio in Cameroon. The CITS Incubator.</p>
                      <div><Link href="/programmes#ventures" className="pill pill-dark">Explore <Arrow /></Link></div>
                    </div>
                    <Photo src="venture.jpg" className="r-43" />
                  </>),
                },
                {
                  id: "talent", label: "03 Technology talent acceleration", panel: (<>
                    <div className="stack">
                      <span className="mono" style={{ color: "var(--orange-ink)", fontWeight: 700 }}>03 /</span>
                      <h3 className="h-card" style={{ fontSize: 30 }}>Technology talent acceleration</h3>
                      <p className="body">Universities train people for jobs that do not exist. We retrain graduates from any degree into technology and adjacent roles, in Cameroon or remote.</p>
                      <p className="body">Cameroon is the only African country working natively in French and English, in a timezone convenient to Europe. We are building outsourced delivery capability on that advantage.</p>
                      <div><Link href="/programmes#talent" className="pill pill-dark">Explore <Arrow /></Link></div>
                    </div>
                    <Photo src="talent.jpg" className="r-43" />
                  </>),
                },
              ]} />
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section bg-purple on-dark">
          <div className="container split">
            <div className="stack reveal">
              <p className="eyebrow">About Mountain Hub</p>
              <h2 className="h-section">Built from <em>experience and necessity</em></h2>
              <p className="lead">Mountain Hub was founded in 2020 to build a startup economy in Cameroon that did not yet exist.</p>
              <p className="body">We operate from Buea and Yaoundé, and across the country through a network of hubs and hubspots, in close partnership with Enovation Factory. We are a member of AfriLabs and a delivery partner to UNDP, GIZ and MTN.</p>
              <p className="body">We do not run a coworking space with a logo on the door. We build the structures a market needs in order to produce companies: the capital, the convening, the talent and the companies themselves.</p>
              <div><Link href="/about" className="pill pill-light">More about Mountain Hub <Arrow /></Link></div>
            </div>
            <Photo src="home-about.jpg" className="r-tall reveal" alt="Organisers of the Cameroon International Tech Summit together on stage" />
          </div>
        </section>

        {/* Impact */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <SectionHead eyebrow="Impact" title={<>Six years. <em>Ten regions.</em></>}>
              <p className="body">Every figure below is counted against a published definition and verified against a record. Our method is open.</p>
            </SectionHead>
            <div className="tones reveal-group">
              <div className="tone"><span className="fig countup">10,000</span><p className="bottom">young people trained in entrepreneurship and digital skills</p></div>
              <div className="tone"><span className="fig countup">500</span><p className="bottom">startups supported across Cameroon <Link href="/portfolio" style={{ color: "#fff" }}>See the portfolio</Link></p></div>
              <div className="tone"><span className="fig"><span className="countup">1,000</span><sup>1</sup></span><p className="bottom">jobs created inside supported companies</p></div>
              <div className="tone"><span className="fig"><span className="countup">2,000</span><sup>2</sup></span><p className="bottom">people placed into digital or remote work</p></div>
            </div>
            <div className="stats reveal-group">
              <div className="stat"><span className="fig countup">30%</span><p>of those we trained have gone on to build companies</p></div>
              <div className="stat"><span className="fig countup">20%</span><p>of those we trained moved into digital or remote work</p></div>
              <div className="stat"><span className="fig countup">90%</span><p>programme completion rate</p></div>
              <div className="stat"><span className="fig">10 / 10</span><p><Link href="/programmes#communities">innovation communities, in all ten regions</Link></p></div>
              <div className="stat"><span className="fig">$1m</span><p>raised by 10 portfolio companies over 5 years</p></div>
              <div className="stat"><span className="fig">$1m</span><p>in grant funding delivered with UNDP, GIZ and partners</p></div>
              <div className="stat"><span className="fig countup">18,000</span><p>participants across two editions of the Cameroon International Tech Summit <a href="https://citscm.com/">citscm.com ↗</a></p></div>
            </div>
            <div className="notes reveal">
              <p><b>1</b> Net additional full-time equivalent roles inside those companies, evidenced against payroll or contract records. A full-time equivalent is 240 days of work. Unpaid interns and volunteers are excluded.</p>
              <p><b>2</b> People we trained who entered paid digital, technology or technology-adjacent work within twelve months of completing a programme, verified against a contract, an offer letter or a platform earnings record. People already working in technology when they joined us are counted separately as upskilled.</p>
              <p>Measured through five-year follow-up with programme alumni, on a sample, with a 75 percent response rate.</p>
              <div style={{ marginTop: 6 }}><a href="#" className="textlink">How we count <Arrow /></a></div>
            </div>
          </div>
        </section>

        {/* Authority: partner logos */}
        <section className="section tight bg-plum">
          <div className="container center stack-lg" style={{ gap: 44 }}>
            <div className="stack reveal" style={{ gap: 12 }}>
              <p className="eyebrow">Authority</p>
              <h2 className="h-section">We build with</h2>
            </div>
          </div>
          <div className="marquee" style={{ marginTop: 44 }}>
            <div className="track">
              {[...PARTNERS, ...PARTNERS].map(([f, n], i) => (
                <div className="logo-chip" key={i} aria-hidden={i >= PARTNERS.length}>
                  <img src={img(f)} alt={i < PARTNERS.length ? n : ""} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 48 }}>
            <SectionHead eyebrow="Portfolio" title="Companies we have built with" />
            <div className="cards two reveal-group">
              <div className="card grey lift">
                <h3 className="h-card">FreeMoPay</h3>
                <p className="body">A hybrid of mobile money and mobile banking, giving people and small business owners in Cameroon digital access to banking, wallets and micro-loans.</p>
              </div>
              <div className="card grey lift">
                <h3 className="h-card">Ubuntu-X</h3>
                <p className="body">Connects fragmented African mobile money systems, enabling fast, compliant cross-border payments starting from the CEMAC region.</p>
              </div>
            </div>
            <div className="center reveal"><Link href="/portfolio" className="pill pill-dark">See the portfolio <Arrow /></Link></div>
          </div>
        </section>

        {/* Recognition */}
        <section className="section bg-sunk">
          <div className="container split flip">
            <div className="stack reveal">
              <p className="eyebrow">Recognition</p>
              <h2 className="h-section">Recognition that <em>reflects our ecosystem.</em></h2>
              <p className="body">The Cameroon International Tech Summit secured UNDP as Official Sponsor in 2024 and 2026, attracting the U.S. Embassy and UN agencies in Cameroon, reinforcing its position as a leading platform for innovation and global collaboration.</p>
            </div>
            <Photo src="summit-hall.jpg" className="r-43 reveal" alt="The main hall of the Cameroon International Tech Summit, full of participants" />
          </div>
        </section>

        {/* Testimonials */}
        <section className="section">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead title="What partners and founders say">
              <p className="body">Stories from the people and organisations helping build Cameroon’s digital economy.</p>
            </SectionHead>
            <div className="reveal"><Quotes items={QUOTES} /></div>
          </div>
        </section>

        <PhotoBand image="bamenda-1.jpg">
          <h2 className="h-section" style={{ fontSize: "clamp(36px, 4.6vw, 56px)" }}>The next chapter is being built now.</h2>
          <Link href="/partner" className="pill pill-light">Partner with us <Arrow /></Link>
        </PhotoBand>
      </main>
      <Footer />
    </>
  );
}
