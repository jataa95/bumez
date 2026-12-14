"use client";

import { useEffect, useRef, useState } from "react";

/** Runs before first paint: decides whether this visit gets the preloader. */
export const preloadScript = `try{document.documentElement.classList.add(sessionStorage.getItem("bz-seen")?"no-preload":"is-preloading")}catch(e){document.documentElement.classList.add("no-preload")}`;

const MIN_MS = 1600;
const MAX_MS = 4500;

export function Preloader() {
  const [phase, setPhase] = useState<"run" | "out" | "gone">("run");
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("is-preloading")) {
      const id = requestAnimationFrame(() => setPhase("gone"));
      return () => cancelAnimationFrame(id);
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduce ? 300 : MIN_MS;
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    let raf = 0;
    let timer = 0;
    const tick = (now: number) => {
      const t = now - start;
      // Ease towards 90% on time alone; the last stretch waits for the page to load.
      const target = loaded || t > MAX_MS ? 1 : 0.9;
      const p = Math.min(target, 1 - Math.pow(1 - Math.min(t / min, 1), 3));
      if (count.current) count.current.textContent = String(Math.round(p * 100)).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        try { sessionStorage.setItem("bz-seen", "1"); } catch {}
        setPhase("out");
        root.classList.remove("is-preloading");
        window.dispatchEvent(new Event("bz:loaded"));
        timer = window.setTimeout(() => setPhase("gone"), 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={`preloader${phase === "out" ? " is-out" : ""}`} aria-hidden>
      <div className="preloader__inner">
        <span className="preloader__name">
          Bumez<i>.</i>
        </span>
        <span className="preloader__line">
          <i ref={bar} />
        </span>
        <span className="preloader__meta">
          <span>Collection 01</span>
          <span ref={count}>000</span>
        </span>
      </div>
    </div>
  );
}
