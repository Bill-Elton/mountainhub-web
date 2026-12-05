"use client";

import { useMemo, useState } from "react";
import { Arrow } from "@/components/ui";

type Company = { name: string; sector: string; region: string; year: string; text: string; status?: "Acquired" | "Closed" };

const COMPANIES: Company[] = [
  { name: "Afridex", sector: "Supply chain", region: "South", year: "2023", text: "Standardized timber and cocoa traceability paperwork digitization connecting port customs brokers in Kribi." },
  { name: "Bridges", sector: "Fintech", region: "South-West", year: "2021", text: "Cross-border trade credit verification protocol enabling informal exporters to finance wholesale coffee shipments." },
  { name: "HealthPoint", sector: "Healthtech", region: "North-West", year: "2022", text: "SMS and USSD prescription verification connecting community pharmacies in Bamenda with verified pharmaceutical distributors." },
  { name: "Injira", sector: "Logistics and mobility", region: "Littoral", year: "2022", text: "On-demand freight dispatch aggregating intercity truck cargo between Douala port and inland supply depots." },
  { name: "Inreach", sector: "Edtech", region: "Centre", year: "2023", text: "Localized school management and fee remittance platform serving secondary institutions in Yaoundé and surrounding districts." },
  { name: "KoloPay", sector: "Fintech", region: "West", year: "2023", text: "Micro-savings and community rotary finance digitizer for traditional tontine groups across Douala and Bafoussam." },
  { name: "Kwismo", sector: "E-commerce", region: "Centre", year: "2022", text: "Social commerce enablement suite providing storefront catalogs, WhatsApp automated inventory, and local rider dispatch." },
  { name: "Ndemri", sector: "Agritech", region: "West", year: "2023", text: "Automated cold-chain monitoring sensors and warehouse booking for perishable produce in the Western Highlands." },
  { name: "PayLink CM", sector: "Fintech", region: "Littoral", year: "2020", status: "Acquired", text: "API gateway for point-of-sale utility bills in Douala. Successfully acquired by a regional banking consortium in Q3 2023." },
  { name: "Ubuntu-X", sector: "Cloud and tooling", region: "South-West", year: "2022", text: "Decentralized software tooling and talent cloud matching Cameroon's best engineers with European scaleups." },
  { name: "ZoraDeliver", sector: "Logistics and mobility", region: "South-West", year: "2021", status: "Closed", text: "Last-mile grocery delivery in Buea. Ceased operations in late 2022 following margin compression and high cold-storage fuel overheads." },
];

const SECTORS = ["Cloud and tooling", "Supply chain", "Fintech", "Agritech", "Edtech", "Healthtech", "E-commerce", "Logistics and mobility", "Energy and climate", "Media and creative", "Other"];
const REGIONS = ["Adamawa", "Centre", "East", "Far North", "Littoral", "North", "North-West", "West", "South", "South-West"];
const STAGES = ["Idea", "Building", "Trading"];
const YEARS = ["2023", "2022", "2021", "2020"];

export default function PortfolioGrid() {
  const [f, setF] = useState({ sector: "", region: "", stage: "", year: "", programme: "" });
  const list = useMemo(() => COMPANIES.filter((c) =>
    (!f.sector || c.sector === f.sector) && (!f.region || c.region === f.region) && (!f.year || c.year === f.year)
    // stage and programme are not yet recorded per company, so choosing one shows no matches
    && !f.stage && !f.programme), [f]);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="stack-lg" style={{ gap: 28 }}>
      <form className="selects card grey" style={{ padding: 24 }} onSubmit={(e) => e.preventDefault()}>
        <label className="field">Sector<select value={f.sector} onChange={set("sector")}><option value="">All sectors</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Region<select value={f.region} onChange={set("region")}><option value="">All regions</option>{REGIONS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Stage<select value={f.stage} onChange={set("stage")}><option value="">All stages</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Year supported<select value={f.year} onChange={set("year")}><option value="">All years</option>{YEARS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field">Programme<select value={f.programme} onChange={set("programme")}><option value="">All programmes</option></select></label>
        <div className="row" style={{ gap: 6 }}>
          <button type="submit" className="pill pill-dark">Show companies</button>
          <button type="button" className="pill" style={{ color: "var(--orange-ink)", padding: "0 12px" }}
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
            <a href="#" className="textlink">See the profile: {c.name} <Arrow /></a>
          </article>
        ))}
      </div>
    </div>
  );
}
