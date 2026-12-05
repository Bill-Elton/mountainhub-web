"use client";

import { useEffect, useState } from "react";

export type Quote = { text: string; name: string; role: string; initials: string; kind?: string };

/** One large quote at a time; advances every 9 s, pauses on hover or focus. */
export default function Quotes({ items }: { items: Quote[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 9000);
    return () => clearInterval(t);
  }, [paused, items.length]);

  return (
    <div className="quotes" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} aria-roledescription="carousel">
      {items.map((q, n) => (
        <figure key={q.name} className="quote" hidden={n !== i} style={{ margin: 0 }}
          aria-roledescription="slide" aria-label={`${n + 1} of ${items.length}`}>
          <span className="quote-mark" aria-hidden="true">“</span>
          {q.kind && <p className="eyebrow">{q.kind}</p>}
          <blockquote>{q.text}</blockquote>
          <figcaption className="who">
            <span className="avatar" aria-hidden="true">{q.initials}</span>
            <span><b style={{ color: "var(--purple-900)" }}>{q.name}</b><br /><span className="small">{q.role}</span></span>
          </figcaption>
        </figure>
      ))}
      <div className="dots">
        {items.map((q, n) => (
          <button key={q.name} type="button" aria-label={`Show quote ${n + 1}: ${q.name}`}
            aria-current={n === i} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}
