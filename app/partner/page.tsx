import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tabs from "@/components/Tabs";
import { Hero, Photo, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Partner with us | Mountain Hub" };

const Talk = () => <div><a href="mailto:partnerships@mountainhub.africa" className="pill pill-dark">Start a conversation</a></div>;

export default function Partner() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero image="summit-guests.jpg">
          <p className="eyebrow">Partner with us</p>
          <h1 className="display">Four pillars of this market are <em>waiting for someone to move</em></h1>
          <p className="lead">Cameroon has hubs, founders and talent. What it lacks is capital infrastructure, enabling policy, corporate demand and a diaspora channel. None of those can be built by one organisation.</p>
          <p className="lead strong">If you are working on any of them, we would like to talk.</p>
        </Hero>

        <section className="section">
          <div className="container">
            <SectionHead title="Pick your route" />
            <Tabs label="Pick your route" items={[
              {
                id: "route-fund", label: "01 Fund a programme", panel: (<>
                  <div className="stack">
                    <h2 className="h-card" style={{ fontSize: 30 }}>Fund a programme</h2>
                    <p className="small strong">For development funders, donor agencies, embassies and foundations.</p>
                    <p className="body">We have delivered $1 million in grant-funded programmes with UNDP, GIZ and partners over five years, across all ten regions of Cameroon. We count results against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+, and we publish our method.</p>
                    <p className="body"><b className="strong">What we can deliver:</b> regional programme design and delivery, hackathons and bootcamps at national scale, incubation, talent programmes, ecosystem convening, and market research in a country where very little exists.</p>
                    <Talk />
                  </div>
                  <Photo src="summit-hall.jpg" className="r-43" />
                </>),
              },
              {
                id: "route-talent", label: "02 Hire our talent", panel: (<>
                  <div className="stack">
                    <h2 className="h-card" style={{ fontSize: 30 }}>Hire our talent</h2>
                    <p className="small strong">For companies in Europe, North America and across Africa.</p>
                    <p className="body">Cameroon is the only African country working natively in French and English, in a timezone that overlaps a full European working day. We train and place technology talent and we build delivery teams.</p>
                    <p className="body">Explore the capability, team models and how we work with employers on the dedicated talent page.</p>
                    <div><Link href="/partner/talent" className="pill pill-dark">See what we offer</Link></div>
                  </div>
                  <Photo src="talent.jpg" className="r-43" />
                </>),
              },
              {
                id: "route-corporate", label: "03 Partner as a corporate", panel: (<>
                  <div className="stack">
                    <h2 className="h-card" style={{ fontSize: 30 }}>Partner as a corporate</h2>
                    <p className="small strong">For banks, telecommunications operators, insurers and large enterprises.</p>
                    <p className="body">We run the MTN Startup Studio with MTN Cameroon, the first corporate venture studio in the country. It exists to show what a corporation can contribute to a startup economy beyond sponsorship.</p>
                    <p className="body" style={{ borderLeft: "3px solid var(--orange)", paddingLeft: 18, color: "var(--purple-900)", fontWeight: 600 }}>Three things a corporate can give that nobody else can at scale: distribution, revenue through procurement, and validation. A purchase order is worth more to a young company than a sponsorship cheque, and it costs you less, because you were buying something anyway.</p>
                    <p className="body"><b className="strong">What we can set up:</b> a corporate venture studio, an innovation programme, a procurement pipeline into vetted young companies, or a challenge run across our ten regional communities.</p>
                    <Talk />
                  </div>
                  <Photo src="far-north-team.jpg" className="r-43" />
                </>),
              },
              {
                id: "route-sponsor", label: "04 Sponsor an event", panel: (<>
                  <div className="stack">
                    <h2 className="h-card" style={{ fontSize: 30 }}>Sponsor an event, or book the space</h2>
                    <p className="body">The Cameroon International Tech Summit is the largest technology gathering in Cameroon. The 2024 edition drew 8,000 participants and around 200 exhibitors over three days. The 2025 edition drew 10,000 participants and over 200 exhibitors, with UNDP as Official Sponsor, and the American Embassy and all UN agencies in Cameroon in attendance.</p>
                    <p className="body">Sponsorship, exhibition space and speaking positions are available for the next edition. We also run regional hackathons and bootcamps across all ten regions, which can be sponsored individually.</p>
                    <p className="body">Our Buea and Yaoundé offices also have curated space for events, training and launches, and modern desks for dedicated teams.</p>
                    <Talk />
                  </div>
                  <Photo src="home-about.jpg" className="r-43" />
                </>),
              },
              {
                id: "route-invest", label: "05 Invest", panel: (<>
                  <div className="stack">
                    <h2 className="h-card" style={{ fontSize: 30 }}>Invest</h2>
                    <p className="small strong">For angels, funds and development finance institutions.</p>
                    <p className="body">The gap we see most clearly in Cameroon sits between $1,000 and $20,000. Too small for a fund, too large for family and friends, too early for a bank. It is the range at which an idea becomes a business that anyone else can finance, and very few structures here are equipped to fill it.</p>
                    <p className="body">We built Manangels, an angel network, to work in that range, and MOCU, a credit union for entrepreneurs. Our intention is to convert Manangels into a fund feeding MHTECH, our venture studio.</p>
                    <p className="body strong">Portfolio companies have raised $1 million between ten of them over five years.</p>
                    <Talk />
                  </div>
                  <Photo src="west-tables.jpg" className="r-43" />
                </>),
              },
            ]} />
          </div>
        </section>

        <section className="section bg-purple on-dark">
          <div className="container cards two reveal-group">
            <div className="card" style={{ padding: 48, color: "var(--ink)" }}>
              <p className="eyebrow">Partnership pack</p>
              <h2 className="h-card" style={{ fontSize: 30 }}>Our full partnership pack</h2>
              <p className="body">Our full partnership pack covers programmes, delivery capability, results, governance and the partnership models available.</p>
              <div className="foot"><a href="#" className="pill pill-orange">Download the pack</a></div>
            </div>
            <div className="card dashed" style={{ padding: 48 }}>
              <p className="eyebrow" style={{ color: "var(--orange-soft)" }}>Prefer to talk first?</p>
              <h2 className="h-card" style={{ fontSize: 30, color: "#fff" }}>Get in touch</h2>
              <p className="body" style={{ color: "rgba(255,255,255,.86)" }}><b style={{ color: "#fff" }}>Partnership Director, Mountain Hub Executive Team.</b><br /><a href="mailto:partnerships@mountainhub.africa" style={{ color: "var(--orange-soft)" }}>partnerships@mountainhub.africa</a>, +237 682 37 72 37 (WhatsApp and direct).</p>
              <div className="foot"><a href="mailto:partnerships@mountainhub.africa" className="pill pill-light">Contact Mountain Hub</a></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
