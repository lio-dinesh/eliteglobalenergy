"use client";

import { useEffect } from "react";

/**
 * 3D tilt + light glare for every element with [data-tilt].
 * Mouse only (touch devices keep their normal tap behaviour); off for reduced motion.
 */
export function TiltController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let active: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      raf = 0;
      if (!active || !last) return;
      const r = active.getBoundingClientRect();
      const px = (last.clientX - r.left) / r.width;
      const py = (last.clientY - r.top) / r.height;
      const max = Number(active.dataset.tilt) || 10;
      active.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
      active.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
      active.style.setProperty("--mx", `${px * 100}%`);
      active.style.setProperty("--my", `${py * 100}%`);
    };

    const leave = () => {
      if (!active) return;
      active.classList.remove("is-tilting");
      active.style.setProperty("--rx", "0deg");
      active.style.setProperty("--ry", "0deg");
      active = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (el !== active) {
        leave();
        if (el) {
          active = el;
          el.classList.add("is-tilting");
        }
      }
      last = e;
      if (active && !raf) raf = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
