"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/base";

const ENTREPRENEURS = [
  { label: "Founders Hub", href: "https://entrepreneurs.mountainhub.africa/" },
  { label: "Startup Cameroon", href: "https://startupcameroon.cm/" },
];

const LINKS = [
  { label: "Programmes", href: "/programmes" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

// Transparent over the photo hero, turns solid white once the page scrolls.
export default function Header({ active }: { active?: string }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  // Close the Entrepreneurs menu on outside click or Escape.
  useEffect(() => {
    if (!drop) return;
    const onDown = (e: MouseEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDrop(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDrop(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [drop]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${solid || open ? " solid" : ""}${open ? " open" : ""}`}>
      <div className="container">
        <Link href="/" className="brand" aria-label="Mountain Hub home">
          <img className="logo-light" src={withBase("/images/mh-light.png")} alt="Mountain Hub" />
          <img className="logo-dark" src={withBase("/images/mh-dark.png")} alt="" aria-hidden="true" />
        </Link>
        <nav className="primary" aria-label="Main" id="primary-nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active === l.label ? "page" : undefined}
              onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className={`nav-drop${drop ? " is-open" : ""}`} ref={dropRef}
            onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button type="button" className="nav-drop-btn" aria-expanded={drop} aria-controls="entrepreneurs-menu"
              onClick={() => setDrop(!drop)}>
              Entrepreneurs
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4.5L6 8l3.5-3.5" /></svg>
            </button>
            <ul className="nav-drop-menu" id="entrepreneurs-menu">
              {ENTREPRENEURS.map((e) => (
                <li key={e.href}>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" onClick={() => { setDrop(false); setOpen(false); }}>
                    {e.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="actions">
          <Link href="/apply" className="pill pill-ghost hide-sm">Apply</Link>
          <Link href="/partner" className="pill pill-orange">Partner with us</Link>
          <a href="#" className="lang hide-sm" aria-label="Français">FR</a>
          <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
