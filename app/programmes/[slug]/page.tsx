import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotifyForm from "@/components/NotifyForm";
import { Hero, Crumbs, img } from "@/components/ui";
import { PROGRAMMES } from "@/lib/programmes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROGRAMMES.find((x) => x.slug === slug);
  return { title: p ? `${p.title} | Programmes | Mountain Hub` : "Programmes | Mountain Hub" };
}

function Logos({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div className="stack" style={{ gap: 14 }}>
      <h3 className="h-small">{title}</h3>
      <ul className="logo-row">
        {items.map(([name, file]) => (
          <li key={name} className="logo-chip"><img src={img(file)} alt={name} loading="lazy" /></li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const p = PROGRAMMES.find((x) => x.slug === slug);
  if (!p) notFound();
  const open = p.status === "Open";

  return (
    <>
      <Header />
      <main id="main">
        <Hero image={p.image}>
          <Crumbs items={[["Programmes", "/programmes/"], [p.title]]} />
          <p className="eyebrow">Programme / {p.status}</p>
          <h1 className="display">{p.title}</h1>
          <p className="lead" lang={p.lang}>{p.intro}</p>
          {open && (
            <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
              <Link href={`/apply?programme=${p.slug}`} className="pill pill-orange">Apply now</Link>
              <span className="small" style={{ color: "rgba(255,255,255,.8)" }}>Applications close: {p.closes}</span>
            </div>
          )}
        </Hero>

        <section className="section">
          <div className="container detail-layout">
            <div className="stack-lg" style={{ gap: 64 }}>
              {p.whatYouGet && (
                <section className="stack reveal" style={{ gap: 20 }} aria-labelledby="get">
                  <h2 className="h-section" id="get">What you get</h2>
                  <ul className="ticks">{p.whatYouGet.map((t) => <li key={t} className="body">{t}</li>)}</ul>
                </section>
              )}

              {p.whoFor && (
                <section className="stack reveal" style={{ gap: 16 }} aria-labelledby="who">
                  <h2 className="h-section" id="who">Who it is for</h2>
                  <p className="body">{p.whoFor}</p>
                </section>
              )}

              {p.howItRuns && (
                <section className="stack reveal" style={{ gap: 24 }} aria-labelledby="how">
                  <h2 className="h-section" id="how">How it runs</h2>
                  <ol className="phases">
                    {p.howItRuns.map(([phase, title, text]) => (
                      <li key={phase}>
                        <span className="eyebrow">{phase}</span>
                        <h3 className="h-small">{title}</h3>
                        <p className="body">{text}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {(p.deliveryPartners || p.fundingPartners) && (
                <section className="stack reveal" style={{ gap: 24 }} aria-labelledby="partners">
                  <h2 className="h-section" id="partners">Partners</h2>
                  {p.deliveryPartners && <Logos title="Delivery partners" items={p.deliveryPartners} />}
                  {p.fundingPartners && <Logos title="Funding partners" items={p.fundingPartners} />}
                </section>
              )}

              {!open && (
                <section className="stack reveal" style={{ gap: 16 }} aria-labelledby="notify">
                  <h2 className="h-section" id="notify">Hear when the next intake opens</h2>
                  <p className="body">This programme is not accepting applications just now. Leave your email address and we will tell you when the next intake opens.</p>
                  <NotifyForm programme={p.title} />
                </section>
              )}
            </div>

            <aside className="card grey stack facts-card reveal" style={{ gap: 18, padding: 32 }} aria-labelledby="facts">
              <h2 className="h-small" id="facts">Key facts</h2>
              <dl className="facts stacked">
                {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              {open && <div><Link href={`/apply?programme=${p.slug}`} className="pill pill-dark">Apply now</Link></div>}
            </aside>
          </div>
        </section>

        {open && (
          <section className="section bg-purple on-dark">
            <div className="container stack reveal" style={{ gap: 18, alignItems: "flex-start" }}>
              <h2 className="h-section">Applications are <em>open</em></h2>
              <p className="lead">Next intake: {p.nextIntake}. Applications close: {p.closes}.</p>
              <Link href={`/apply?programme=${p.slug}`} className="pill pill-orange">Apply now</Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
