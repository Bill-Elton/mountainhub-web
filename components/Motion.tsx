"use client";

import { useEffect } from "react";

// Subtle movement across the site:
// - blocks fade and rise gently as they scroll into view, staggered
// - impact figures count up once when first seen
// - the header gains a soft shadow once the page is scrolled
// Content is fully visible without JavaScript; nothing moves when the
// visitor's system asks for reduced motion.
const REVEAL = [
  "main section .wrap > *",
  "main section [style*='grid-template-columns'] > *",
  "main section dl > *",
].join(",");

function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const m = text.match(/^(\$?)([\d,]+)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num.replace(/,/g, ""));
  if (!target || post.includes("/")) return;
  const fmt = (n: number) => pre + (num.includes(",") ? n.toLocaleString("en-US") : String(n)) + post;
  const start = performance.now();
  const dur = 1600;
  const tick = (t: number) => {
    const p = Math.max(0, Math.min(1, (t - start) / dur));
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = fmt(0);
  requestAnimationFrame(tick);
}

export default function Motion() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) =>
        !el.closest(".hero") &&
        !el.closest(".rv") &&
        !(el.getAttribute("style") ?? "").includes("grid-template-columns"), // let grid items stagger instead
    );
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) return; // already on screen: leave as is
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
      el.classList.add("rv");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>(".n").forEach(countUp);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => el.classList.contains("rv") && io.observe(el));

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
