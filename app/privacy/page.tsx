import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy notice | Mountain Hub" };

const P = ({ children }: { children: React.ReactNode }) => <p className="body">{children}</p>;

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy notice"
      intro={<>
        <p className="lead">Last updated [date]. This notice covers mountainhub.africa and every form on it.</p>
        <p className="notice-dark">This notice is awaiting legal review.</p>
      </>}
      sections={[
        { id: "what-we-collect", title: "What we collect", body: <P>We collect only what a form asks for. The partner and talent enquiry forms collect your name, email address, organisation, role and country, and whatever you write in the message field. The programme application collects your name, email address, telephone number, region, age, the stage you are at, what you are building and which programme you are applying to. The two gated downloads collect your name, email address, organisation and role. The newsletter collects your email address alone. We also collect standard web analytics, but only after you consent to them.</P> },
        { id: "why-we-collect-it-and-on-what-basis", title: "Why we collect it, and on what basis", body: <P>To answer your enquiry, to assess your application, to send you the file you asked for, or to send you the newsletter you subscribed to. The lawful basis is your consent for the newsletter and for analytics, and our legitimate interest in responding to an enquiry you sent us. For a programme application, the basis is the steps necessary to enter into an arrangement with you. You can withdraw consent at any time.</P> },
        { id: "how-long-we-keep-it", title: "How long we keep it", body: <P>Enquiries and applications: [retention period, to confirm with counsel]. Newsletter subscriptions: until you unsubscribe, which you can do in one click from any email. Analytics: [retention period, to confirm]. We delete records that have passed their retention period on a scheduled basis rather than on request alone.</P> },
        { id: "where-your-data-is-processed", title: "Where your data is processed", body: <P>Form submissions are stored in Rvamply, the customer relationship management platform we operate, whose servers are outside Cameroon. That means your data is transferred out of the country. If you are in the European Union or the United Kingdom, it is also transferred out of that jurisdiction. We rely on [the transfer mechanism, to confirm with counsel] for those transfers. Our website is served from [hosting location, to confirm].</P> },
        { id: "who-else-sees-it", title: "Who else sees it", body: <P>Nobody outside Mountain Hub and the service providers that run this site and our CRM. We do not sell your data, we do not share it with advertisers, and we do not pass it to a funder or a partner without asking you first. Where a programme is delivered with a partner, we tell you which partner at the point you apply.</P> },
        { id: "cookies-and-analytics", title: "Cookies and analytics", body: <P>We use Google Analytics 4 to understand how the site is used. Nothing is loaded and nothing is measured until you accept analytics cookies. If you decline, the site works exactly the same way. You can change your choice at any time from [the cookie settings link].</P> },
        { id: "your-rights", title: "Your rights", body: <P>You can ask us what we hold about you, ask us to correct it, and ask us to delete it. Under Cameroon Law No. 2024/017 on personal data protection, and under the GDPR if you are in the European Union or the United Kingdom, those rights apply whether or not you are a Mountain Hub participant. Write to the contact below and we will answer within [response period, to confirm].</P> },
        { id: "who-to-contact", title: "Who to contact", body: <P>Data protection enquiries: <a href="mailto:hq@mountainhub.africa">hq@mountainhub.africa</a>. [Named data protection contact and role, to supply.] Mountain Hub, PO Box 138, Buea, Cameroon. +237 682 37 72 37.</P> },
      ]}
    />
  );
}
