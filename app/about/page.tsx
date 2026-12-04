import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "About | Mountain Hub" };

export default function Page() {
  return (
    <div className="pg-about">
    <Header active="About" />
    
    {/* Hero */}
    <section className="hero dk" style={{"color": "#fff"}}>
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center", "paddingTop": "136px", "paddingBottom": "128px"}}>
        <div style={{"flex": "0 1 760px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
          <p className="eb" style={{"color": "#FF7A52"}}>About</p>
          <h1 style={{"margin": "0", "fontSize": "64px", "lineHeight": "68px", "fontWeight": "800", "letterSpacing": "-.025em"}}>Founded in 2020, from experience and necessity</h1>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "maxWidth": "620px"}}>Mountain Hub exists to build a thriving national digital economy in Cameroon, where any young person can use technology to find a path to decent work and a decent life.</p>
        </div>
      </div>
      </section>
    <section style={{"background": "#fff", "borderBottom": "1px solid #E5E2E7"}}>
      <div className="wrap" style={{"paddingTop": "28px", "paddingBottom": "28px"}}>
        <nav aria-label="Discover the organisation" style={{"paddingTop": "22px", "display": "flex", "flexWrap": "wrap", "gap": "10px 12px", "alignItems": "center"}}>
          <p style={{"margin": "0 12px 0 0", "fontSize": "13px", "color": "#5E5164"}}><b style={{"color": "#29003C"}}>Discover the organisation</b> · Our story, people and network</p>
          <a href="#story" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>01</span> The story ↗</a>
          <a href="#where" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>02</span> Where we work ↗</a>
          <a href="#network" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>03</span> The network ↗</a>
          <a href="#team" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>04</span> Team ↗</a>
          <a href="#partners" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>05</span> Partners ↗</a>
          <a href="#governance" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>06</span> Governance ↗</a>
          <a href="#faq" style={{"color": "#29003C", "textDecoration": "none", "fontSize": "14px", "fontWeight": "700", "border": "1px solid #CDC8D0", "borderRadius": "999px", "padding": "8px 14px"}}><span className="mono" style={{"color": "#5E5164"}}>07</span> FAQ ↗</a>
        </nav>
      </div>
    </section>
    
    {/* Story */}
    <section id="story" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "64px"}}>
        <div style={{"flex": "1 1 340px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>The story</p>
          <h2 className="h2">Why we exist</h2>
          <img src={withBase("/images/bertoua-2.jpg")} alt="Three participants talking in front of a presentation screen at an innovation bootcamp" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block", "marginTop": "12px"}} />
        </div>
        <div style={{"flex": "2 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "22px", "maxWidth": "760px"}}>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px"}}>Around 120,000 graduates leave Cameroonian universities each year. Government, the largest single employer, can take about 3 percent. Every other formal employer takes a small fraction more. The rest are left to find their own way.</p>
          <p className="p">At least 14,000 attempt to leave the country each year. Most aim for Europe or North America, many by irregular routes, and not all of them arrive.</p>
          <p className="p">Government policy says the answer is entrepreneurship backed by technology. Yet no university in Cameroon teaches anyone how to build a business. Students are trained to collect degrees for jobs that do not exist. The result is a country where the further you go in formal education, the more likely you are to be unemployed.</p>
          <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C", "borderLeft": "3px solid #FF4000", "paddingLeft": "22px"}}>We do not accept that as fixed. A young man or woman anywhere in Cameroon, with a computer, a connection and the right structures around them, can build a way out for themselves, their family and their community. Mountain Hub exists to build those structures.</p>
        </div>
      </div>
    </section>
    
    {/* Where we work */}
    <section id="where" style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "620px"}}>
            <p className="eb" style={{"color": "#C62F00"}}>Where we work</p>
            <h2 className="h2">Buea, Yaoundé, and all ten regions</h2>
          </div>
          <p className="p" style={{"maxWidth": "520px"}}>Our hubs are in Buea and Yaoundé. Our work is national, delivered through a network of hubs and hubspots and ten innovation communities, one in each region of Cameroon, in close partnership with Enovation Factory.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(340px, 100%), 1fr))", "gap": "20px"}}>
          <div className="card" style={{"padding": "32px"}}><span className="eb" style={{"color": "#5E5164"}}>Head office</span><h3 style={{"margin": "0", "fontSize": "28px", "fontWeight": "800", "color": "#29003C"}}>Buea</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "24px", "color": "#44384A"}}>PO Box 138, Buea, Cameroon<br />+237 682 37 72 37, telephone and WhatsApp<br />Space to hire and desks for coworking</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>Open in maps ↗</a></div>
          <div className="card" style={{"padding": "32px"}}><span className="eb" style={{"color": "#5E5164"}}>Hub</span><h3 style={{"margin": "0", "fontSize": "28px", "fontWeight": "800", "color": "#29003C"}}>Yaoundé</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "24px", "color": "#44384A"}}>Nouvelle Route Bastos, adjacent to the World Bank office, Enovation Factory, Yaoundé, Cameroon<br />+237 682 37 72 37, telephone and WhatsApp</p><a href="#" style={{"fontSize": "14px", "fontWeight": "700"}}>Open in maps ↗</a></div>
        </div>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#5E5164"}}>Ten regions</p>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(170px, 100%), 1fr))", "gap": "10px"}}>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>Adamawa</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Ngaoundéré</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>Centre</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Yaoundé</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>East</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Bertoua</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>Far North</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Maroua</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>Littoral</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Douala</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>North</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Garoua</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>North-West</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Bamenda</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>West</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Bafoussam</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>South</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Ebolowa</span></div>
            <div className="card" style={{"padding": "16px 18px", "gap": "2px"}}><b style={{"color": "#29003C"}}>South-West</b><span style={{"fontSize": "13px", "color": "#5E5164"}}>Buea</span></div>
          </div>
          <Link href="/programmes#communities" style={{"fontSize": "15px", "fontWeight": "700"}}>See the communities →</Link>
        </div>
      </div>
    </section>
    
    {/* Network */}
    <section id="network" className="dk" style={{"background": "#29003C", "color": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
            <p className="eb" style={{"color": "#FF7A52"}}>The network</p>
            <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em"}}>What we have built</h2>
          </div>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#B4DAF4", "maxWidth": "460px"}}>Mountain Hub operates several structures, each addressing a different part of the market.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(210px, 100%), 1fr))", "gap": "14px"}}>
          <div style={{"background": "#422255", "borderRadius": "8px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><span className="mono" style={{"fontSize": "11px", "color": "#B4DAF4"}}>OPERATING / 1</span><h3 style={{"margin": "0", "fontSize": "19px", "fontWeight": "700"}}>Startup Cameroon</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#E5E2E7"}}>The national ecosystem directory. We identify, map and curate every player building in Cameroon.</p><a href="https://startupcameroon.cm/" style={{"color": "#fff", "fontSize": "13px", "fontWeight": "700", "marginTop": "auto"}}>startupcameroon.cm ↗</a></div>
          <div style={{"background": "#422255", "borderRadius": "8px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><span className="mono" style={{"fontSize": "11px", "color": "#B4DAF4"}}>OPERATING / 2</span><h3 style={{"margin": "0", "fontSize": "19px", "fontWeight": "700"}}>Cameroon International Tech Summit</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#E5E2E7"}}>The largest technology gathering in the country, and the recurring moment when every stakeholder group sits in one room.</p><a href="https://citscm.com/" style={{"color": "#fff", "fontSize": "13px", "fontWeight": "700", "marginTop": "auto"}}>citscm.com ↗</a></div>
          <div style={{"background": "#422255", "borderRadius": "8px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><span className="mono" style={{"fontSize": "11px", "color": "#B4DAF4"}}>OPERATING / 3</span><h3 style={{"margin": "0", "fontSize": "19px", "fontWeight": "700"}}>MHTECH</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#E5E2E7"}}>Our venture studio, with a full engineering, product and business team. It validates for twelve weeks before writing production code.</p></div>
          <div style={{"background": "#422255", "borderRadius": "8px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><span className="mono" style={{"fontSize": "11px", "color": "#B4DAF4"}}>OPERATING / 4</span><h3 style={{"margin": "0", "fontSize": "19px", "fontWeight": "700"}}>MOCU</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#E5E2E7"}}>A credit union built for entrepreneurs.</p><a href="https://mocu.digital/" style={{"color": "#fff", "fontSize": "13px", "fontWeight": "700", "marginTop": "auto"}}>mocu.digital ↗</a></div>
          <div style={{"background": "transparent", "border": "1px dashed #7C6D83", "borderRadius": "8px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><span className="mono" style={{"fontSize": "11px", "color": "#F0A860"}}>IN DEVELOPMENT / 5</span><h3 style={{"margin": "0", "fontSize": "19px", "fontWeight": "700"}}>Manangels</h3><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#E5E2E7"}}>An angel network built for the $1,000 to $20,000 gap, which very few structures in Cameroon can fill.</p><a href="https://manangels.org/" style={{"color": "#fff", "fontSize": "13px", "fontWeight": "700", "marginTop": "auto"}}>manangels.org ↗</a></div>
        </div>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "24px", "color": "#B4DAF4", "maxWidth": "760px"}}>Five structures, each addressing a different pillar. The diaspora pillar is the one we have not yet built against, and we would rather say so than claim otherwise.</p>
      </div>
    </section>
    
    {/* Team */}
    <section id="team" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "640px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Team</p>
          <h2 className="h2">Who does the work</h2>
          <p className="p">The leadership team across Mountain Hub and MHTECH, our venture studio.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(210px, 100%), 1fr))", "gap": "20px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="ph" style={{"height": "260px"}}>Portrait · Ayuk Etta</div><h3 style={{"margin": "6px 0 0", "fontSize": "19px", "fontWeight": "700", "color": "#29003C"}}>Ayuk Etta</h3><p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>Chief Executive</p><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#44384A"}}>Over ten years in fintech and venture building. President of the Cameroon Fintech Association.</p></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="ph" style={{"height": "260px"}}>Portrait · Berlinda Esoh</div><h3 style={{"margin": "6px 0 0", "fontSize": "19px", "fontWeight": "700", "color": "#29003C"}}>Berlinda Esoh</h3><p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>Chief Operating Officer</p><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#44384A"}}>Over eight years in product development operations and product ownership.</p></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="ph" style={{"height": "260px"}}>Portrait · Mirabel Tieseh</div><h3 style={{"margin": "6px 0 0", "fontSize": "19px", "fontWeight": "700", "color": "#29003C"}}>Mirabel Tieseh</h3><p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>Chief Financial Officer</p><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#44384A"}}>Over eight years in finance and accounting.</p></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="ph" style={{"height": "260px"}}>Portrait · Martin Elong</div><h3 style={{"margin": "6px 0 0", "fontSize": "19px", "fontWeight": "700", "color": "#29003C"}}>Martin Elong</h3><p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>Innovation, Research and Development</p><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#44384A"}}>Over ten years.</p></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><div className="ph" style={{"height": "260px"}}>Portrait · Bill-Elton Ndoh</div><h3 style={{"margin": "6px 0 0", "fontSize": "19px", "fontWeight": "700", "color": "#29003C"}}>Bill-Elton Ndoh</h3><p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>User Experience Research</p><p style={{"margin": "0", "fontSize": "14px", "lineHeight": "21px", "color": "#44384A"}}>Over five years.</p></div>
        </div>
      </div>
    </section>
    
    {/* Partners */}
    <section id="partners" style={{"background": "#F9F8F9"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "36px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Partners</p>
          <h2 className="h2">Everyone we work with</h2>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(200px, 100%), 1fr))", "gap": "28px 20px"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 className="eb" style={{"color": "#5E5164"}}>Development partners</h3><div className="logo"><img src={withBase("/images/logo-undp.svg")} alt="UNDP" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div><div className="logo"><img src={withBase("/images/logo-giz.png")} alt="GIZ" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 className="eb" style={{"color": "#5E5164"}}>Government</h3><div className="logo"><img src={withBase("/images/logo-minpostel.png")} alt="Ministry of Posts and Telecommunications" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 className="eb" style={{"color": "#5E5164"}}>Corporate and delivery</h3><div className="logo"><img src={withBase("/images/logo-mtn.svg")} alt="MTN Cameroon" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 className="eb" style={{"color": "#5E5164"}}>Ecosystem and network</h3><div className="logo"><img src={withBase("/images/logo-aims.png")} alt="AIMS Cameroon" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div><div className="logo"><img src={withBase("/images/logo-enovation.png")} alt="Enovation Factory" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div><div className="logo"><img src={withBase("/images/logo-afrilabs.png")} alt="AfriLabs" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div></div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 className="eb" style={{"color": "#5E5164"}}>Technology</h3><div className="logo"><img src={withBase("/images/logo-google.png")} alt="Google for Startups" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div><div className="logo"><img src={withBase("/images/logo-aws.png")} alt="AWS" style={{"maxHeight": "50px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div></div>
        </div>
      </div>
    </section>
    
    {/* People and partnerships */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "32px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "640px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>People and partnerships</p>
          <h2 className="h2">Building together, in every region.</h2>
          <p className="p">A look at the community, collaboration and learning that power our work.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(300px, 100%), 1fr))", "gap": "14px"}}>
          <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px"}}><img src={withBase("/images/summit-expo.jpg")} alt="Participants talking at an exhibition at the Cameroon International Tech Summit" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px"}}><img src={withBase("/images/summit-room.jpg")} alt="Participants seated in a meeting room at a technology event" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
          <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px"}}><img src={withBase("/images/sangmelima.jpg")} alt="Young participants at a table during a regional innovation week" style={{"width": "100%", "height": "300px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
        </div>
      </div>
    </section>
    
    {/* Governance */}
    <section id="governance" style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "104px", "paddingBottom": "104px", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
        <div style={{"flex": "1 1 340px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Governance</p>
          <h2 className="h2">Governance and accountability</h2>
        </div>
        <div style={{"flex": "2 1 600px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px", "maxWidth": "760px"}}>
          <p className="p">Registered as Mountain Hub. Founded in 2020, operating from Buea and Yaoundé, Cameroon. [Registration number, legal form and country of registration to supply.]</p>
          <p className="p">Mountain Hub is grant and partnership funded. [Board or governance structure to supply.]</p>
          <p className="p">We count our results against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+, and we publish the method in full.</p>
          <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>How we count</a>
        </div>
      </div>
    </section>
    
    {/* FAQ */}
    <section id="faq" style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "56px"}}>
        <div style={{"flex": "1 1 340px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>FAQ</p>
          <h2 className="h2">Questions people ask</h2>
        </div>
        <div style={{"flex": "2 1 600px", "minWidth": "0", "borderBottom": "1px solid #E5E2E7"}}>
          <details open><summary>Who can apply to a Mountain Hub programme?</summary><p className="p" style={{"marginTop": "12px"}}>Any young person in Cameroon building something with technology, or wanting to. We run in all ten regions, and we take graduates from any discipline, not only computer science. Each programme states its own eligibility on its page, including who it is not for.</p></details>
          <details><summary>Do your programmes cost anything?</summary><p className="p" style={{"marginTop": "12px"}}>No. Our programmes are free to the participant. They are funded by development partners, corporates and sponsors, which is why we publish what we deliver against that funding.</p></details>
          <details><summary>Do you take equity in the companies you support?</summary><p className="p" style={{"marginTop": "12px"}}>For most programmes, no. For specific programmes we take a small equity stake, between 1 and 8 per cent, and the programme page says so plainly before you apply. Companies built inside MHTECH, our venture studio, are a separate arrangement agreed in writing before any work starts.</p></details>
          <details><summary>Where are you based and do I need to be there?</summary><p className="p" style={{"marginTop": "12px"}}>Our head office is in Buea and we have a hub in Yaoundé. Our work is national, through a network of hubspots and an innovation community in each of the ten regions. Most programmes run in the region they serve. The programme page says whether yours requires you to be there.</p></details>
          <details><summary>How do I join my regional innovation community?</summary><p className="p" style={{"marginTop": "12px"}}>Find your region on the Programmes page and use the join link. If nothing is scheduled near you yet, join anyway. We will tell you when the next activity in your region opens.</p></details>
          <details><summary>How can my organisation partner with Mountain Hub?</summary><p className="p" style={{"marginTop": "12px"}}>Five routes, set out on Partner with us: fund a programme, hire our talent, partner as a corporate, sponsor an event, or invest. One form covers all five, and we reply within two working days.</p></details>
          <details><summary>Can I hire from your talent pool?</summary><p className="p" style={{"marginTop": "12px"}}>Yes. We have trained 10,000 people since 2020 and placed 2,000 into digital or remote work. Hire our talent sets out four ways to work with us: direct placement, a managed team, train to hire, and project delivery through MHTECH.</p></details>
          <details><summary>Can I book your space for an event?</summary><p className="p" style={{"marginTop": "12px"}}>Our Buea office has space to hire for events, training and launches, and desks for coworking. Yaoundé does not. Use the partner form and choose Event sponsorship, or write to <a href="mailto:hq@mountainhub.africa">hq@mountainhub.africa</a>.</p></details>
          <details><summary>How do you measure your results?</summary><p className="p" style={{"marginTop": "12px"}}>Against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+ and job quality assessed against ILO decent work indicators. Jobs are verified against payroll and contract records, placements against a contract, an offer letter or a platform earnings history. The full method is published.</p></details>
        </div>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
