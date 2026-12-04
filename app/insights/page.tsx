import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Insights | Mountain Hub" };

export default function Page() {
  return (
    <div className="pg-insights">
    <Header active="Insights" />
    
    {/* Hero */}
    <section style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "96px", "paddingBottom": "64px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
        <p className="eb" style={{"color": "#C62F00"}}>Insights</p>
        <h1 style={{"margin": "0", "fontSize": "68px", "lineHeight": "70px", "fontWeight": "800", "letterSpacing": "-.025em", "color": "#29003C", "maxWidth": "960px"}}>How we think about building a market</h1>
        <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "color": "#44384A", "maxWidth": "760px"}}>We publish what we learn, including the parts that are not flattering. If you are working on any pillar of this market, we would rather you had our thinking than not.</p>
      </div>
    </section>
    
    {/* Anchor piece */}
    <section style={{"background": "linear-gradient(#F4F9FD 0 120px,#fff 120px)", "paddingBottom": "96px"}}>
      <div className="wrap">
        <div className="dk" style={{"background": "#29003C", "color": "#fff", "borderRadius": "16px", "padding": "56px", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
          <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
            <p className="eb" style={{"color": "#FF7A52"}}>The anchor piece</p>
            <h2 style={{"margin": "0", "fontSize": "56px", "lineHeight": "58px", "fontWeight": "800", "letterSpacing": "-.024em"}}>The Eight Pillars</h2>
            <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "29px"}}>A working digital economy is not a collection of startups. It is eight interdependent structures. We set out all eight, and rate where Cameroon stands on each.</p>
            <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "29px", "fontWeight": "700", "color": "#B4DAF4"}}>Four of the eight are waiting for institutional actors to move.</p>
            <div style={{"display": "flex", "gap": "14px", "flexWrap": "wrap", "marginTop": "8px"}}><a href="#" className="btn">Read the article</a><a href="#download" className="btn2" style={{"color": "#fff"}}>Download the full report</a></div>
          </div>
          <div style={{"flex": "1 1 440px", "minWidth": "0", "display": "flex", "flexDirection": "column"}}>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>01</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Founders and startups</span><span className="rt" style={{"color": "#F0A860"}}>Developing</span><span className="dot" style={{"background": "#F0A860"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>02</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Capital and investors</span><span className="rt" style={{"color": "#FF7A52"}}>Emerging</span><span className="dot" style={{"background": "#FF7A52"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>03</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Hubs and incubators</span><span className="rt" style={{"color": "#F0A860"}}>Developing</span><span className="dot" style={{"background": "#F0A860"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>04</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Government and policy</span><span className="rt" style={{"color": "#FF7A52"}}>Emerging</span><span className="dot" style={{"background": "#FF7A52"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>05</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Corporates and enterprise</span><span className="rt" style={{"color": "#FF7A52"}}>Emerging</span><span className="dot" style={{"background": "#FF7A52"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>06</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Talent pipelines</span><span className="rt" style={{"color": "#F0A860"}}>Developing</span><span className="dot" style={{"background": "#F0A860"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>07</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>The diaspora</span><span className="rt" style={{"color": "#FF7A52"}}>Emerging</span><span className="dot" style={{"background": "#FF7A52"}}></span></div>
            <div className="pil" style={{"borderBottomColor": "#422255"}}><span className="mono" style={{"fontSize": "12px", "color": "#B4DAF4"}}>08</span><span style={{"fontSize": "16px", "fontWeight": "700"}}>Ecosystem convening</span><span className="rt" style={{"color": "#F0A860"}}>Developing</span><span className="dot" style={{"background": "#F0A860"}}></span></div>
            <p className="mono" style={{"margin": "16px 0 0", "fontSize": "12px", "lineHeight": "18px", "color": "#B4DAF4"}}>Emerging: structures exist in fragments or not at all. Developing: they function, at insufficient scale. Established: they reproduce without intervention. No pillar in Cameroon is established.</p>
          </div>
        </div>
      </div>
    </section>
    
    {/* Everything else */}
    <section style={{"background": "#F9F8F9"}}>
      <div className="wrap" style={{"paddingTop": "104px", "paddingBottom": "104px", "display": "flex", "flexDirection": "column", "gap": "32px"}}>
        <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>Everything else we publish</h2>
        <div role="group" aria-label="Filter" style={{"display": "flex", "gap": "10px", "flexWrap": "wrap"}}>
          <button type="button" className="chip" style={{"background": "#29003C", "color": "#fff", "borderColor": "#29003C"}}>All</button><button type="button" className="chip">Market building</button><button type="button" className="chip">Funding</button><button type="button" className="chip">Talent</button><button type="button" className="chip">Policy</button><button type="button" className="chip">Mountain Hub news</button><button type="button" className="chip">Events</button>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(320px, 100%), 1fr))", "gap": "20px"}}>
          <article style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
            <img src={withBase("/images/bertoua-3.jpg")} alt="Participants at the Bertoua Innovation Bootcamp" style={{"width": "100%", "height": "200px", "objectFit": "cover", "display": "block"}} />
            <div style={{"padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px", "flex": "1"}}><span className="eb" style={{"color": "#C62F00"}}>Market building</span><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Call for Applications IYBA WE4A</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Women lead Green Acceleration Program</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>2 November 2026 · 1 min read</p></div>
          </article>
          <article style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
            <img src={withBase("/images/summit-expo.jpg")} alt="Participants in conversation at the Cameroon International Tech Summit" style={{"width": "100%", "height": "200px", "objectFit": "cover", "display": "block"}} />
            <div style={{"padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px", "flex": "1"}}><span className="eb" style={{"color": "#C62F00"}}>Mountain Hub news</span><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Can Technology Make Driving Safer? How Yango Is Using Data to Tackle Reckless Driving in Cameroon</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>What if technology could tell when a driver is repeatedly driving unsafely before that behaviour becomes a serious incident.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>28 October 2026 · 4 min read</p></div>
          </article>
          <article style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
            <img src={withBase("/images/summit-room.jpg")} alt="Participants seated in a meeting room at a technology event" style={{"width": "100%", "height": "200px", "objectFit": "cover", "display": "block"}} />
            <div style={{"padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px", "flex": "1"}}><span className="eb" style={{"color": "#C62F00"}}>Market building</span><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>The Eight Pillars</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>A model of what a working digital economy requires, and a rating of where Cameroon stands on each of its eight structural pillars.</p><p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164"}}>1 October 2026 · 25 min read</p></div>
          </article>
        </div>
      </div>
    </section>
    
    {/* Events */}
    <section id="events" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
        <div style={{"flex": "1 1 360px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Events</p>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>Where we will be</h2>
          <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "26px", "color": "#44384A"}}>Upcoming events first, then what has already happened. Around the 2026 summit, 1,008 innovators trained across all ten regions. The strongest 150 brought to Yaoundé with costs covered, briefed to close deals. All 150 entered the CITS Incubator. Three winners were accompanied to the German African Business Summit in Ghana.</p>
          <Link href="/partner#sponsor" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>Sponsor an event</Link>
        </div>
        <div style={{"flex": "1.6 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column"}}>
          <div className="ev"><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "32px", "lineHeight": "34px", "fontWeight": "800", "color": "#29003C"}}>2028</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#fff", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px", "alignSelf": "flex-start"}}>Upcoming</span></div><div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Regional hackathons and innovation bootcamps</h3><p className="mono" style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>1 January 2028</p><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Ten regional hackathons and ten regional bootcamps, plus a national hackathon for 350 entrepreneurs and a national bootcamp for 150. Each can be sponsored individually.</p><a href="https://citscm.com/" style={{"fontSize": "14px", "fontWeight": "700"}}>Details on citscm.com ↗</a></div></div>
          <div className="ev"><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "32px", "lineHeight": "34px", "fontWeight": "800", "color": "#29003C"}}>2028</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>Yaoundé</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#fff", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px", "alignSelf": "flex-start"}}>Upcoming</span></div><div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Cameroon International Tech Summit, third edition</h3><p className="mono" style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>26 – 28 October 2028</p><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Sponsorship, exhibition space and speaking positions are available. [Dates to confirm.]</p><a href="https://citscm.com/" style={{"fontSize": "14px", "fontWeight": "700"}}>Details on citscm.com ↗</a></div></div>
          <div className="ev" style={{"opacity": ".85"}}><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "32px", "lineHeight": "34px", "fontWeight": "800", "color": "#5E5164"}}>2026</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>Yaoundé</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#5E5164", "border": "1px solid #CDC8D0", "borderRadius": "4px", "padding": "2px 8px", "alignSelf": "flex-start"}}>Past</span></div><div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Cameroon International Tech Summit, second edition</h3><p className="mono" style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>15 – 17 October 2026</p><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>10,000 participants and over 200 exhibitors, with UNDP as Official Sponsor, and the American Embassy and all UN agencies in Cameroon in attendance.</p><a href="https://citscm.com/" style={{"fontSize": "14px", "fontWeight": "700"}}>What happened ↗</a></div></div>
          <div className="ev" style={{"opacity": ".85", "borderBottom": "1px solid #E5E2E7"}}><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}><span style={{"fontSize": "32px", "lineHeight": "34px", "fontWeight": "800", "color": "#5E5164"}}>2024</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>Yaoundé</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#5E5164", "border": "1px solid #CDC8D0", "borderRadius": "4px", "padding": "2px 8px", "alignSelf": "flex-start"}}>Past</span></div><div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><h3 style={{"margin": "0", "fontSize": "21px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Cameroon International Tech Summit, first edition</h3><p className="mono" style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>10 – 12 October 2024</p><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>8,000 participants over three days, with around 200 exhibitors and a 72-hour national hackathon beforehand.</p><a href="https://citscm.com/" style={{"fontSize": "14px", "fontWeight": "700"}}>What happened ↗</a></div></div>
        </div>
      </div>
    </section>
    
    {/* Download + newsletter */}
    <section id="download" style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "96px", "paddingBottom": "96px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(380px, 100%), 1fr))", "gap": "24px"}}>
        <form style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Gated download</p>
          <h2 style={{"margin": "0", "fontSize": "28px", "lineHeight": "34px", "fontWeight": "800", "color": "#29003C"}}>The Eight Pillars, full report</h2>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(200px, 100%), 1fr))", "gap": "12px"}}>
            <label className="f">Name *<input type="text" required /></label>
            <label className="f">Email address *<input type="email" required /></label>
            <label className="f">Organisation<input type="text" /></label>
            <label className="f">Role<input type="text" /></label>
          </div>
          <button type="button" style={{"font": "inherit", "fontSize": "17px", "fontWeight": "700", "background": "#29003C", "color": "#fff", "border": "0", "borderRadius": "4px", "minHeight": "48px", "alignSelf": "flex-start", "padding": "0 24px"}}>Download</button>
          <p style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>The link is also emailed, so you can find it again.</p>
        </form>
        <form style={{"background": "#fff", "color": "#29003C", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "36px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Newsletter</p>
          <h2 style={{"margin": "0", "fontSize": "28px", "lineHeight": "34px", "fontWeight": "800"}}>Funding and market insights, monthly</h2>
          <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#5E5164"}}>What we are learning about building a digital economy in Cameroon. No more than one email a month.</p>
          <label className="f" style={{"marginTop": "auto"}}>Email address<input type="email" /></label>
          <button type="button" style={{"font": "inherit", "fontSize": "17px", "fontWeight": "700", "background": "#29003C", "color": "#fff", "border": "0", "borderRadius": "4px", "minHeight": "48px", "alignSelf": "flex-start", "padding": "0 24px"}}>Subscribe</button>
          <p style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}>We will not share your address. Unsubscribe in one click.</p>
        </form>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
