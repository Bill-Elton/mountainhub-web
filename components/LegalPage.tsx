import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Hero } from "@/components/ui";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Shared layout for Privacy and Terms: plain hero, a sticky contents list, and the sections. */
export default function LegalPage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Header />
      <main id="main">
        <Hero>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display">{title}</h1>
          {intro}
        </Hero>
        <section className="section">
          <div className="container legal-layout">
            <nav className="legal-toc" aria-labelledby="toc-title">
              <h2 className="eyebrow" id="toc-title">On this page</h2>
              <ol>
                {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
              </ol>
            </nav>
            <div className="legal-body">
              {sections.map((s) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`}>
                  <h2 className="h-card" id={`${s.id}-t`}>{s.title}</h2>
                  {s.body}
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
