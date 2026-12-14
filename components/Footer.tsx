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
          <ul className="social" aria-label="Follow Mountain Hub">
            <li><a href="https://www.linkedin.com/company/mountainhub" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
            </a></li>
            <li><a href="https://www.facebook.com/mountainhubb" target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.23 2.68.23v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
            </a></li>
            <li><a href="https://www.instagram.com/mountainhubb" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>
            </a></li>
          </ul>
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
