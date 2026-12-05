"use client";

import { useState } from "react";
import { Arrow, Photo } from "@/components/ui";

const CATS = ["All", "Market building", "Funding", "Talent", "Policy", "Mountain Hub news", "Events"];

const POSTS = [
  { cat: "Market building", title: "Call for Applications IYBA WE4A", text: "Women lead Green Acceleration Program", date: "2 November 2026 · 1 min read", img: "bertoua-3.jpg" },
  { cat: "Mountain Hub news", title: "Can Technology Make Driving Safer? How Yango Is Using Data to Tackle Reckless Driving in Cameroon", text: "What if technology could tell when a driver is repeatedly driving unsafely before that behaviour becomes a serious incident.", date: "28 October 2026 · 4 min read", img: "summit-expo.jpg" },
  { cat: "Market building", title: "The Eight Pillars", text: "A model of what a working digital economy requires, and a rating of where Cameroon stands on each of its eight structural pillars.", date: "1 October 2026 · 25 min read", img: "summit-room.jpg" },
];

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
          <a key={p.title} href="#" className="card media-top lined" style={{ animation: "mh-rise .5s var(--ease) both" }}>
            <Photo src={p.img} />
            <div className="pad">
              <p className="eyebrow">{p.cat}</p>
              <h3 className="h-small" style={{ fontSize: 21 }}>{p.title}</h3>
              <p className="small">{p.text}</p>
              <p className="meta foot">{p.date}</p>
              <span className="textlink">Read <Arrow /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
