"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COMPANIES } from "@/lib/companies";

const SECTORS = ["Cloud and tooling", "Supply chain", "Fintech", "Agritech", "Edtech", "Healthtech", "E-commerce", "Logistics and mobility", "Energy and climate", "Media and creative", "Other"];
const REGIONS = ["Adamawa", "Centre", "East", "Far North", "Littoral", "North", "North-West", "West", "South", "South-West"];
const STAGES = ["Idea", "Building", "Trading"];
const YEARS = ["2023", "2022", "2021", "2020"];

export default function PortfolioGrid() {
  const [f, setF] = useState({ sector: "", region: "", stage: "", year: "", programme: "" });
  const list = useMemo(() => COMPANIES.filter((c) =>
    (!f.sector || c.sector === f.sector) && (!f.region || c.region === f.region) && (!f.year || c.year === f.year)
    && (!f.stage || c.stage === f.stage)
    // programme is not yet recorded per company, so choosing one shows no matches
    && !f.programme), [f]);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="stack-lg" style={{ gap: 28 }}>
      <form className="selects card grey filter-panel" onSubmit={(e) => e.preventDefault()}>
        <label className="field">Sector<select value={f.sector} onChange={set("sector")}><option value="">All sectors</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Region<select value={f.region} onChange={set("region")}><option value="">All regions</option>{REGIONS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Stage<select value={f.stage} onChange={set("stage")}><option value="">All stages</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Year supported<select value={f.year} onChange={set("year")}><option value="">All years</option>{YEARS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Programme<select value={f.programme} onChange={set("programme")}><option value="">All programmes</option></select></label>
        <div className="filter-actions">
          <button type="submit" className="pill pill-dark">Show companies</button>
          <button type="button" className="clear-btn"
            onClick={() => setF({ sector: "", region: "", stage: "", year: "", programme: "" })}>Clear all</button>
        </div>
      </form>
      <p className="mono" aria-live="polite" style={{ fontSize: 13, color: "var(--muted)" }}>{list.length} {list.length === 1 ? "company" : "companies"}</p>
      <div className="cards">
        {list.map((c) => (
          <article key={c.name} className="card lined lift" style={{ animation: "mh-rise .5s var(--ease) both", background: c.status === "Closed" ? "var(--sunk)" : "#fff" }}>
            <div className="row" style={{ gap: 6 }}>
              <span className="tag">{c.sector}</span>
              {c.status === "Acquired" && <span className="tag open">Acquired</span>}
              {c.status === "Closed" && <span className="tag grey">Closed</span>}
            </div>
            <h3 className="h-card" style={{ fontSize: 22 }}>{c.name}</h3>
            <p className="small">{c.text}</p>
            <p className="meta foot">{c.region} · Supported {c.year}</p>
            <Link href={`/portfolio/${c.slug}`} className="textlink">See the profile: {c.name}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
