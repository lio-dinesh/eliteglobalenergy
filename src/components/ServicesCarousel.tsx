"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { services as all } from "@/lib/site";

const services = all.filter((s) => s.featured);

function usePerView() {
  const [perView, setPerView] = useState(3);
  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return perView;
}

/** Give every card's text box the height of the tallest one, re-measured whenever the layout changes. */
function useEqualBodyHeights() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const bodies = () => Array.from(root.querySelectorAll<HTMLElement>(".service-card__body"));
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.removeProperty("--body-h");
        const tallest = Math.max(0, ...bodies().map((b) => b.offsetHeight));
        if (tallest) root.style.setProperty("--body-h", `${tallest}px`);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

export function ServicesCarousel() {
  const equalRef = useEqualBodyHeights();
  const perView = usePerView();
  const pages = Math.max(services.length - perView + 1, 1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => setIndex(((i % pages) + pages) % pages), [pages]);

  useEffect(() => {
    if (index >= pages) setIndex(0);
  }, [pages, index]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % pages), 4500);
    return () => clearInterval(id);
  }, [paused, pages]);

  return (
    <div
      ref={equalRef}
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel__viewport">
        <div
          className="carousel__track"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {services.map((s) => (
            <div className="carousel__slide" key={s.slug} style={{ flexBasis: `${100 / perView}%` }}>
              <article className="service-card" data-tilt="7">
                <div className="service-card__img">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
                <div className="service-card__body">
                  <h3>{s.title}</h3>
                  <p>{s.excerpt}</p>
                  <Link href={`/services#${s.slug}`} className="service-card__link" aria-label={`Learn more about ${s.title}`}>
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel__controls">
        <button className="carousel__arrow" onClick={() => go(index - 1)} aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <div className="carousel__dots">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              className={i === index ? "is-active" : undefined}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button className="carousel__arrow" onClick={() => go(index + 1)} aria-label="Next">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
