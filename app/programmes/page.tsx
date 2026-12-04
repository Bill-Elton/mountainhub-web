import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Programmes | Mountain Hub" };

export default function Page() {
  return (
    <div className="pg-programmes">
    <Header active="Programmes" />
    
    {/* Page hero */}
    <section className="hero dk" style={{"color": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "136px", "paddingBottom": "128px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
        <p className="eb" style={{"color": "#FF7A52"}}>Programmes</p>
        <h1 style={{"margin": "0", "fontSize": "68px", "lineHeight": "70px", "fontWeight": "800", "letterSpacing": "-.025em"}}>What we run</h1>
        <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "maxWidth": "720px"}}>Three lines of work, in all ten regions of Cameroon. We build the market, we build the companies, and we build the people who will staff them.</p>
      </div>
      </section>
    <section style={{"background": "#fff", "borderBottom": "1px solid #E5E2E7"}}>
      <div className="wrap" style={{"paddingTop": "28px", "paddingBottom": "28px"}}>
        <nav aria-label="Explore programmes" style={{"paddingTop": "24px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p style={{"margin": "0", "fontSize": "13px", "color": "#5E5164"}}><b style={{"color": "#29003C"}}>Explore programmes</b> · Choose an area of work</p>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(200px, 100%), 1fr))", "gap": "10px"}}>
            <a href="#ecosystem" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>01</span><br />Digital market development</span><span>↗</span></a>
            <a href="#ventures" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>02</span><br />Venture building</span><span>↗</span></a>
            <a href="#talent" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>03</span><br />Talent acceleration</span><span>↗</span></a>
            <a href="#communities" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>04</span><br />The ten communities</span><span>↗</span></a>
            <a href="#open" style={{"background": "#B4DAF4", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"fontSize": "12px"}}>05</span><br />Open for applications</span><span>↗</span></a>
          </div>
        </nav>
      </div>
    </section>
    
    {/* Line one */}
    <section id="ecosystem" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "64px"}}>
        <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Line one</p>
          <h2 className="h2">Digital market development</h2>
          <p className="p">A brilliant entrepreneur with a great idea, operating in a broken market, will still fail. So one of our central tasks is to build a market that works, connecting the players so that a young person anywhere in Cameroon has the tools to create, to build and to innovate their way into work.</p>
          <p className="p">To do that we use a model of eight pillars. A working digital economy needs all eight, and Cameroon currently has none of them fully established. We publish that assessment openly.</p>
          <Link href="/insights" style={{"fontSize": "15px", "fontWeight": "700"}}>Read the eight pillars →</Link>
        </div>
        <div style={{"flex": "1 1 460px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}><figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px"}}><img src={withBase("/images/digital-market.jpg")} alt="Participants working on a laptop together at a Cameroon International Tech Summit session" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure><div style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
          <h3 style={{"margin": "0 0 10px", "fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>What we run under this line:</h3>
          <p style={{"margin": "0", "padding": "14px 0", "borderTop": "1px solid #E5E2E7", "fontSize": "15px", "lineHeight": "23px"}}>Regional hackathons in all ten regions, plus a national hackathon. The most recent national edition brought 350 entrepreneurs to Yaoundé.</p>
          <p style={{"margin": "0", "padding": "14px 0", "borderTop": "1px solid #E5E2E7", "fontSize": "15px", "lineHeight": "23px"}}>Regional innovation bootcamps in all ten regions, plus a national bootcamp for 150 entrepreneurs.</p>
          <p style={{"margin": "0", "padding": "14px 0", "borderTop": "1px solid #E5E2E7", "fontSize": "15px", "lineHeight": "23px"}}>startupcameroon.cm, the national digital directory, where we identify, map and curate every player building in Cameroon.</p>
          <p style={{"margin": "0", "padding": "14px 0", "borderTop": "1px solid #E5E2E7", "fontSize": "15px", "lineHeight": "23px"}}>The Cameroon International Tech Summit, the largest technology gathering in the country.</p>
        </div></div>
      </div>
    </section>
    
    {/* Line two */}
    <section id="ventures" style={{"background": "#F9F8F9"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "640px"}}>
            <p className="eb" style={{"color": "#C62F00"}}>Line two</p>
            <h2 className="h2">Venture support and venture building</h2>
          </div>
          <p className="p" style={{"maxWidth": "480px"}}>Startups create new markets, new products and new jobs. That has worked in other countries and it can work here, given the right conditions around them.</p>
        </div>
        <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px"}}><img src={withBase("/images/venture.jpg")} alt="A facilitator presenting to participants at the Buea Innovation Bootcamp" style={{"width": "100%", "height": "420px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
        <dl style={{"margin": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(260px, 100%), 1fr))", "gap": "20px"}}>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderTop": "3px solid #FF4000", "borderRadius": "8px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px"}}><dt style={{"fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>MHTECH, our venture studio.</dt><dd style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>We build products and take them to market ourselves, with a full engineering, product and business team. The studio is how we prove that companies can be built here rather than only supported here.</dd></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px"}}><dt style={{"fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>Incubation with AIMS Cameroon.</dt><dd style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Delivered with the African Institute for Mathematical Sciences Cameroon.</dd></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px"}}><dt style={{"fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>The MTN Startup Studio.</dt><dd style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>The first corporate venture studio in Cameroon, run with MTN Cameroon. It exists to show what a corporation can contribute to building a startup economy.</dd></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "12px"}}><dt style={{"fontSize": "19px", "lineHeight": "26px", "fontWeight": "700", "color": "#29003C"}}>The CITS Incubator.</dt><dd style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>For the 150 innovators selected from the national bootcamp during the Cameroon International Tech Summit.</dd></div>
        </dl>
        <Link href="/portfolio" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>See the portfolio</Link>
      </div>
    </section>
    
    {/* Line three */}
    <section id="talent" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "64px", "alignItems": "flex-start"}}>
        <div style={{"flex": "1 1 420px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Line three</p>
          <h2 className="h2">Technology talent acceleration</h2>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px"}}>Cameroonian universities are not keeping pace with what employers need. Students train for roles that either do not exist or will have changed by the time they graduate.</p>
          <div style={{"display": "flex", "gap": "14px", "flexWrap": "wrap", "marginTop": "8px"}}><a href="#open" className="btn">Apply to a programme</a><a href="#" className="btn2" style={{"color": "#29003C"}}>Hire our talent</a></div>
          <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px", "marginTop": "12px"}}><img src={withBase("/images/talent.jpg")} alt="Participants at laptops during a session at the Douala Innovation Bootcamp" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
        </div>
        <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px", "borderLeft": "3px solid #B4DAF4", "paddingLeft": "32px"}}>
          <p className="p">We close that gap by retraining graduates from any degree into technology and adjacent careers. A sociology graduate can become a user researcher. An anthropology graduate can become a product designer or a people manager. Almost nobody tells them so.</p>
          <p className="p">We do this because neither government nor the corporate sector is going to create jobs for 120,000 graduates a year. So we are building an outsourcing capability at scale, working with European and North American companies, on an advantage no other African country holds in the same form: we are the only country working natively in French and English, in a timezone convenient to Europe.</p>
          <p className="p" style={{"fontWeight": "700", "color": "#29003C"}}>We do not only train technology skills. We train everything needed to build or work in a technology company.</p>
        </div>
      </div>
    </section>
    
    {/* Communities */}
    <section id="communities" style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
        <div style={{"flex": "1 1 360px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>All ten regions</p>
          <h2 className="h2">Ten communities. Ten regions.</h2>
          <p className="p">Most support in Cameroon concentrates in two cities. We run innovation communities in all ten regions, because a founder in Garoua or Bertoua faces the same market failure as one in Douala, with less around them.</p>
          <p className="p" style={{"fontWeight": "700", "color": "#29003C"}}>Find the community nearest you and join it.</p>
          <div className="ph" style={{"height": "300px", "background": "#fff", "border": "1px solid #E5E2E7"}}>Map of Cameroon’s ten regions</div>
          <p className="mono" style={{"margin": "0", "fontSize": "12px", "color": "#5E5164"}}>Region boundaries: <a href="#">geoBoundaries, CC BY 3.0</a></p>
        </div>
        <div style={{"flex": "1.6 1 560px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(200px, 100%), 1fr))", "gap": "12px", "alignContent": "start"}}>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>01</span><b style={{"fontSize": "19px", "color": "#29003C"}}>Adamawa</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – Adamawa →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none", "border": "2px solid #29003C"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>02</span><b style={{"fontSize": "19px", "color": "#29003C"}}>Centre</b><span style={{"fontSize": "13px", "lineHeight": "19px", "color": "#44384A"}}>Next activity: Cameroon International Tech Summit, third edition, 26 October 2028, Yaoundé</span><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – Centre →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>03</span><b style={{"fontSize": "19px", "color": "#29003C"}}>East</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – East →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>04</span><b style={{"fontSize": "19px", "color": "#29003C"}}>Far North</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – Far North →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>05</span><b style={{"fontSize": "19px", "color": "#29003C"}}>Littoral</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – Littoral →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>06</span><b style={{"fontSize": "19px", "color": "#29003C"}}>North</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – North →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>07</span><b style={{"fontSize": "19px", "color": "#29003C"}}>North-West</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – North-West →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>08</span><b style={{"fontSize": "19px", "color": "#29003C"}}>South</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – South →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>09</span><b style={{"fontSize": "19px", "color": "#29003C"}}>South-West</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – South-West →</span></a>
          <a href="#" className="reg" style={{"textDecoration": "none"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>10</span><b style={{"fontSize": "19px", "color": "#29003C"}}>West</b><span style={{"fontSize": "14px", "fontWeight": "700", "color": "#C62F00"}}>Join – West →</span></a>
        </div>
      </div>
    </section>
    
    {/* Innovation in action */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "36px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>In the communities</p>
          <h2 className="h2">Innovation in action</h2>
          <p className="p">Scenes from innovation bootcamps, technology gatherings and workshops across the Mountain Hub ecosystem.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(220px, 100%), 1fr))", "gridAutoRows": "200px", "gap": "12px"}}>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden", "gridColumn": "span 2", "gridRow": "span 2"}}><img src={withBase("/images/bamenda-1.jpg")} alt="A facilitator addressing participants seated at tables at the Bamenda Innovation Bootcamp" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/bertoua-1.jpg")} alt="A facilitator talking with two participants at the Bertoua Innovation Bootcamp" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/bamenda-2.jpg")} alt="A participant speaking into a microphone beside a Mountain Hub banner" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/bertoua-2.jpg")} alt="Three facilitators in conversation in front of a presentation screen" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/bertoua-3.jpg")} alt="Two participants working at a laptop during the Bertoua Innovation Bootcamp" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/bamenda-3.jpg")} alt="A team pitching on stage at the Bamenda Community Challenge" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/sangmelima.jpg")} alt="Participants at tables during the Sangmélima innovation week" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/yaounde-2.jpg")} alt="A facilitator speaking to participants at the Yaoundé Innovation Bootcamp" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden"}}><img src={withBase("/images/far-north.jpg")} alt="Participants seated at tables during a regional innovation bootcamp" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "position": "relative", "borderRadius": "8px", "overflow": "hidden", "gridColumn": "span 2"}}><img src={withBase("/images/summit-room.jpg")} alt="Innovators seated in the conference room at the Cameroon International Tech Summit" style={{"width": "100%", "height": "100%", "objectFit": "cover", "display": "block"}} /></figure>
        </div>
      </div>
    </section>
    
    {/* Open for applications */}
    <section id="open" className="dk" style={{"background": "#29003C", "color": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <p className="eb" style={{"color": "#FF7A52"}}>Open now</p>
            <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em"}}>Open for applications</h2>
          </div>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#B4DAF4", "maxWidth": "520px"}}>Each programme below is currently accepting applications. If nothing fits, join a regional community and we will tell you when the next intake opens.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(520px, 100%), 1fr))", "gap": "20px"}}>
          <article style={{"background": "#fff", "color": "#1B111F", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <div style={{"display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>Programme / 1</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#29003C", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px"}}>Open</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>South-West</span></div>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>MHTech Internship</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>The MHTECHIN internship program is a 3-to-6-month structured training and live-project opportunity designed to bridge academic study with real-world software engineering and IT consulting. Interns work alongside experienced teams on business applications, cloud infrastructure, and digital transformation projects.</p>
            <p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164", "borderTop": "1px solid #E5E2E7", "paddingTop": "14px"}}>Next intake: 15 November 2026 · Applications close: 29 November 2026</p>
            <div style={{"display": "flex", "gap": "20px", "alignItems": "center", "flexWrap": "wrap"}}><a href="#" style={{"fontSize": "15px", "fontWeight": "700"}}>See the programme →</a><a href="#" className="btn2" style={{"color": "#29003C"}}>Apply now</a></div>
          </article>
          <article style={{"background": "#fff", "color": "#1B111F", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <div style={{"display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>Programme / 2</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#29003C", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px"}}>Open</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>Littoral, North-West, South-West</span></div>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>Design Bootcamp</h3>
            <p lang="fr" style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Le programme de stage MHTECHIN est une opportunité structurée de formation et de projets concrets d'une durée de 3 à 6 mois, conçue pour faire le pont entre les études académiques et le monde réel du génie logiciel et du conseil en informatique. Les stagiaires travaillent aux côtés d'équipes expérimentées sur des applications d'entreprise, des infrastructures cloud et des projets de transformation numérique.</p>
            <p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164", "borderTop": "1px solid #E5E2E7", "paddingTop": "14px"}}>Next intake: 1 December 2026 · Applications close: 30 December 2026</p>
            <div style={{"display": "flex", "gap": "20px", "alignItems": "center", "flexWrap": "wrap"}}><a href="#" style={{"fontSize": "15px", "fontWeight": "700"}}>See the programme →</a><a href="#" className="btn2" style={{"color": "#29003C"}}>Apply now</a></div>
          </article>
          <article style={{"background": "#fff", "color": "#1B111F", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <div style={{"display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>Programme / 3</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#29003C", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px"}}>Open</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>North-West, South-West</span></div>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>Call for Applications IYBA WE4A</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Key Areas: Sustainable Agriculture &amp; Agro-Processing – Renewable Energy – Circular Economy &amp; Waste Management (incl. Biomass) – Eco-Construction – Blue Economy &amp; Aquaculture – Eco-Transport &amp; Logistics – Eco-Tourism</p>
            <p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164", "borderTop": "1px solid #E5E2E7", "paddingTop": "14px"}}>Next intake: 16 November 2026 · Applications close: 26 November 2026</p>
            <div style={{"display": "flex", "gap": "20px", "alignItems": "center", "flexWrap": "wrap"}}><a href="#" style={{"fontSize": "15px", "fontWeight": "700"}}>See the programme →</a><a href="#" className="btn2" style={{"color": "#29003C"}}>Apply now</a></div>
          </article>
          <article style={{"background": "#fff", "color": "#1B111F", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <div style={{"display": "flex", "gap": "10px", "alignItems": "center", "flexWrap": "wrap"}}><span className="mono" style={{"fontSize": "12px", "color": "#5E5164"}}>Programme / 4</span><span style={{"fontSize": "12px", "fontWeight": "700", "color": "#29003C", "background": "#1F6F8B", "borderRadius": "4px", "padding": "3px 8px"}}>Open</span><span style={{"fontSize": "13px", "fontWeight": "700", "color": "#5E5164"}}>All ten regions</span></div>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>National Innovation Bootcamp</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>The 150 strongest innovators from the ten regional bootcamps, brought to Yaoundé with costs covered and briefed to close deals at the summit.</p>
            <p className="mono" style={{"margin": "auto 0 0", "fontSize": "12px", "color": "#5E5164", "borderTop": "1px solid #E5E2E7", "paddingTop": "14px"}}>Next intake: 1 January 2027 · Applications close: 3 March 2027</p>
            <div style={{"display": "flex", "gap": "20px", "alignItems": "center", "flexWrap": "wrap"}}><a href="#" style={{"fontSize": "15px", "fontWeight": "700"}}>See the programme →</a><a href="#" className="btn2" style={{"color": "#29003C"}}>Apply now</a></div>
          </article>
        </div>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
