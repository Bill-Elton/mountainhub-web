import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlides from "@/components/HeroSlides";

export const metadata: Metadata = { title: "Mountain Hub | Building Cameroon\u2019s digital economy" };

export default function Page() {
  return (
    <div className="pg-home">
    
    <Header active="Home" />
    
    {/* Hero */}
    <section className="hero dk" style={{"color": "#fff"}}>
      <HeroSlides />
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center", "paddingTop": "136px", "paddingBottom": "128px"}}>
        <div style={{"flex": "0 1 760px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "26px"}}>
          <p className="eb" style={{"color": "#FF7A52"}}>Cameroon’s digital economy</p>
          <h1 style={{"margin": "0", "fontSize": "68px", "lineHeight": "70px", "fontWeight": "800", "letterSpacing": "-.025em"}}>120,000 graduates yearly. Fewer than 5% find formal jobs.</h1>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#E5E2E7", "maxWidth": "620px"}}>Every year Cameroon’s universities produce around 120,000 graduates. Between 2 and 5 percent enter formal employment in their first year. Across the economy, 86.6 percent of all jobs are informal.</p>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "fontWeight": "700", "maxWidth": "620px"}}>Mountain Hub builds the companies, the skills and the market that absorb the rest.</p>
          <div style={{"display": "flex", "gap": "16px", "flexWrap": "wrap", "alignItems": "center"}}>
            <Link href="/partner" className="btn">Partner with us</Link>
            <Link href="/programmes" className="btn2" style={{"color": "#fff"}}>See our programmes</Link>
          </div>
          <p className="mono" style={{"margin": "0", "fontSize": "12px", "lineHeight": "17px", "color": "#B4DAF4", "maxWidth": "560px"}}>Figures compiled from MINESUP and the National Institute of Statistics of Cameroon (EESI3, 2022). Full sourcing on our <a href="#" style={{"color": "#fff"}}>methodology page</a>.</p>
        </div>
        
      </div>
    </section>
    
    {/* Statement */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "120px", "paddingBottom": "120px", "display": "flex", "flexDirection": "column", "gap": "28px", "maxWidth": "1040px"}}>
        <h2 style={{"margin": "0", "fontSize": "48px", "lineHeight": "54px", "fontWeight": "800", "letterSpacing": "-.022em", "color": "#29003C"}}>A young person with a computer, a connection and the right structures around them can build a way out.</h2>
        <p style={{"margin": "0", "fontSize": "24px", "lineHeight": "34px", "fontWeight": "700", "color": "#C62F00"}}>Most of Cameroon has the first two. We build the third.</p>
        <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "color": "#44384A", "maxWidth": "760px"}}>Mountain Hub is architecting a national digital economy where technology is a route to work, to ownership and to a decent life. Not in two cities. In all ten regions.</p>
      </div>
    </section>
    
    {/* About */}
    <section style={{"background": "#F9F8F9"}}>
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "64px", "alignItems": "center", "paddingTop": "112px", "paddingBottom": "112px"}}>
        <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px", "flex": "1 1 440px", "minWidth": "0"}}><img src={withBase("/images/home-about.jpg")} alt="Organisers of the Cameroon International Tech Summit together on stage" style={{"width": "100%", "height": "440px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
        <div style={{"flex": "1 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "22px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>About Mountain Hub</p>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>Built from experience and necessity</h2>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px"}}>Mountain Hub was founded in 2020 to build a startup economy in Cameroon that did not yet exist.</p>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>We operate from Buea and Yaoundé, and across the country through a network of hubs and hubspots, in close partnership with Enovation Factory. We are a member of AfriLabs and a delivery partner to UNDP, GIZ and MTN.</p>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>We do not run a coworking space with a logo on the door. We build the structures a market needs in order to produce companies: the capital, the convening, the talent and the companies themselves.</p>
          <Link href="/about" style={{"fontSize": "15px", "fontWeight": "700"}}>More about Mountain Hub →</Link>
        </div>
      </div>
    </section>
    
    {/* The model */}
    <section style={{"background": "#fff", "color": "#29003C"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
            <p className="eb" style={{"color": "#C62F00"}}>The model</p>
            <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em"}}>Three things we do</h2>
          </div>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#5E5164", "maxWidth": "520px"}}>A brilliant founder with a great idea, operating in a broken market, still fails. So we work on the market and the companies at the same time.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(300px, 100%), 1fr))", "gap": "20px"}}>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}><img src={withBase("/images/digital-market.jpg")} alt="" style={{"width": "100%", "height": "210px", "objectFit": "cover", "display": "block"}} /><div style={{"padding": "28px 32px 32px", "display": "flex", "flexDirection": "column", "gap": "14px", "flex": "1"}}>
            <span className="mono" style={{"fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>01 /</span>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700"}}>Digital market development</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Ten innovation communities across ten regions. Regional and national hackathons and bootcamps. startupcameroon.cm, the national directory that maps every player building here. The Cameroon International Tech Summit, where all of them sit in one room.</p>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#5E5164"}}>Our work is organised around eight pillars, and we publish that model openly.</p>
            <Link href="/programmes#ecosystem" style={{"color": "#C62F00", "fontSize": "15px", "fontWeight": "700", "marginTop": "auto"}}>Explore →</Link>
          </div></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}><img src={withBase("/images/venture.jpg")} alt="" style={{"width": "100%", "height": "210px", "objectFit": "cover", "display": "block"}} /><div style={{"padding": "28px 32px 32px", "display": "flex", "flexDirection": "column", "gap": "14px", "flex": "1"}}>
            <span className="mono" style={{"fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>02 /</span>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700"}}>Venture support and venture building</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>MHTECH, our venture studio, with a full engineering, product and business team building products and taking them to market. Incubation with AIMS Cameroon. The MTN Startup Studio, the first corporate venture studio in Cameroon. The CITS Incubator.</p>
            <Link href="/programmes#ventures" style={{"color": "#C62F00", "fontSize": "15px", "fontWeight": "700", "marginTop": "auto"}}>Explore →</Link>
          </div></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}><img src={withBase("/images/talent.jpg")} alt="" style={{"width": "100%", "height": "210px", "objectFit": "cover", "display": "block"}} /><div style={{"padding": "28px 32px 32px", "display": "flex", "flexDirection": "column", "gap": "14px", "flex": "1"}}>
            <span className="mono" style={{"fontSize": "13px", "fontWeight": "700", "color": "#C62F00"}}>03 /</span>
            <h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700"}}>Technology talent acceleration</h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Universities train people for jobs that do not exist. We retrain graduates from any degree into technology and adjacent roles, in Cameroon or remote.</p>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Cameroon is the only African country working natively in French and English, in a timezone convenient to Europe. We are building outsourced delivery capability on that advantage.</p>
            <Link href="/programmes#talent" style={{"color": "#C62F00", "fontSize": "15px", "fontWeight": "700", "marginTop": "auto"}}>Explore →</Link>
          </div></div>
        </div>
      </div>
    </section>
    
    {/* Impact */}
    <section className="dk" style={{"background": "#29003C", "color": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "44px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "32px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
            <p className="eb" style={{"color": "#FF7A52"}}>Impact</p>
            <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#fff"}}>Six years. Ten regions.</h2>
          </div>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#E5E2E7", "maxWidth": "480px"}}>Every figure below is counted against a published definition and verified against a record. Our method is open.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(260px, 100%), 1fr))", "columnGap": "24px"}}>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>10,000</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>young people trained in entrepreneurship and digital skills</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>500</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>startups supported across Cameroon</span><Link href="/portfolio" style={{"fontSize": "14px", "fontWeight": "700"}}>See the portfolio →</Link></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>1,000</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>jobs created inside supported companies<sup className="mono" style={{"color": "#FF7A52"}}>1</sup></span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>2,000</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>people placed into digital or remote work<sup className="mono" style={{"color": "#FF7A52"}}>2</sup></span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>30%</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>of those we trained have gone on to build companies</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>20%</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>of those we trained moved into digital or remote work</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>90%</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>programme completion rate</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>10 / 10</span><Link href="/programmes#communities" style={{"fontSize": "15px", "lineHeight": "23px"}}>innovation communities, in all ten regions</Link></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>$1m</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>raised by 10 portfolio companies over 5 years</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>$1m</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>in grant funding delivered with UNDP, GIZ and partners</span></div>
          <div className="fig" style={{"borderTopColor": "#5E3A73"}}><span className="n" style={{"color": "#fff"}}>18,000</span><span style={{"fontSize": "15px", "lineHeight": "23px"}}>participants across two editions of the Cameroon International Tech Summit</span><a href="https://citscm.com/" style={{"fontSize": "14px", "fontWeight": "700"}}>citscm.com ↗</a></div>
        </div>
        <div className="mono" style={{"background": "#422255", "borderRadius": "8px", "padding": "24px 28px", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "12px", "lineHeight": "18px", "color": "#B4DAF4"}}>
          <p style={{"margin": "0"}}><b style={{"color": "#FF7A52"}}>1</b> Net additional full-time equivalent roles inside those companies, evidenced against payroll or contract records. A full-time equivalent is 240 days of work. Unpaid interns and volunteers are excluded.</p>
          <p style={{"margin": "0"}}><b style={{"color": "#FF7A52"}}>2</b> People we trained who entered paid digital, technology or technology-adjacent work within twelve months of completing a programme, verified against a contract, an offer letter or a platform earnings record. People already working in technology when they joined us are counted separately as upskilled.</p>
          <p style={{"margin": "0"}}>Measured through five-year follow-up with programme alumni, on a sample, with a 75 percent response rate.</p>
          <a href="#" style={{"fontFamily": "Montserrat,Arial,sans-serif", "fontSize": "14px", "fontWeight": "700", "marginTop": "4px"}}>How we count →</a>
        </div>
      </div>
    </section>
    
    {/* Authority */}
    <section style={{"background": "#F9F8F9", "borderTop": "1px solid #E5E2E7", "borderBottom": "1px solid #E5E2E7"}}>
      <div className="wrap" style={{"paddingTop": "56px", "paddingBottom": "56px", "display": "flex", "flexDirection": "column", "gap": "28px"}}>
        <div style={{"display": "flex", "gap": "16px", "alignItems": "baseline", "flexWrap": "wrap"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Authority</p>
          <h2 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>We build with</h2>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(120px, 100%), 1fr))", "gap": "12px"}}>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-undp.svg")} alt="UNDP" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-giz.png")} alt="GIZ" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-mtn.svg")} alt="MTN Cameroon" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-minpostel.png")} alt="Ministry of Posts and Telecommunications" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-aims.png")} alt="AIMS Cameroon" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-afrilabs.png")} alt="AfriLabs" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-google.png")} alt="Google for Startups" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-aws.png")} alt="AWS" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
          <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "height": "88px", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "12px 18px"}}><img src={withBase("/images/logo-enovation.png")} alt="Enovation Factory" style={{"maxHeight": "56px", "maxWidth": "100%", "objectFit": "contain", "display": "block"}} /></div>
        </div>
      </div>
    </section>
    
    {/* Portfolio */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "40px"}}>
        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "24px", "flexWrap": "wrap", "alignItems": "flex-end"}}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}>
            <p className="eb" style={{"color": "#C62F00"}}>Portfolio</p>
            <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>Companies we have built with</h2>
          </div>
          <Link href="/portfolio" className="btn2" style={{"color": "#29003C"}}>See the portfolio</Link>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(380px, 100%), 1fr))", "gap": "20px"}}>
          <div style={{"border": "1px solid #E5E2E7", "borderTop": "4px solid #FF4000", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                    <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>FreeMoPay</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>A hybrid of mobile money and mobile banking, giving people and small business owners in Cameroon digital access to banking, wallets and micro-loans.</p></div>
          </div>
          <div style={{"border": "1px solid #E5E2E7", "borderTop": "4px solid #FF4000", "borderRadius": "8px", "overflow": "hidden", "display": "flex", "flexDirection": "column"}}>
                    <div style={{"padding": "28px", "display": "flex", "flexDirection": "column", "gap": "10px"}}><h3 style={{"margin": "0", "fontSize": "24px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C"}}>Ubuntu-X</h3><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "23px", "color": "#44384A"}}>Connects fragmented African mobile money systems, enabling fast, compliant cross-border payments starting from the CEMAC region.</p></div>
          </div>
        </div>
      </div>
    </section>
    
    {/* Recognition */}
    <section style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "64px", "alignItems": "center", "paddingTop": "104px", "paddingBottom": "104px"}}>
        <div style={{"flex": "1 1 460px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Recognition</p>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em", "color": "#29003C"}}>Recognition that reflects our ecosystem.</h2>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>The Cameroon International Tech Summit secured UNDP as Official Sponsor in 2024 and 2026, attracting the U.S. Embassy and UN agencies in Cameroon, reinforcing its position as a leading platform for innovation and global collaboration.</p>
        </div>
        <figure style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "8px", "flex": "1 1 520px", "minWidth": "0"}}><img src={withBase("/images/summit-hall.jpg")} alt="The main hall of the Cameroon International Tech Summit, full of participants" style={{"width": "100%", "height": "380px", "objectFit": "cover", "borderRadius": "8px", "display": "block"}} /></figure>
      </div>
    </section>
    
    {/* Testimonials */}
    <section style={{"background": "#B4DAF4", "color": "#29003C"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexDirection": "column", "gap": "48px"}}>
        <div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "maxWidth": "720px"}}>
          <h2 style={{"margin": "0", "fontSize": "42px", "lineHeight": "46px", "fontWeight": "800", "letterSpacing": "-.02em"}}>What partners and founders say</h2>
          <p style={{"margin": "0", "fontSize": "17px", "lineHeight": "27px", "color": "#44384A"}}>Stories from the people and organisations helping build Cameroon’s digital economy.</p>
        </div>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(300px, 100%), 1fr))", "gap": "20px"}}>
          <figure style={{"margin": "0", "background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "20px"}}><span className="eb" style={{"color": "#C62F00"}}>Development partner</span><blockquote style={{"margin": "0", "fontSize": "16px", "lineHeight": "26px", "color": "#1B111F"}}>“Mountain Hub demonstrates how innovation and entrepreneurship can drive sustainable development in Cameroon. Through our partnership, we are supporting local talent, strengthening entrepreneurial ecosystems, and creating opportunities for young innovators to develop solutions that address real challenges and transform communities.”</blockquote><figcaption style={{"marginTop": "auto", "display": "flex", "gap": "14px", "alignItems": "center", "borderTop": "1px solid #E5E2E7", "paddingTop": "18px"}}><span style={{"flex": "none", "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#29003C", "color": "#fff", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "800", "fontSize": "14px"}}>MH</span><span style={{"fontSize": "14px", "lineHeight": "20px", "color": "#1B111F"}}><b>Martin Hart-Hansen</b><br /><span style={{"color": "#5E5164"}}>Deputy Resident Representative at UNDP in Cameroon, UNDP-Cameroon</span></span></figcaption></figure>
          <figure style={{"margin": "0", "background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "20px"}}><span className="eb" style={{"color": "#C62F00"}}>Portfolio founder</span><blockquote style={{"margin": "0", "fontSize": "16px", "lineHeight": "26px", "color": "#1B111F"}}>“Mountain Hub transformed Ubuntu X from an idea into a structured business. Through mentorship, accountability, strategic connections, and market insights, we learned to understand customers, refine our business model, navigate regulations, and build a stronger foundation for sustainable growth.”</blockquote><figcaption style={{"marginTop": "auto", "display": "flex", "gap": "14px", "alignItems": "center", "borderTop": "1px solid #E5E2E7", "paddingTop": "18px"}}><span style={{"flex": "none", "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#29003C", "color": "#fff", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "800", "fontSize": "14px"}}>SD</span><span style={{"fontSize": "14px", "lineHeight": "20px", "color": "#1B111F"}}><b>Songfack, D. Manuel</b><br /><span style={{"color": "#5E5164"}}>Co-Founder, Ubuntu-X</span></span></figcaption></figure>
          <figure style={{"margin": "0", "background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "20px"}}><span className="eb" style={{"color": "#C62F00"}}>Portfolio founder</span><blockquote style={{"margin": "0", "fontSize": "16px", "lineHeight": "26px", "color": "#1B111F"}}>“We started without ideal conditions, but with a room at CITS, Mountain Hub’s network, and UNDP’s belief in our vision. That early credibility gave us a foundation. Everything since has been driven by persistence and a refusal to give up.”</blockquote><figcaption style={{"marginTop": "auto", "display": "flex", "gap": "14px", "alignItems": "center", "borderTop": "1px solid #E5E2E7", "paddingTop": "18px"}}><span style={{"flex": "none", "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#29003C", "color": "#fff", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "800", "fontSize": "14px"}}>DF</span><span style={{"fontSize": "14px", "lineHeight": "20px", "color": "#1B111F"}}><b>Duclair Fopa Kuete</b><br /><span style={{"color": "#5E5164"}}>Co-Founder &amp; CEO, Inreach</span></span></figcaption></figure>
        </div>
      </div>
    </section>
    
    {/* Closing */}
    <section style={{"background": "#FF4000"}}>
      <div className="wrap" style={{"paddingTop": "112px", "paddingBottom": "112px", "display": "flex", "flexWrap": "wrap", "gap": "32px", "alignItems": "center", "justifyContent": "space-between"}}>
        <h2 style={{"margin": "0", "flex": "1 1 600px", "fontSize": "56px", "lineHeight": "58px", "fontWeight": "800", "letterSpacing": "-.024em", "color": "#fff"}}>The next chapter is being built now.</h2>
        <Link href="/partner" className="btn" style={{"background": "#29003C"}}>Partner with us</Link>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
