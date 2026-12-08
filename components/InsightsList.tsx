"use client";

import { useState } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui";
import { ARTICLES } from "@/lib/articles";

const CATS = ["All", "Market building", "Funding", "Talent", "Policy", "Mountain Hub news", "Events"];

const POSTS = ARTICLES.map((a) => ({ slug: a.slug, cat: a.cat, title: a.title, text: a.standfirst, date: `${a.date} · ${a.read}`, img: a.img }));

export default function InsightsList() {
  const [cat, setCat] = useState("All");
  const list = POSTS.filter((p) => cat === "All" || p.cat === cat);
  return (
    <div className="stack-lg" style={{ gap: 32 }}>
      <div className="filters" role="group" aria-label="Filter by topic">
        {CATS.map((c) => <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {list.length === 0 && <p className="body" aria-live="polite">Nothing published under {cat} yet.</p>}
      <div className="cards">
        {list.map((p) => (
          <Link key={p.title} href={`/insights/${p.slug}`} className="card media-top lined" style={{ animation: "mh-rise .5s var(--ease) both" }}>
            <Photo src={p.img} />
            <div className="pad">
              <p className="eyebrow">{p.cat}</p>
              <h3 className="h-small" style={{ fontSize: 21 }}>{p.title}</h3>
              <p className="small">{p.text}</p>
              <p className="meta foot">{p.date}</p>
              <span className="textlink">Read</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
