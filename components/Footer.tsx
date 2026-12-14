import Link from "next/link";
import { withBase } from "@/lib/base";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="top">
          <div className="brandcol">
            <img src={withBase("/images/mh-light.png")} alt="Mountain Hub" />
            <p className="small" style={{ color: "rgba(255,255,255,.82)", maxWidth: 340 }}>
              Building the companies, the skills and the market of Cameroon&apos;s digital economy.
            </p>
            <div className="follow">
              <h4>Follow</h4>
              <div className="follow-links">
                <a href="https://www.linkedin.com/company/mountainhub">LinkedIn</a>
                <a href="https://www.facebook.com/mountainhubb">Facebook</a>
                <a href="https://www.instagram.com/mountainhubb">Instagram</a>
              </div>
            </div>
            <address className="footer-address">
              <b>Mountain Hub</b><br />
              Buea: Great Soppo, PO Box 138<br />
              Yaounde: Nouvelle Route Bastos, Enovation Factory<br />
              Phone and Whatsapp: <a href="tel:+237682377237">+237 682 37 72 37</a><br />
              Email: <a href="mailto:hq@mountainhub.africa">hq@mountainhub.africa</a>
            </address>
          </div>
          <div className="cols">
            <div>
              <h4>Explore</h4>
              <Link href="/programmes">Programmes</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/about">About</Link>
              <Link href="/insights#events">Events</Link>
            </div>
            <div>
              <h4>Work with us</h4>
              <Link href="/partner">Partner with us</Link>
              <Link href="/partner/talent">Hire our talent</Link>
              <Link href="/partner#route-sponsor">Sponsor CITS</Link>
              <Link href="/partner#route-invest">Invest</Link>
              <Link href="/partner#route-sponsor">Book the space</Link>
              <Link href="/contact">Become a mentor</Link>
              <Link href="/apply">Apply to a programme</Link>
            </div>
            <div>
              <h4>Our network</h4>
              <a href="https://startupcameroon.cm/">Startup Cameroon<small>startupcameroon.cm</small></a>
              <a href="https://citscm.com/">Cameroon International Tech Summit<small>citscm.com</small></a>
              <a href="https://mocu.digital/">MOCU<small>mocu.digital</small></a>
              <a href="https://manangels.org/">Manangels<small>manangels.org</small></a>
            </div>
            <div>
              <h4>Organisation</h4>
              <Link href="/contact">Contact</Link>
              <Link href="/methodology">How we count</Link>
              <a href="#">Press</a>
              <Link href="/contact#careers">Careers</Link>
            </div>
          </div>
        </div>

        <form className="news">
          <div className="stack" style={{ gap: 8 }}>
            <h4 style={{ margin: 0, fontSize: 19 }}>Funding and market insights, monthly.</h4>
            <p className="small" style={{ color: "rgba(255,255,255,.78)" }}>
              What we are learning about building a digital economy in Cameroon. No more than one email a month.
            </p>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <label className="field" htmlFor="footer-email" style={{ color: "#fff" }}>Email address</label>
            <div className="inline-form field">
              <input id="footer-email" type="email" autoComplete="email" />
              <button type="button" className="pill pill-orange">Subscribe</button>
            </div>
            <p style={{ fontSize: 12, color: "var(--sky)" }}>We will not share your address. Unsubscribe in one click.</p>
          </div>
        </form>

        <div className="bottom">
          <p>© 2026 Mountain Hub. All rights reserved.</p>
          <nav aria-label="Legal" className="legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
