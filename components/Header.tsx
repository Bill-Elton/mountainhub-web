"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { withBase } from "@/lib/base";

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
          <a href="https://entrepreneurs.mountainhub.africa" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            Entrepreneurs<span className="sr-only"> (opens in a new tab)</span>
          </a>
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
