import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Hero } from "@/components/ui";

export const metadata: Metadata = { title: "Contact | Mountain Hub" };

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const WHO: [string, string, string][] = [
  ["General enquiries", "hq@mountainhub.africa", "+237 682 37 72 37, telephone and WhatsApp"],
  ["Partnerships", "partners@mh.mountainhub.africa", ""],
  ["Press", "operations@mh.mountainhub.africa", ""],
  ["Careers", "hq@mountainhub.africa", "Current openings listed below, or tell us what you do."],
];

const OFFICES = [
  { tag: "Head office", city: "Buea", lines: ["PO Box 138, Buea, Cameroon", "+237 682 37 72 37, telephone and WhatsApp", "Space to hire and desks for coworking"], q: "PO Box 138, Buea, Cameroon" },
  { tag: "Hub", city: "Yaoundé", lines: ["Nouvelle Route Bastos, adjacent to the World Bank office, Enovation Factory, Yaoundé, Cameroon", "+237 682 37 72 37, telephone and WhatsApp"], q: "Nouvelle Route Bastos, adjacent to the World Bank office, Enovation Factory, Yaoundé, Cameroon" },
];

export default function Contact() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero image="yaounde-2.jpg">
          <p className="eyebrow">Contact</p>
          <h1 className="display">Get in <em>touch</em></h1>
          <p className="lead">General enquiries reach <a href="mailto:hq@mountainhub.africa" style={{ color: "inherit" }}>hq@mountainhub.africa</a>. Partnership enquiries are better served by the partner form, which routes to the right owner and states a response time.</p>
          <div><Link href="/partner" className="pill pill-orange">Partner with us</Link></div>
        </Hero>

        <section className="section bg-sunk">
          <div className="container form-layout">
            <div className="stack-lg" style={{ gap: 32 }}>
              <h2 className="h-section reveal">Who to <em>reach</em></h2>
              <div className="cards two reveal-group" style={{ gap: 16 }}>
                {WHO.map(([who, email, note]) => (
                  <div key={who} className="card" style={{ padding: 28, gap: 8 }}>
                    <p className="eyebrow">{who}</p>
                    <a href={`mailto:${email}`} className="textlink" style={{ wordBreak: "break-word" }}>{email}</a>
                    {note && <p className="small">{note}</p>}
                  </div>
                ))}
              </div>
              <div className="cards two reveal-group" style={{ gap: 16 }}>
                {OFFICES.map((o) => (
                  <div key={o.city} className="card lift">
                    <span className={`tag${o.tag === "Head office" ? " dark" : ""}`}>{o.tag}</span>
                    <h3 className="h-card" style={{ fontSize: 30 }}>{o.city}</h3>
                    <p className="small">{o.lines.map((l, i) => <span key={i}>{l}<br /></span>)}</p>
                    <div className="foot">
                      <a href={maps(o.q)} className="textlink" target="_blank" rel="noopener noreferrer">
                        Open in maps<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </section>

        <section id="careers" className="section">
          <div className="container narrow stack reveal" style={{ gap: 16 }}>
            <p className="eyebrow">Careers</p>
            <h2 className="h-section">Current openings, or <em>tell us what you do</em></h2>
            <div className="card grey" style={{ padding: 32 }}>
              <p className="body">No openings are posted at the moment. We hire from our own programmes and from the regional communities, so if you have been through one of ours, say so. Tell us what you do and we will keep it on file.</p>
              <div><a href="mailto:hq@mountainhub.africa" className="pill pill-dark">hq@mountainhub.africa</a></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
