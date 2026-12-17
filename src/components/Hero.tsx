"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { site, workBy } from "@/content/site";

/** The works hung in the hero, one at a time. */
const hung = [
  "beauty-in-difference",
  "psalm-23",
  "the-best-part-of-life",
  "brothers-love",
  "still-holding-on-to-love",
  "shine-shine-bobo",
].map(workBy);

const HOLD_MS = 7000;
const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    // Wait for the preloader to lift on a first visit; otherwise start straight away.
    if (document.documentElement.classList.contains("is-preloading")) {
      const go = () => setReady(true);
      window.addEventListener("bz:loaded", go, { once: true });
      return () => window.removeEventListener("bz:loaded", go);
    }
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % hung.length), HOLD_MS);
    return () => clearTimeout(t);
  }, [ready, paused, active]);

  const show = useCallback((n: number) => setActive((n + hung.length) % hung.length), []);
  const w = hung[active];

  return (
    <section
      className={`hero${ready ? " is-ready" : ""}${paused ? " is-paused" : ""}`}
      aria-label="Introduction"
      data-theme="dark"
      style={{ "--hold": `${HOLD_MS}ms` } as React.CSSProperties}
    >
      {/* the room takes on the colour of the painting on the wall */}
      <div className="hero__ambient" aria-hidden>
        {hung.map((h, n) => (
          <Image key={h.slug} src={h.mini} alt="" width={h.w} height={h.h} sizes="30vw" className={n === active ? "is-on" : ""} />
        ))}
      </div>
      <div className="hero__vignette" aria-hidden />

      <div className="wrap hero__grid">
        <figure
          className="hero__stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
          onPointerMove={(e) => {
            if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            if (d && Math.abs(e.clientX - d.x) > 40) show(active + (e.clientX < d.x ? 1 : -1));
          }}
        >
          <div className="hero__spot" aria-hidden />
          <div className="hero__deck">
            {hung.map((h, n) => {
              const d = (n - active + hung.length) % hung.length;
              const pos = d === 0 ? "0" : d === 1 ? "1" : d === 2 ? "2" : d === hung.length - 1 ? "out" : "hide";
              return (
                <Link
                  key={h.slug}
                  href={h.href}
                  className="hero__card"
                  data-pos={pos}
                  style={{ "--r": `${h.w} / ${h.h}` } as React.CSSProperties}
                  aria-label={d === 0 ? `${h.title}, view the work` : `Show ${h.title}`}
                  aria-hidden={d > 2 && d !== hung.length - 1 ? true : undefined}
                  tabIndex={d === 0 ? 0 : -1}
                  draggable={false}
                  onClick={(e) => {
                    if (drag.current?.moved || d !== 0) {
                      e.preventDefault();
                      if (d !== 0 && d <= 2) show(n);
                    }
                  }}
                >
                  <span className="hero__card-img">
                    <Image
                      src={h.src}
                      alt={d === 0 ? h.alt : ""}
                      width={h.w}
                      height={h.h}
                      sizes="(max-width: 900px) 70vw, 32vw"
                      priority={n === 0}
                      loading={n === 0 ? undefined : "eager"}
                      draggable={false}
                    />
                  </span>
                </Link>
              );
            })}
          </div>
          <figcaption className="hero__caption">
            <span className="hero__caption-text" key={w.slug}>
              <span className="hero__caption-n">No. {pad(w.no)}</span>
              <Link href={w.href} className="hero__caption-title">
                {w.title}
              </Link>
              <span className="hero__caption-room">
                {w.room} · {site.collection}
              </span>
            </span>
            <span className="hero__controls">
              <button type="button" className="hero__arrow" onClick={() => show(active - 1)} aria-label="Previous work">
                ←
              </button>
              <span className="hero__count">
                {pad(active + 1)} <i>/</i> {pad(hung.length)}
              </span>
              <button type="button" className="hero__arrow" onClick={() => show(active + 1)} aria-label="Next work">
                →
              </button>
            </span>
            <span className="hero__progress" aria-hidden>
              <i key={`${w.slug}-${paused}`} />
            </span>
          </figcaption>
        </figure>

        <div className="hero__copy">
          <p className="hero__kicker">
            <span className="hero__rule" aria-hidden /> {site.fullName} · {site.collection} · {site.year}
          </p>
          <h1 className="hero__title" aria-label="Bumez">
            <span className="hero__line" aria-hidden>
              {"Bumez".split("").map((c, n) => (
                <span key={n} className="char" style={{ transitionDelay: `${0.1 + n * 0.06}s` }}>
                  {c}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero__motto">
            <svg viewBox="0 0 64 40" className="dove" aria-hidden>
              <path
                fill="currentColor"
                d="M2 30c6-1 11-4 15-8 2-2 4-3 7-3l6 1c-3-5-4-11-2-18 3 5 8 9 14 11 2 1 4 2 5 4l3-1c3 0 5 1 7 3l-5 1c-1 4-4 8-9 10-4 2-9 2-13 1l-6 7-2-6c-6 2-13 2-20-2z"
              />
            </svg>
            {site.motto}
          </p>
          <p className="hero__lede">
            Paintings on faith, love, resilience and becoming. The human story, held in symbol and texture.
          </p>
          <div className="hero__actions">
            <Link href="/works" className="btn btn--light">
              View the collection <span aria-hidden>→</span>
            </Link>
            <Link href="/unveilings" className="btn btn--ghost">
              Watch an unveiling <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      <span className="hero__scroll" aria-hidden>
        Scroll
      </span>
    </section>
  );
}
