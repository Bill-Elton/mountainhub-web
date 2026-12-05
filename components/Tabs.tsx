"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type TabItem = { id: string; label: ReactNode; panel: ReactNode };

/** Pill tabs that switch a panel, like a "find your path" selector.
 *  Keyboard: arrow keys move between tabs. A matching #hash opens that tab. */
export default function Tabs({ items, label }: { items: TabItem[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const i = items.findIndex((t) => `#${t.id}` === window.location.hash);
      if (i >= 0) setCurrent(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = items.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : null;
    if (next === null) return;
    e.preventDefault();
    setCurrent(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tablist" role="tablist" aria-label={label}>
        {items.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" className="tab"
            id={`${uid}-tab-${i}`} aria-selected={current === i} aria-controls={`${uid}-panel-${i}`}
            tabIndex={current === i ? 0 : -1} onClick={() => setCurrent(i)} onKeyDown={(e) => onKey(e, i)}>
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div key={t.id} id={`${uid}-panel-${i}`} role="tabpanel" aria-labelledby={`${uid}-tab-${i}`}
          className="tabpanel" hidden={current !== i}>
          <span id={t.id} style={{ position: "absolute", marginTop: -160 }} aria-hidden="true" />
          {t.panel}
        </div>
      ))}
    </div>
  );
}
