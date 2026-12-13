"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { works } from "@/content/site";
import { openWork, UNVEIL_EVENT } from "./enquire";

/**
 * The studio ritual: every painting is shown first under a cloth, then unveiled on camera.
 * A reel player that plays while in view and moves on to the next unveiling when one ends.
 */
export function Unveiling() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const w = works[i];

  // play only while the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    video.current!.muted = muted;
  }, [muted, i]);

  useEffect(() => {
    const v = video.current!;
    if (inView && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    else v.pause();
  }, [inView, i]);

  useEffect(() => {
    const on = (e: Event) => {
      const n = works.findIndex((x) => x.slug === (e as CustomEvent<string>).detail);
      if (n >= 0) {
        setI(n);
        setProgress(0);
      }
    };
    window.addEventListener(UNVEIL_EVENT, on);
    return () => window.removeEventListener(UNVEIL_EVENT, on);
  }, []);

  const pick = (n: number) => {
    setI(n);
    setProgress(0);
  };

  const toggle = () => {
    const v = video.current!;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section ref={section} id="unveiling" className="section unveiling" data-theme="dark">
      <div className="wrap">
        <div className="unveiling__head" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">The unveiling</p>
            <h2 className="display">
              Under the cloth, <em>a new world</em>
            </h2>
          </div>
          <p className="unveiling__intro">
            No painting leaves the studio quietly. Each one stands under a white or crimson cloth until the moment it is pulled away. Pick a title
            and watch it happen.
          </p>
        </div>

        <div className="unveiling__stage" data-reveal>
          <div className="reel-frame">
            <video
              ref={video}
              key={w.reel}
              src={`/reels/${w.reel}.mp4`}
              poster={`/reels/${w.reel}.jpg`}
              muted={muted}
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                setProgress(v.duration ? v.currentTime / v.duration : 0);
              }}
              onEnded={() => pick((i + 1) % works.length)}
              onClick={toggle}
              data-cursor={playing ? "Pause" : "Play"}
              aria-label={`Video: ${w.title} being unveiled by the artist.`}
            />
            <span className="reel-frame__bar" aria-hidden>
              <span style={{ transform: `scaleX(${progress})` }} />
            </span>
            <div className="reel-frame__controls">
              <button onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
                {playing ? (
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                  </svg>
                )}
              </button>
              <button onClick={() => setMuted((m) => !m)} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted}>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
                  {muted ? (
                    <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  ) : (
                    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          <div className="unveiling__side">
            <div className="unveiling__now" key={w.slug}>
              <p className="unveiling__n">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="unveiling__title">{w.title}</h3>
              <blockquote className="unveiling__words">“{w.words}”</blockquote>
              <button className="link-arrow" onClick={() => openWork(w.slug)} data-cursor="View">
                See the finished painting <span aria-hidden>→</span>
              </button>
            </div>

            <ol className="unveiling__list" aria-label="Unveilings">
              {works.map((x, n) => (
                <li key={x.slug}>
                  <button className={n === i ? "is-active" : ""} onClick={() => pick(n)} aria-current={n === i}>
                    <span className="unveiling__thumb">
                      <Image src={x.src} alt="" fill sizes="56px" />
                    </span>
                    <span className="unveiling__item-n">{String(n + 1).padStart(2, "0")}</span>
                    <span className="unveiling__item-title">{x.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
