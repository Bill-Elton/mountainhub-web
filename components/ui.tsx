import type { ReactNode } from "react";
import { withBase } from "@/lib/base";

export const img = (name: string) => withBase(`/images/${name}`);

export function Photo({ src, alt = "", className = "", style }: { src: string; alt?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`photo ${className}`} style={style}>
      <img src={img(src)} alt={alt} loading="lazy" />
    </div>
  );
}

/** Full-bleed photo hero. `slides` gives the home crossfade; otherwise one slowly drifting photo. */
export function Hero({ image, slides, align = "left", children }: { image?: string; slides?: string[]; align?: "left" | "center"; children: ReactNode }) {
  const home = align === "center";
  return (
    <section className={`hero ${home ? "hero-home" : "hero-page left"}${!image && !slides ? " plain" : ""}`}>
      {(image || slides) && (
        <div className="media" aria-hidden="true">
          {slides
            ? slides.map((s, i) => <div key={s} className="slide" style={{ backgroundImage: `url(${img(s)})`, ["--i" as string]: i }} />)
            : <div className="still" style={{ backgroundImage: `url(${img(image!)})` }} />}
        </div>
      )}
      <div className="container">
        <div className="inner rise">{children}</div>
      </div>
      {home && <span className="scroll-cue" aria-hidden="true" />}
    </section>
  );
}

/** Photo band used for closing calls to action. */
export function PhotoBand({ image, children }: { image: string; children: ReactNode }) {
  return (
    <section className="photo-band">
      <div className="bg" aria-hidden="true" style={{ backgroundImage: `url(${img(image)})` }} />
      <div className="container"><div className="inner reveal">{children}</div></div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, children, center = true }: { eyebrow?: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div className={`stack reveal ${center ? "center narrow" : ""}`} style={{ gap: 18 }}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h-section">{title}</h2>
      {children}
    </div>
  );
}

/** Breadcrumb trail shown at the top of detail pages. */
export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {items.map(([label, href], i) => (
          <li key={label}>{href ? <a href={withBase(href)}>{label}</a> : <span aria-current="page">{label}</span>}{i < items.length - 1 && <span aria-hidden="true" className="sep">/</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
