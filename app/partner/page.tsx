import type { Metadata } from "next";
import Link from "next/link";
import { withBase } from "@/lib/base";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Partner with us | Mountain Hub" };

export default function Page() {
  return (
    <div className="pg-partner">
    <Header active="Partner" />
    
    {/* Hero */}
    <section className="hero dk" style={{"color": "#fff"}}>
      <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "gap": "56px", "alignItems": "center", "paddingTop": "136px", "paddingBottom": "128px"}}>
        <div style={{"flex": "0 1 760px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
          <p className="eb" style={{"color": "#FF7A52"}}>Partner with us</p>
          <h1 style={{"margin": "0", "fontSize": "60px", "lineHeight": "64px", "fontWeight": "800", "letterSpacing": "-.025em"}}>Four pillars of this market are waiting for someone to move</h1>
          <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "color": "#E5E2E7", "maxWidth": "620px"}}>Cameroon has hubs, founders and talent. What it lacks is capital infrastructure, enabling policy, corporate demand and a diaspora channel. None of those can be built by one organisation.</p>
          <p style={{"margin": "0", "fontSize": "21px", "lineHeight": "32px", "fontWeight": "700"}}>If you are working on any of them, we would like to talk.</p>
        </div>
        
      </div>
      </section>
    <section style={{"background": "#fff", "borderBottom": "1px solid #E5E2E7"}}>
      <div className="wrap" style={{"paddingTop": "28px", "paddingBottom": "28px"}}>
        <nav aria-label="Pick your route" style={{"paddingTop": "22px", "display": "flex", "flexDirection": "column", "gap": "14px"}}>
          <p style={{"margin": "0", "fontSize": "13px", "fontWeight": "700"}}>Pick your route</p>
          <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(200px, 100%), 1fr))", "gap": "10px"}}>
            <a href="#fund" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>01</span><br />Fund a programme</span><span>↗</span></a>
            <a href="#talent" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>02</span><br />Hire our talent</span><span>↗</span></a>
            <a href="#corporate" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>03</span><br />Partner as a corporate</span><span>↗</span></a>
            <a href="#sponsor" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>04</span><br />Sponsor an event</span><span>↗</span></a>
            <a href="#invest" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "16px 18px", "color": "#29003C", "textDecoration": "none", "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontWeight": "700", "fontSize": "15px"}}><span><span className="mono" style={{"color": "#5E5164", "fontSize": "12px"}}>05</span><br />Invest</span><span>↗</span></a>
          </div>
        </nav>
      </div>
    </section>
    
    {/* Routes */}
    <section style={{"background": "#fff"}}>
      <div className="wrap" style={{"paddingTop": "40px", "paddingBottom": "72px"}}>
    
        <div id="fund" className="route" style={{"borderTop": "0"}}>
          <div className="rl"><span className="num">01</span><h2 className="rt">Fund a programme</h2><p className="who">For development funders, donor agencies, embassies and foundations.</p></div>
          <div className="rr">
            <p className="p">We have delivered $1 million in grant-funded programmes with UNDP, GIZ and partners over five years, across all ten regions of Cameroon. We count results against the DCED Standard for Results Measurement, with metric definitions aligned to IRIS+, and we publish our method.</p>
            <p className="p" style={{"background": "#F4F9FD", "borderRadius": "8px", "padding": "20px 24px"}}><b style={{"color": "#29003C"}}>What we can deliver:</b> regional programme design and delivery, hackathons and bootcamps at national scale, incubation, talent programmes, ecosystem convening, and market research in a country where very little exists.</p>
            <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>Start a conversation</a>
          </div>
        </div>
    
        <div id="talent" className="route">
          <div className="rl"><span className="num">02</span><h2 className="rt">Hire our talent</h2><p className="who">For companies in Europe, North America and across Africa.</p></div>
          <div className="rr">
            <p className="p">Cameroon is the only African country working natively in French and English, in a timezone that overlaps a full European working day. We train and place technology talent and we build delivery teams.</p>
            <p className="p">Explore the capability, team models and how we work with employers on the dedicated talent page.</p>
            <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>See what we offer</a>
          </div>
        </div>
    
        <div id="corporate" className="route">
          <div className="rl"><span className="num">03</span><h2 className="rt">Partner as a corporate</h2><p className="who">For banks, telecommunications operators, insurers and large enterprises.</p></div>
          <div className="rr">
            <p className="p">We run the MTN Startup Studio with MTN Cameroon, the first corporate venture studio in the country. It exists to show what a corporation can contribute to a startup economy beyond sponsorship.</p>
            <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "30px", "fontWeight": "700", "color": "#29003C", "borderLeft": "3px solid #B4DAF4", "paddingLeft": "22px"}}>Three things a corporate can give that nobody else can at scale: distribution, revenue through procurement, and validation. A purchase order is worth more to a young company than a sponsorship cheque, and it costs you less, because you were buying something anyway.</p>
            <p className="p"><b style={{"color": "#29003C"}}>What we can set up:</b> a corporate venture studio, an innovation programme, a procurement pipeline into vetted young companies, or a challenge run across our ten regional communities.</p>
            <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>Start a conversation</a>
          </div>
        </div>
    
        <div id="sponsor" className="route">
          <div className="rl"><span className="num">04</span><h2 className="rt">Sponsor an event, or book the space</h2></div>
          <div className="rr">
            <p className="p">The Cameroon International Tech Summit is the largest technology gathering in Cameroon. The 2024 edition drew 8,000 participants and around 200 exhibitors over three days. The 2025 edition drew 10,000 participants and over 200 exhibitors, with UNDP as Official Sponsor, and the American Embassy and all UN agencies in Cameroon in attendance.</p>
            <p className="p">Sponsorship, exhibition space and speaking positions are available for the next edition. We also run regional hackathons and bootcamps across all ten regions, which can be sponsored individually.</p>
            <p className="p">Our Buea and Yaoundé offices also have curated space for events, training and launches, and modern desks for dedicated teams.</p>
            <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>Start a conversation</a>
          </div>
        </div>
    
        <div id="invest" className="route">
          <div className="rl"><span className="num">05</span><h2 className="rt">Invest</h2><p className="who">For angels, funds and development finance institutions.</p></div>
          <div className="rr">
            <p className="p">The gap we see most clearly in Cameroon sits between $1,000 and $20,000. Too small for a fund, too large for family and friends, too early for a bank. It is the range at which an idea becomes a business that anyone else can finance, and very few structures here are equipped to fill it.</p>
            <p className="p">We built Manangels, an angel network, to work in that range, and MOCU, a credit union for entrepreneurs. Our intention is to convert Manangels into a fund feeding MHTECH, our venture studio.</p>
            <p style={{"margin": "0", "fontSize": "19px", "lineHeight": "28px", "fontWeight": "700", "color": "#29003C"}}>Portfolio companies have raised $1 million between ten of them over five years.</p>
            <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start"}}>Start a conversation</a>
          </div>
        </div>
    
      </div>
    </section>
    
    {/* Pack + contact */}
    <section style={{"background": "#F4F9FD"}}>
      <div className="wrap" style={{"paddingTop": "96px", "paddingBottom": "96px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(min(380px, 100%), 1fr))", "gap": "24px"}}>
        <div className="dk" style={{"background": "#29003C", "color": "#fff", "borderRadius": "8px", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
          <p className="eb" style={{"color": "#FF7A52"}}>Partnership pack</p>
          <h2 style={{"margin": "0", "fontSize": "32px", "lineHeight": "38px", "fontWeight": "800"}}>Our full partnership pack</h2>
          <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "25px", "color": "#E5E2E7"}}>Our full partnership pack covers programmes, delivery capability, results, governance and the partnership models available.</p>
          <a href="#" className="btn" style={{"alignSelf": "flex-start", "marginTop": "auto"}}>Download the pack</a>
        </div>
        <div style={{"background": "#fff", "border": "1px solid #E5E2E7", "borderRadius": "8px", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
          <p className="eb" style={{"color": "#C62F00"}}>Prefer to talk first?</p>
          <h2 style={{"margin": "0", "fontSize": "32px", "lineHeight": "38px", "fontWeight": "800", "color": "#29003C"}}>Get in touch</h2>
          <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "25px", "color": "#44384A"}}><b style={{"color": "#29003C"}}>Partnership Director, Mountain Hub Executive Team.</b><br /><a href="mailto:partnerships@mountainhub.africa">partnerships@mountainhub.africa</a>, +237 682 37 72 37 (WhatsApp and direct).</p>
          <a href="#" className="btn2" style={{"color": "#29003C", "alignSelf": "flex-start", "marginTop": "auto"}}>Contact Mountain Hub</a>
        </div>
      </div>
    </section>
    
    <Footer />
    </div>
  );
}
