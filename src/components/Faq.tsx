"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/lib/site";

const CHARS_PER_SECOND = 110;

/**
 * Types the answer out letter by letter each time it opens.
 * The full text is laid out invisibly underneath, so the panel opens to its final
 * height straight away and nothing below jumps while the text is typing.
 */
function TypedAnswer({ text, active }: { text: string; active: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }

    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const n = Math.min(text.length, Math.floor(((now - start) / 1000) * CHARS_PER_SECOND));
      setCount(n);
      if (n < text.length) raf = requestAnimationFrame(tick);
    };

    // Only start once the answer is actually on screen (e.g. the first FAQ, open on load)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (ref.current) io.observe(ref.current);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [active, text]);

  const typing = active && count < text.length;

  return (
    <p ref={ref} className="faq__typed">
      <span className="faq__sr">{text}</span>
      <span className="faq__ghost" aria-hidden>{text}</span>
      <span className="faq__live" aria-hidden>
        {text.slice(0, count)}
        {typing && <span className="faq__caret" />}
      </span>
    </p>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq__item${isOpen ? " is-open" : ""}`} key={f.q}>
            <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              {f.q}
              <span>{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
            </button>
            <div className="faq__a">
              <div><TypedAnswer text={f.a} active={isOpen} /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
