import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShareLinks from "@/components/ShareLinks";
import { Hero, Crumbs, Photo } from "@/components/ui";
import { ARTICLES, type Block } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return { title: a ? `${a.title} | Insights | Mountain Hub` : "Insights | Mountain Hub", description: a?.standfirst };
}

/** Turns plain URLs and our own methodology reference into links. */
function linkify(text: string): ReactNode {
  const parts = text.split(/(https?:\/\/\S+|mountainhub\.africa\/methodology)/g);
  return parts.map((part, i) => {
    if (part === "mountainhub.africa/methodology") return <Link key={i} href="/methodology">{part}</Link>;
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}<span className="sr-only"> (opens in a new tab)</span></a>;
    return part;
  });
}

function render(b: Block, i: number) {
  switch (b.t) {
    case "h2": return <h2 key={i} id={b.id} className="h-section">{b.text}</h2>;
    case "h3": return <h3 key={i} className="h-small">{b.text}</h3>;
    case "p": return <p key={i}>{linkify(b.text)}</p>;
    case "ul": return <ul key={i}>{b.items.map((x) => <li key={x}>{linkify(x)}</li>)}</ul>;
    case "rating": return <p key={i} className="rating"><span>Cameroon rating</span><b className={`tag ${b.text === "Developing" ? "dark" : "hot"}`}>{b.text}</b></p>;
    case "quote": return <blockquote key={i}>{b.text}</blockquote>;
    case "note": return <aside key={i} className="note-box"><p className="strong">{b.title}</p><p>{b.text}</p></aside>;
    case "cta": return (
      <aside key={i} className="cta-box">
        <p className="eyebrow">{b.title}</p>
        <p>{b.text} <Link href="/partner">mountainhub.africa/partner</Link></p>
        <div><Link href="/partner" className="pill pill-orange">Partner with us</Link></div>
      </aside>
    );
    case "table": return (
      <div key={i} className="table-wrap">
        <table>
          <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, j) => <td key={j}>{c === "Developing" || c === "Emerging" || c === "Established" ? <span className={`tag ${c === "Emerging" ? "hot" : "dark"}`}>{c}</span> : c}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    );
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const toc = a.blocks.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2");
  const next = ARTICLES.filter((x) => x.slug !== a.slug);

  return (
    <>
      <Header />
      <main id="main">
        <Hero>
          <Crumbs items={[["Insights", "/insights/"], [a.title]]} />
          <p className="eyebrow">{a.cat}</p>
          <h1 className="display article-title">{a.title}</h1>
          <p className="lead">{a.standfirst}</p>
          <p className="meta" style={{ color: "rgba(255,255,255,.75)" }}>Mountain Hub · {a.date} · {a.read}</p>
        </Hero>

        <section className="section">
          <div className="container article-layout">
            <aside className="article-side">
              {toc.length > 1 && (
                <nav aria-labelledby="toc" className="legal-toc">
                  <h2 className="eyebrow" id="toc">On this page</h2>
                  <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
                </nav>
              )}
              <ShareLinks path={`/insights/${a.slug}/`} title={a.title} />
            </aside>
            <article className="prose">
              {a.blocks.map(render)}
            </article>
          </div>
        </section>

        <section className="section bg-sunk" aria-labelledby="next">
          <div className="container stack-lg" style={{ gap: 40 }}>
            <h2 className="h-section" id="next">Read next</h2>
            <div className="cards two">
              {next.map((n) => (
                <Link key={n.slug} href={`/insights/${n.slug}`} className="card media-top lined">
                  <Photo src={n.img} className="r-wide" />
                  <div className="pad">
                    <p className="eyebrow">{n.cat}</p>
                    <h3 className="h-small" style={{ fontSize: 21 }}>{n.title}</h3>
                    <p className="small">{n.standfirst}</p>
                    <p className="meta foot">{n.date} · {n.read}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
