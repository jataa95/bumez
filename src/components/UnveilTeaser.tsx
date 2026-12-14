"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** A single reveal reel, playing quietly, as a doorway to the Unveilings page. */
export function UnveilTeaser() {
  const box = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!;
    v.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={box} className="section teaser teaser--reel" data-theme="dark">
      <div className="wrap teaser__grid">
        <div className="teaser__copy" data-reveal>
          <p className="eyebrow eyebrow--light">The unveiling</p>
          <h2 className="display">
            Under the cloth, <em>a new world</em>
          </h2>
          <p className="teaser__text">
            No work leaves the studio quietly. Each one waits under a white or crimson cloth until the moment it is pulled away, on camera.
          </p>
          <Link href="/unveilings" className="btn btn--light">
            Watch the unveilings <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="teaser__reel" data-reveal>
          <video ref={video} src="/reels/psalm-23.mp4" poster="/reels/psalm-23.jpg" muted loop playsInline preload="metadata" aria-label="Psalm 23 being unveiled by the artist." />
        </div>
      </div>
    </section>
  );
}
