"use client";

import { useState } from "react";
import { REGIONS } from "@/lib/regions";
import { img } from "@/components/ui";

const PHOTOS: Record<string, string> = {
  Centre: "yaounde-2.jpg", East: "bertoua-1.jpg", West: "programmes-hero.jpg",
  "North-West": "bamenda-1.jpg", South: "sangmelima.jpg", "Far North": "far-north.jpg",
};

export type RegionInfo = { region: string; note?: string; href?: string; cta?: string };

/** Dot map of Cameroon with a pulsing marker in each regional capital,
 *  linked to a list of region tiles (hovering either highlights both). */
export default function CameroonMap({ items, hq = ["South-West"] }: { items: RegionInfo[]; hq?: string[] }) {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="split" style={{ alignItems: "start", gap: 56 }}>
      <div className="map-wrap reveal">
        <img src={img("cameroon-dots.svg")} alt="Map of Cameroon showing Mountain Hub's ten regional communities" />
        {REGIONS.map((r, i) => (
          <button key={r.region} type="button" className={`marker${hq.includes(r.region) ? " hq" : ""}${on === r.region ? " on" : ""}`}
            style={{ left: `${r.x}%`, top: `${r.y}%`, ["--d" as string]: `${i * 0.26}s` }}
            aria-label={`${r.region}, ${r.city}`} onMouseEnter={() => setOn(r.region)} onMouseLeave={() => setOn(null)}
            onFocus={() => setOn(r.region)} onBlur={() => setOn(null)}>
            <span className="label">{r.city}</span>
          </button>
        ))}
      </div>
      <div className="region-list">
        {items.map((it, i) => {
          const r = REGIONS.find((x) => x.region === it.region)!;
          const photo = PHOTOS[it.region];
          const Tag = it.href ? "a" : "div";
          return (
            <Tag key={it.region} {...(it.href ? { href: it.href, ...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}) } : {})} className={`region${on === it.region ? " on" : ""}`}
              onMouseEnter={() => setOn(it.region)} onMouseLeave={() => setOn(null)}>
              <span className="thumb" style={photo ? { backgroundImage: `url(${img(photo)})` } : undefined}>
                {!photo && String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <b>{it.region}</b>
                <span>{r.city}</span>
                {it.note && <span style={{ display: "block", marginTop: 4, fontSize: 12, lineHeight: 1.45 }}>{it.note}</span>}
                {it.cta && <span className="join" style={{ display: "block", marginTop: 4 }}>{it.cta}{it.href?.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}</span>}
              </span>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
