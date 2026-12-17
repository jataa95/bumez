"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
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

        <figure className="hero__stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="hero__spot" aria-hidden />
          <Link
            href={w.href}
            className="hero__frame"
            style={{ "--ratio": `${w.w} / ${w.h}` } as React.CSSProperties}
            aria-label={`${w.title}, view the work`}
          >
            {hung.map((h, n) => (
              <Image
                key={h.slug}
                src={h.src}
                alt={n === active ? h.alt : ""}
                width={h.w}
                height={h.h}
                sizes="(max-width: 900px) 80vw, 36vw"
                priority={n === 0}
                loading={n === 0 ? undefined : "eager"}
                className={n === active ? "is-on" : ""}
              />
            ))}
          </Link>
          <figcaption className="hero__label">
            <span className="hero__label-n">No. {pad(w.no)}</span>
            <span key={w.slug} className="hero__label-title">
              {w.title}
            </span>
            <span className="hero__label-room">
              {w.room} · {site.collection}
            </span>
            <Link href={w.href} className="hero__label-link">
              View the work <span aria-hidden>→</span>
            </Link>
          </figcaption>
        </figure>
      </div>

      <div className="wrap hero__foot">
        <div className="hero__dots" role="tablist" aria-label="Works on the wall">
          {hung.map((h, n) => (
            <button
              key={h.slug}
              type="button"
              role="tab"
              aria-selected={n === active}
              aria-label={h.title}
              className={`hero__dot${n === active ? " is-on" : ""}`}
              onClick={() => show(n)}
            >
              <span className="hero__dot-n">{pad(n + 1)}</span>
              <span className="hero__dot-bar">
                <i />
              </span>
            </button>
          ))}
        </div>
        <span className="hero__scroll" aria-hidden>
          Scroll
        </span>
      </div>
    </section>
  );
}
