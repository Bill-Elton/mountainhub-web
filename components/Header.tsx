import Link from "next/link";
import { withBase } from "@/lib/base";

const LINKS = [
  { label: "Programmes", href: "/programmes" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export default function Header({ active = "Home" }: { active?: string }) {
  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility-inner">
          <Link href="/programmes#open">Apply</Link>
          <a href="mailto:hq@mountainhub.africa">Contact</a>
          <a href="#" aria-label="Français" className="lang">FR</a>
        </div>
      </div>
      <div className="wrap nav-inner">
        <Link href="/" aria-label="Mountain Hub home">
          <img src={withBase("/images/mh-dark.png")} alt="Mountain Hub" className="logo-img" />
        </Link>
        <nav aria-label="Main" className="main-nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={active === l.label ? "active" : undefined}
              aria-current={active === l.label ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/partner" className="nav-cta">Partner with us</Link>
        </nav>
      </div>
    </header>
  );
}
