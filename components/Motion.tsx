"use client";

import { useEffect } from "react";

// Gentle reveal on scroll (".reveal" blocks and the children of ".reveal-group"),
// and figures that count up once when first seen (".countup").
// Content stays visible without JavaScript; nothing moves under reduced motion.
function countUp(el: HTMLElement) {
  const text = el.dataset.final ?? el.textContent ?? "";
  el.dataset.final = text;
  const m = text.match(/^(\$?)([\d,]+)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num.replace(/,/g, ""));
  if (!target || post.includes("/")) return;
  const fmt = (n: number) => pre + (num.includes(",") ? n.toLocaleString("en-US") : String(n)) + post;
  const start = performance.now();
  const dur = 1700;
  const tick = (t: number) => {
    const p = Math.max(0, Math.min(1, (t - start) / dur));
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = fmt(0);
  requestAnimationFrame(tick);
}

export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els: HTMLElement[] = [
      ...document.querySelectorAll<HTMLElement>("main .reveal"),
      ...document.querySelectorAll<HTMLElement>("main .reveal-group > *"),
    ];
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      const parent = el.parentElement;
      const i = parent?.classList.contains("reveal-group") ? Array.from(parent.children).indexOf(el) : 0;
      el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
      el.classList.add("rv");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add("in");
        el.querySelectorAll<HTMLElement>(".countup").forEach(countUp);
        if (el.classList.contains("countup")) countUp(el);
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    els.filter((el) => el.classList.contains("rv")).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
