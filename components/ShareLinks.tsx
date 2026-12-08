"use client";

import { useState } from "react";

const SITE = "https://mountainhub.africa";

/** Share links for an article. The share URL always points at the public site. */
export default function ShareLinks({ path, title }: { path: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE}${path}`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };
  return (
    <div className="share stack" style={{ gap: 12 }}>
      <h2 className="eyebrow">Share</h2>
      <ul>
        <li><a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
        <li><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
        <li><a href={`https://x.com/intent/post?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">X<span className="sr-only"> (opens in a new tab)</span></a></li>
        <li><button type="button" onClick={copy}>{copied ? "Link copied" : "Copy link"}</button></li>
      </ul>
      <p className="small muted">WhatsApp first. It matters more than X in this market.</p>
    </div>
  );
}
