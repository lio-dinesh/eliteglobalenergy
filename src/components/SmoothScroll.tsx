"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth (inertia) scrolling with Lenis.
 * - Mouse wheel / trackpad glide smoothly, synced to the display's refresh rate (60–144Hz+).
 * - Touch devices keep their native momentum scrolling (already smooth, and expected).
 * - Off automatically when the OS "reduce motion" setting is on.
 * - Paused while the mobile menu is open; the menu itself scrolls natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // glide amount: lower = floatier, higher = snappier
      wheelMultiplier: 1,
      smoothWheel: true,
      allowNestedScroll: true, // scrollable areas inside the page (mobile menu) scroll natively
      stopInertiaOnNavigate: true,
      anchors: { offset: -110 }, // in-page #links land below the fixed header
    });

    // Pause while the mobile menu is open (the Header toggles html.menu-open)
    const html = document.documentElement;
    let menuOpen = false;
    const sync = () => {
      const open = html.classList.contains("menu-open");
      if (open === menuOpen) return; // ignore Lenis's own class changes
      menuOpen = open;
      if (open) lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
