import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Hero, Crumbs } from "@/components/ui";
import { COMPANIES } from "@/lib/companies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPANIES.find((x) => x.slug === slug);
  return { title: c ? `${c.name} | Portfolio | Mountain Hub` : "Portfolio | Mountain Hub" };
}

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const c = COMPANIES.find((x) => x.slug === slug);
  if (!c) notFound();
  const related = COMPANIES.filter((x) => x.region === c.region && x.slug !== c.slug);
  const traction: [string, string][] = c.full
    ? [["Users", "[Specific where permitted]"], ["Revenue band", "[Band, not exact figure]"], ["Team size", "[Headcount]"], ["Funding raised", "[Amount and round, where disclosed]"], ["Year supported", c.year]]
    : [["Year supported", c.year]];

  return (
    <>
      <Header />
      <main id="main">
        <Hero>
          <Crumbs items={[["Portfolio", "/portfolio/"], [c.name]]} />
          <p className="eyebrow">Portfolio / {c.sector}</p>
          <h1 className="display">{c.name}</h1>
          <p className="lead">{c.text}</p>
          <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
            {c.status === "Acquired" && <span className="tag open">Acquired</span>}
            {c.status === "Closed" && <span className="tag grey">Closed</span>}
            <span className="tag on-hero">Sector: {c.sector}</span>
            <span className="tag on-hero">Region: {c.region}</span>
            <span className="tag on-hero">Stage: {c.stage}</span>
          </div>
          {c.website && (
            <p className="small" style={{ color: "rgba(255,255,255,.8)" }}>
              Website: <a href={c.website} target="_blank" rel="noopener noreferrer" style={{ color: "#fff" }}>{c.website.replace("https://", "")}<span className="sr-only"> (opens in a new tab)</span></a>
            </p>
          )}
        </Hero>

        <section className="section">
          <div className="container detail-layout">
            <div className="stack-lg" style={{ gap: 56 }}>
              <section className="stack reveal" style={{ gap: 20 }} aria-labelledby="traction">
                <h2 className="h-section" id="traction">Traction</h2>
                <dl className="facts">
                  {traction.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </section>

              {c.full && (
                <>
                  <section className="stack reveal" style={{ gap: 16 }} aria-labelledby="now">
                    <h2 className="h-card" id="now">Where they are now</h2>
                    <p className="body placeholder">[Users, revenue band, team size, markets and funding raised, in prose. Specific where the company permits it. Content owner to supply with the company.]</p>
                  </section>
                  <section className="stack reveal" style={{ gap: 16 }} aria-labelledby="role">
                    <h2 className="h-card" id="role">Our role</h2>
                    <p className="body placeholder">[Which programme, which year, and what Mountain Hub actually did. Content owner to supply.]</p>
                  </section>
                </>
              )}
            </div>

            <aside className="card grey stack reveal" style={{ gap: 14, padding: 32 }}>
              <h2 className="h-small">Supported since {c.year}</h2>
              <div><Link href="/methodology" className="textlink">How we count</Link></div>
            </aside>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section bg-sunk" aria-labelledby="related">
            <div className="container stack-lg" style={{ gap: 40 }}>
              <div className="stack reveal" style={{ gap: 12 }}>
                <h2 className="h-section" id="related">Related companies</h2>
                <p className="body">Other companies from the same programme or region.</p>
              </div>
              <div className="cards reveal-group">
                {related.map((r) => (
                  <Link key={r.slug} href={`/portfolio/${r.slug}`} className="card lined lift" style={{ background: r.status === "Closed" ? "var(--sunk)" : "#fff" }}>
                    <div className="row" style={{ gap: 6 }}>
                      <span className="tag">{r.sector}</span>
                      {r.status === "Acquired" && <span className="tag open">Acquired</span>}
                      {r.status === "Closed" && <span className="tag grey">Closed</span>}
                    </div>
                    <h3 className="h-card" style={{ fontSize: 22 }}>{r.name}</h3>
                    <p className="small">{r.text}</p>
                    <p className="meta foot">Sector: {r.sector} · Region: {r.region}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
