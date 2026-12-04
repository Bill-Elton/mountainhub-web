// Crossfading, slowly zooming photo layers behind the home hero.
// Pure CSS (see app/motion.css): no JavaScript needed, and it stops
// for visitors who ask their system for reduced motion.
const SLIDES = ["s1", "s2", "s3", "s4", "s5"];

export default function HeroSlides() {
  return (
    <div className="hero-slides" aria-hidden="true">
      {SLIDES.map((s, i) => (
        <div key={s} className={`hero-slide ${s}`} style={{ ["--i" as string]: i }} />
      ))}
      <div className="hero-tint" />
    </div>
  );
}
