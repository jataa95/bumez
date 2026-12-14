"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site, works } from "@/content/site";

/** Deal the collection into columns, each listed twice so the drift can loop seamlessly. */
const COLS = 3;
const columns = Array.from({ length: COLS }, (_, c) => works.filter((_, n) => n % COLS === c));
const speeds = [95, 120, 105];

export function Hero() {
  const [ready, setReady] = useState(false);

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

  return (
    <section className={`hero${ready ? " is-ready" : ""}`} aria-label="Introduction" data-theme="dark">
      <div className="hero__mosaic" aria-hidden>
        <div className="hero__tilt">
          {columns.map((col, c) => (
            <div key={c} className={`hero__col${c % 2 ? " is-down" : ""}`} style={{ animationDuration: `${speeds[c]}s` }}>
              {[...col, ...col].map((w, n) => (
                <Link key={`${w.slug}-${n}`} href={w.href} className="hero__tile" tabIndex={-1}>
                  <Image src={w.mini} alt="" width={w.w} height={w.h} sizes="(max-width: 900px) 34vw, 17vw" loading={n < 3 ? "eager" : "lazy"} />
                  <span className="hero__tile-label">
                    <span>No. {String(w.no).padStart(2, "0")}</span>
                    {w.title}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hero__shade" aria-hidden />

      <div className="wrap hero__copy">
        <p className="hero__kicker">
          <span className="pulse" aria-hidden /> {site.fullName} · {site.collection} · {site.year}
        </p>
        <h1 className="hero__title" aria-label="Bumez">
          <span className="hero__line" aria-hidden>
            {"Bumez".split("").map((c, n) => (
              <span key={n} className="char" style={{ transitionDelay: `${0.15 + n * 0.06}s` }}>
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
          Forty works on faith, love, resilience and becoming. The human story, held in symbol and texture.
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

      <div className="hero__ticker" aria-hidden>
        <div className="hero__ticker-track">
          {[0, 1].map((copy) =>
            works.map((w) => (
              <span key={`${copy}-${w.slug}`} className="hero__ticker-item">
                <b>No. {String(w.no).padStart(2, "0")}</b> {w.title}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
