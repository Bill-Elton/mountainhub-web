import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of use | Mountain Hub" };

const P = ({ children }: { children: React.ReactNode }) => <p className="body placeholder">{children}</p>;

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of use"
      intro={<p className="notice-dark">These terms are awaiting legal review.</p>}
      sections={[
        { id: "use-of-the-site", title: "Use of the site", body: <P>[Counsel-reviewed text: the conditions for using mountainhub.africa.]</P> },
        { id: "intellectual-property", title: "Intellectual property", body: <P>[Counsel-reviewed text: who owns the site’s content, and how it may be reused.]</P> },
        { id: "links-to-other-sites", title: "Links to other sites", body: <P>[Counsel-reviewed text: responsibility for linked third-party sites.]</P> },
        { id: "liability", title: "Liability", body: <P>[Counsel-reviewed text: the limits of Mountain Hub’s liability.]</P> },
        { id: "governing-law", title: "Governing law", body: <P>[Counsel-reviewed text: the governing law and jurisdiction.]</P> },
        { id: "contact", title: "Contact", body: <P>[Named contact for questions about these terms: name, role, email. Content owner to supply.]</P> },
      ]}
    />
  );
}
