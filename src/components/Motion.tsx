"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Watches every [data-reveal] element on the page and adds `.is-visible`
 * when it scrolls into view. Drives fade-ups, progress bars, image wipes.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    // A scroll check (rather than IntersectionObserver) also reveals elements that were
    // skipped past by a fast scroll / anchor jump, and works on clip-path'd elements.
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    let raf = 0;
    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.9;
      // Read every position first, then write classes: one layout pass per frame (no layout thrashing)
      const show = pending.filter((el) => el.getBoundingClientRect().top < limit);
      if (show.length) {
        show.forEach((el) => el.classList.add("is-visible"));
        pending = pending.filter((el) => !el.classList.contains("is-visible"));
      }
      if (!pending.length) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
  return null;
}

/** Number that counts up from 0 once it scrolls into view. */
export function Counter({ value, suffix = "", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / duration, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}
