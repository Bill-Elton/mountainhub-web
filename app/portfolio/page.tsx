import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PortfolioGrid from "@/components/PortfolioGrid";
import { Hero, PhotoBand, SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Portfolio | Mountain Hub" };

export default function Portfolio() {
  return (
    <>
      <Header active="Portfolio" />
      <main id="main">
        <Hero image="portfolio-hero.jpg">
          <p className="eyebrow">Portfolio</p>
          <h1 className="display">500 companies. <em>Here are some of them.</em></h1>
          <p className="lead">We have supported 500 companies across Cameroon since 2020. Around half are still trading, employing an average of four people each. Between ten of them they have raised $1 million over five years.</p>
        </Hero>

        <section className="section tight bg-sky">
          <div className="container split" style={{ gap: 48, alignItems: "start" }}>
            <h2 className="h-section reveal">What counts as <em>supported</em></h2>
            <div className="stack reveal">
              <p className="body">A company counts as supported when it has completed a Mountain Hub programme of four weeks or more, received studio or investment support, or been built inside MHTECH or a corporate studio we operate. Attending a hackathon or a summit does not count.</p>
              <div><Link href="/methodology" className="textlink">How we count</Link></div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container stack-lg" style={{ gap: 40 }}>
            <SectionHead title="The portfolio" center={false}>
              <p className="body">Filter by sector, region, stage, year or programme.</p>
            </SectionHead>
            <PortfolioGrid />
          </div>
        </section>

        <section className="section bg-sunk">
          <div className="container stack-lg" style={{ gap: 56 }}>
            <SectionHead eyebrow="The founders" title="The people building">
              <p className="body">Behind every company is somebody who decided to build rather than wait.</p>
            </SectionHead>
            <div className="cards two reveal-group">
              <figure className="card lift" style={{ margin: 0, padding: 44 }}>
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote style={{ margin: 0, fontSize: 19, lineHeight: 1.6, fontWeight: 500, color: "var(--purple-900)" }}>“Mountain Hub transformed Ubuntu X from an idea into a structured business. Through mentorship, accountability, strategic connections, and market insights, we learned to understand customers, refine our business model, navigate regulations, and build a stronger foundation for sustainable growth.”</blockquote>
                <figcaption className="foot" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="avatar" aria-hidden="true">SD</span>
                  <span><b style={{ color: "var(--purple-900)" }}>Songfack, D. Manuel</b><br /><span className="small">Co-Founder, Ubuntu-X</span></span>
                </figcaption>
              </figure>
              <figure className="card lift" style={{ margin: 0, padding: 44 }}>
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote style={{ margin: 0, fontSize: 19, lineHeight: 1.6, fontWeight: 500, color: "var(--purple-900)" }}>“We started without ideal conditions, but with a room at CITS, Mountain Hub’s network, and UNDP’s belief in our vision. That early credibility gave us a foundation. Everything since has been driven by persistence and a refusal to give up.”</blockquote>
                <figcaption className="foot" style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="avatar" aria-hidden="true">DF</span>
                  <span><b style={{ color: "var(--purple-900)" }}>Duclair Fopa Kuete</b><br /><span className="small">Co-Founder &amp; CEO, Inreach</span></span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <PhotoBand image="summit-expo.jpg">
          <p className="eyebrow" style={{ color: "var(--orange-soft)" }}>Beyond our portfolio</p>
          <h2 className="h-section" style={{ fontSize: "clamp(34px, 4.2vw, 52px)" }}>The whole market, mapped</h2>
          <p className="lead">Our portfolio is one part of a larger market. We built startupcameroon.cm to identify, map and curate every player building in Cameroon’s digital economy, whether we work with them or not.</p>
          <a href="https://startupcameroon.cm/" className="pill pill-light">Visit Startup Cameroon</a>
        </PhotoBand>
      </main>
      <Footer />
    </>
  );
}
