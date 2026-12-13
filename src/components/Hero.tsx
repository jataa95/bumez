"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroSlides, works } from "@/content/site";
import { openWork } from "./enquire";

const slides = heroSlides.map((slug) => works.find((w) => w.slug === slug)!);
const HOLD = 7000;
/** time the veil takes to fall over the old painting, before the next one is swapped in beneath it */
const COVER = 1000;
/** veils alternate like the studio reels: white cloth, crimson cloth */
const veils = ["white", "crimson"] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const go = (n: number) => {
    if (n === i) return;
    setI(n);
    setTurn((t) => t + 1);
  };

  // swap the painting once the veil has fallen over the old one
  useEffect(() => {
    if (i === shown) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShown(i), still ? 0 : COVER);
    return () => clearTimeout(t);
  }, [i, shown]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go((i + 1) % slides.length), HOLD);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);

  // halo of light + parallax follow the pointer (or drift slowly on touch)
  useEffect(() => {
    const el = root.current!;
    let raf = 0, tx = 0.66, ty = 0.36, x = tx, y = ty;
    const t0 = performance.now();
    const fine = matchMedia("(pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
    };
    const tick = (now: number) => {
      if (!fine && !still) {
        const t = (now - t0) / 1000;
        tx = 0.6 + Math.sin(t * 0.35) * 0.25;
        ty = 0.4 + Math.cos(t * 0.27) * 0.15;
      }
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--px", `${(x - 0.5).toFixed(4)}`);
      el.style.setProperty("--py", `${(y - 0.5).toFixed(4)}`);
      raf = requestAnimationFrame(tick);
    };
    if (fine) el.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  const s = slides[shown];
  const title = "Bumez".split("");

  return (
    <section ref={root} className={`hero${ready ? " is-ready" : ""}`} aria-label="Introduction" data-theme="dark">
      <div className="hero__wall" aria-hidden />

      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="pulse" aria-hidden /> Artist · 1 of 1 originals for collectors
          </p>
          <h1 className="hero__title" aria-label="Bumez">
            <span className="hero__line" aria-hidden>
              {title.map((c, n) => (
                <span key={n} className="char" style={{ transitionDelay: `${0.15 + n * 0.06}s` }}>
                  {c}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero__motto" aria-hidden>
            <svg viewBox="0 0 64 40" className="dove">
              <use href="#dove" />
            </svg>
            Welcome to Heaven
          </p>
          <p className="hero__lede">
            I create beautiful things. Paintings of prayer, grief, love and solitude, built up in thick, sculpted paint and unveiled one at a time.
          </p>
          <div className="hero__actions">
            <a href="#gallery" className="btn btn--light">
              Enter the gallery <span aria-hidden>→</span>
            </a>
            <a href="#unveiling" className="btn btn--ghost">
              Watch an unveiling
            </a>
          </div>
        </div>

        <div className="hero__hang" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span className="hero__lamp" aria-hidden />
          <button className="hero__frame" onClick={() => openWork(s.slug)} data-cursor="View" aria-label={`View ${s.title}`}>
            <span className="hero__canvas">
              <Image key={s.slug} src={s.src} alt={s.alt} fill sizes="(max-width: 900px) 90vw, 40vw" priority className="hero__img" />
              <span key={turn} className={`veil veil--${veils[turn % veils.length]}${turn === 0 ? " veil--first" : ""}`} aria-hidden>
                <span className="veil__fold" />
              </span>
            </span>
          </button>

          <div className="hero__plaque">
            <div>
              <span className="hero__plaque-n">No. {String(shown + 1).padStart(2, "0")} · 1 of 1</span>
              <span className="hero__plaque-title">{s.title}</span>
              <span className="hero__plaque-meta">
                {s.medium}
                {s.status ? ` · ${s.status}` : ""}
              </span>
            </div>
            <button className="hero__next" onClick={() => go((i + 1) % slides.length)} data-cursor="Unveil">
              <span className="hero__next-ring" key={`${i}-${paused}`} style={paused ? { animation: "none" } : { animationDuration: `${HOLD}ms` }} />
              <span className="sr-only">Unveil the next work</span>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M4 12a8 8 0 0 1 13.7-5.6M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6M4 20v-5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <p className="hero__hand" aria-hidden>
            <svg viewBox="0 0 120 60">
              <path d="M110 8 C 80 10, 40 18, 22 46 M22 46 l 2 -14 M22 46 l 13 -5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            unveiled tonight: {String(shown + 1).padStart(2, "0")} of {String(slides.length).padStart(2, "0")}
          </p>

          <figure className="hero__mini hero__mini--a" aria-hidden>
            <Image src="/works/hope.webp" alt="" width={496} height={646} sizes="140px" />
          </figure>
          <figure className="hero__mini hero__mini--b" aria-hidden>
            <Image src="/works/alone-in-my-head.webp" alt="" width={517} height={736} sizes="160px" />
          </figure>
        </div>
      </div>

      <a href="#statement" className="hero__scroll" aria-label="Scroll to the introduction">
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden />
      </a>

      {/* shared dove mark */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <symbol id="dove" viewBox="0 0 64 40">
          <path
            fill="currentColor"
            d="M2 30c6-1 11-4 15-8 2-2 4-3 7-3l6 1c-3-5-4-11-2-18 3 5 8 9 14 11 2 1 4 2 5 4l3-1c3 0 5 1 7 3l-5 1c-1 4-4 8-9 10-4 2-9 2-13 1l-6 7-2-6c-6 2-13 2-20-2z"
          />
        </symbol>
      </svg>
    </section>
  );
}
