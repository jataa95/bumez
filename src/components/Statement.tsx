"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";

type Part = string | { img: string; alt: string; pos?: string };

const parts: Part[] = [
  "Bumez paints",
  { img: "/works/psalm-23.webp", alt: "", pos: "50% 25%" },
  "a little prayer, a candle",
  { img: "/works/farewell.webp", alt: "", pos: "45% 50%" },
  "for someone missed, a mother",
  { img: "/works/the-best-part-of-life.webp", alt: "", pos: "50% 40%" },
  "holding on, and the loneliness",
  { img: "/works/alone-in-my-head.webp", alt: "", pos: "60% 20%" },
  "of a full room. Every canvas is a 1 of 1.",
];

/** Big editorial sentence with painted "swatches" set inline; words light up as you scroll through it. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.3;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const lit = p * words.length;
      words.forEach((w, n) => (w.style.opacity = String(0.14 + 0.86 * Math.min(1, Math.max(0, lit - n)))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="statement" className="statement">
      <div className="wrap">
        <p className="eyebrow">An introduction</p>
        <p ref={ref} className="statement__text">
          {parts.map((p, n) =>
            typeof p === "string" ? (
              <Fragment key={n}>
                {p.split(" ").map((word, k) => (
                  <Fragment key={k}>
                    <span className="w">{word}</span>{" "}
                  </Fragment>
                ))}
              </Fragment>
            ) : (
              <Fragment key={n}>
                <span className="w swatch">
                  <Image src={p.img} alt={p.alt} fill sizes="160px" style={{ objectPosition: p.pos }} />
                </span>{" "}
              </Fragment>
            ),
          )}
        </p>
        <div className="statement__foot">
          <p className="hand">— most times I just let the art speak</p>
          <a href="#artist" className="link-arrow">
            Meet the artist <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
