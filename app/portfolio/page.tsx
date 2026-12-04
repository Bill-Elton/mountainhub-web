import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Portfolio | Mountain Hub" };

export default function Page() {
  return (
    <div className="pg-portfolio">
    <Header active="Portfolio" />
    
    {/* Hero */}
    <section className="hero dk" style={{"color": "#fff"}}>
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center", "paddingTop": "136px", "paddingBottom": "128px"}}>
        <div style={{"flex": "0 1 760px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
          <p className="eb" style={{"color": "#FF7A52"}}>Portfolio</p>
          <h1 style={{"margin": "0", "fontSize": "68px", "lineHeight": "70px", "fontWeight": "800", "letterSpacing": "-.025em"}}>500 companies. Here are some of them.</h1>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "maxWidth": "640px"}}>We have supported 500 companies across Cameroon since 2020. Around half are still trading, employing an average of four people each. Between ten of them they have raised $1 million over five years.</p>
        </div>
        
      </div>
    </section>
    
    {/* What counts */}
    <section style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "44px", "paddingBottom": "44px", "display": "flex", "flexWrap": "wrap", "gap": "24px 48px", "alignItems": "baseline"}}>
        <h2 style={{"margin": "0", "flex": "0 0 auto", "fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>What counts as supported</h2>
        <p style={{"margin": "0", "flex": "1 1 520px", "fontSize": "15px", "lineHeight": "24px", "color": "#44384A"}}>A company counts as supported when it has completed a Mountain Hub programme of four weeks or more, received studio or investment support, or been built inside MHTECH or a corporate studio we operate. Attending a hackathon or a summit does not count.</p>
        <a href="#" style={{"fontSize": "15px", "fontWeight": "700"}}>How we count →</a>
      </div>
    </section>
    
    {/* The portfolio */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "96px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "32px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>The portfolio</h2>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>Filter by sector, region, stage, year or programme.</p>
        </div>
        <form style={{"background": "#F9F8F9", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "20px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(170px, 100%), 1fr))", "gap": "14px", "alignItems": "end"}}>
          <label className="sel">Sector<select><option>All sectors</option><option>Cloud and tooling</option><option>Supply chain</option><option>Fintech</option><option>Agritech</option><option>Edtech</option><option>Healthtech</option><option>E-commerce</option><option>Logistics and mobility</option><option>Energy and climate</option><option>Media and creative</option><option>Other</option></select></label>
          <label className="sel">Region<select><option>All regions</option><option>Adamawa</option><option>Centre</option><option>East</option><option>Far North</option><option>Littoral</option><option>North</option><option>North-West</option><option>West</option><option>South</option><option>South-West</option></select></label>
          <label className="sel">Stage<select><option>All stages</option><option>Idea</option><option>Building</option><option>Trading</option></select></label>
          <label className="sel">Year supported<select><option>All years</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></label>
          <label className="sel">Programme<select><option>All programmes</option></select></label>
          <div style={{"display": "flex", "gap": "12px", "alignItems": "center"}}><button type="button" style={{"font": "inherit", "fontSize": "15px", "fontWeight": "700", "background": "#29003C", "color": "#fff", "border": "0", "borderRadius": "4px", "padding": "0 18px", "minHeight": "44px"}}>Show companies</button><button type="button" style={{"font": "inherit", "fontSize": "14px", "fontWeight": "700", "background": "none", "border": "0", "color": "#C62F00", "minHeight": "44px"}}>Clear all</button></div>
        </form>
        <p className="mono" style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>11 companies</p>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(270px, 100%), 1fr))", "gap": "16px"}}>
          <article className="co"><span className="tag">Supply chain</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Afridex</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Standardized timber and cocoa traceability paperwork digitization connecting port customs brokers in Kribi.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>South · Supported 2023</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Afridex →</a></article>
          <article className="co"><span className="tag">Fintech</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Bridges</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Cross-border trade credit verification protocol enabling informal exporters to finance wholesale coffee shipments.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>South-West · Supported 2021</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Bridges →</a></article>
          <article className="co"><span className="tag">Healthtech</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>HealthPoint</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>SMS and USSD prescription verification connecting community pharmacies in Bamenda with verified pharmaceutical distributors.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>North-West · Supported 2022</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: HealthPoint →</a></article>
          <article className="co"><span className="tag">Logistics and mobility</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Injira</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>On-demand freight dispatch aggregating intercity truck cargo between Douala port and inland supply depots.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>Littoral · Supported 2022</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Injira →</a></article>
          <article className="co"><span className="tag">Edtech</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Inreach</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Localized school management and fee remittance platform serving secondary institutions in Yaoundé and surrounding districts.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>Centre · Supported 2023</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Inreach →</a></article>
          <article className="co"><span className="tag">Fintech</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>KoloPay</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Micro-savings and community rotary finance digitizer for traditional tontine groups across Douala and Bafoussam.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>West · Supported 2023</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: KoloPay →</a></article>
          <article className="co"><span className="tag">E-commerce</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Kwismo</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Social commerce enablement suite providing storefront catalogs, WhatsApp automated inventory, and local rider dispatch.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>Centre · Supported 2022</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Kwismo →</a></article>
          <article className="co"><span className="tag">Agritech</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Ndemri</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Automated cold-chain monitoring sensors and warehouse booking for perishable produce in the Western Highlands.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>West · Supported 2023</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Ndemri →</a></article>
          <article className="co"><div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}><span className="tag">Fintech</span><span style={{"fontSize": "11px", "fontWeight": "700", "color": "#fff", "background": "#1F6F8B", "borderRadius": "4px", "padding": "2px 7px"}}>Acquired</span></div><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>PayLink CM</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>API gateway for point-of-sale utility bills in Douala. Successfully acquired by a regional banking consortium in Q3 2023.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>Littoral · Supported 2020</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: PayLink CM →</a></article>
          <article className="co"><span className="tag">Cloud and tooling</span><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>Ubuntu-X</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Decentralized software tooling and talent cloud matching Cameroon's best engineers with European scaleups.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>South-West · Supported 2022</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: Ubuntu-X →</a></article>
          <article className="co" style={{"background": "#F9F8F9"}}><div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}><span className="tag">Logistics and mobility</span><span style={{"fontSize": "11px", "fontWeight": "700", "color": "#fff", "background": "#5E5164", "borderRadius": "4px", "padding": "2px 7px"}}>Closed</span></div><h3 style={{"margin": "0", "fontSize": "21px", "fontWeight": "800", "color": "#29003C"}}>ZoraDeliver</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "22px", "color": "#44384A"}}>Last-mile grocery delivery in Buea. Ceased operations in late 2022 following margin compression and high cold-storage fuel overheads.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>South-West · Supported 2021</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>See the profile: ZoraDeliver →</a></article>
        </div>
      </div>
    </section>
    
    {/* Founders */}
    <section style={{"background": "#B4DAF4", "color": "#29003C"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>The founders</p>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em"}}>The people building</h2>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>Behind every company is somebody who decided to build rather than wait.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(380px, 100%), 1fr))", "gap": "20px"}}>
          <figure style={{"margin": "0", "background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "24px"}}><blockquote style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "color": "#1B111F"}}>“Mountain Hub transformed Ubuntu X from an idea into a structured business. Through mentorship, accountability, strategic connections, and market insights, we learned to understand customers, refine our business model, navigate regulations, and build a stronger foundation for sustainable growth.”</blockquote><figcaption style={{"marginTop": "auto", "fontSize": "14px", "lineHeight": "20px", "color": "#1B111F", "borderTop": "1px solid #E5E2E7", "paddingTop": "18px"}}><b>Songfack, D. Manuel</b><br /><span style={{"color": "#5E5164"}}>Co-Founder, Ubuntu-X</span></figcaption></figure>
          <figure style={{"margin": "0", "background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "24px"}}><blockquote style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "color": "#1B111F"}}>“We started without ideal conditions, but with a room at CITS, Mountain Hub’s network, and UNDP’s belief in our vision. That early credibility gave us a foundation. Everything since has been driven by persistence and a refusal to give up.”</blockquote><figcaption style={{"marginTop": "auto", "fontSize": "14px", "lineHeight": "20px", "color": "#1B111F", "borderTop": "1px solid #E5E2E7", "paddingTop": "18px"}}><b>Duclair Fopa Kuete</b><br /><span style={{"color": "#5E5164"}}>Co-Founder &amp; CEO, Inreach</span></figcaption></figure>
        </div>
      </div>
    </section>
    
    {/* Beyond */}
    <section style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "104px", "paddingBottom": "104px", "display": "flex", "flexWrap": "wrap", "gap": "32px 64px", "alignItems": "center", "justifyContent": "space-between"}}>
        <div style={{"flex": "1 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Beyond our portfolio</p>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>The whole market, mapped</h2>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>Our portfolio is one part of a larger market. We built startupcameroon.cm to identify, map and curate every player building in Cameroon’s digital economy, whether we work with them or not.</p>
        </div>
        <a href="https://startupcameroon.cm/" className="btn">Visit Startup Cameroon ↗</a>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
