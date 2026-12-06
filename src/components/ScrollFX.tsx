"use client";
import { useEffect } from "react";

/** Scroll progress bar, hero parallax var (--sy) and reveal-on-scroll for every .rv element. */
export default function ScrollFX() {
  useEffect(() => {
    const h = document.documentElement;
    h.classList.add("rvon");
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    const revealVisible = () => {
      if (!io) {
        targets.forEach((el) => el.classList.add("in"));
        return;
      }
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < innerHeight * 0.94 && rect.bottom > 0) {
          el.classList.add("in");
          io?.unobserve(el);
        }
      });
    };
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io?.unobserve(e.target);
        }
      }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      targets.forEach((el) => io?.observe(el));
    }
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { revealVisible(); const m = h.scrollHeight - innerHeight; h.style.setProperty("--p", String(m > 0 ? scrollY / m : 0)); h.style.setProperty("--sy", String(scrollY)); }); };
    on(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io?.disconnect(); removeEventListener("scroll", on); removeEventListener("resize", on); h.classList.remove("rvon"); };
  }, []);
  return <div className="prog" aria-hidden="true" />;
}
