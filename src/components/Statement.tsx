"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";

type Part = string | { img: string; alt: string; pos?: string };

const parts: Part[] = [
  "The moments that remain with us:",
  { img: "/works/thumbs/keep-hope-alive.webp", alt: "", pos: "50% 30%" },
  "faith, uncertainty,",
  { img: "/works/thumbs/her-majesty.webp", alt: "", pos: "50% 40%" },
  "love, change",
  { img: "/works/thumbs/ready-or-not.webp", alt: "", pos: "40% 40%" },
  "and becoming, held in",
  { img: "/works/thumbs/shine-shine-bobo.webp", alt: "", pos: "50% 45%" },
  "symbol and texture.",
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
          <p className="hand">— Eze Ebube, artist statement</p>
          <Link href="/about" className="link-arrow">
            Meet the artist <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
