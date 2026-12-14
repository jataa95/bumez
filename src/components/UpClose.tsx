"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { practice } from "@/content/site";

const SRC = "/works/psalm-23.webp";
const ZOOM = 2.2;

const details = [
  { src: "/media/detail-halo.webp", title: "Gold circles", from: "Psalm 23", text: "A radiant gold halo, worked ring on ring." },
  { src: "/media/detail-wings.webp", title: "Great wings", from: "Ready or Not", text: "Black-and-white wings over a gold ground." },
  { src: "/media/detail-petals.webp", title: "Petals", from: "Her Prime", text: "The protective petals of a vast glowing flower." },
];

/** A loupe over a painting, plus three close crops of the surface. */
export function UpClose() {
  const box = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  return (
    <section className="section upclose" aria-labelledby="upclose-title">
      <div className="wrap upclose__grid">
        <div className="upclose__copy" data-reveal>
          <p className="eyebrow">Up close</p>
          <h2 id="upclose-title" className="display">
            Texture, memory <em>and meaning</em>
          </h2>
          <p className="muted">
            {practice.text}
          </p>

          <ul className="details">
            {details.map((d) => (
              <li key={d.src} className="detail">
                <span className="detail__img">
                  <Image src={d.src} alt={`Close-up of ${d.title.toLowerCase()} in ${d.from}`} fill sizes="(max-width: 900px) 30vw, 14vw" />
                </span>
                <span className="detail__title">{d.title}</span>
                <span className="detail__from">{d.from}</span>
                <span className="detail__text small">{d.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="upclose__art" data-reveal>
          <div
            ref={box}
            className="loupe"
            onPointerMove={move}
            onPointerDown={move}
            onPointerLeave={(e) => e.pointerType === "mouse" && setLens(null)}
            style={{ touchAction: "none" }}
          >
            <Image src={SRC} alt="Psalm 23 by Bumez: a figure in prayer beneath a radiant gold halo, a dove on the shoulder." fill sizes="(max-width: 900px) 92vw, 40vw" draggable={false} />
            {lens && (
              <span
                className="loupe__lens"
                aria-hidden
                style={{
                  left: lens.x,
                  top: lens.y,
                  backgroundImage: `url(${SRC})`,
                  backgroundSize: `${lens.w * ZOOM}px ${lens.h * ZOOM}px`,
                  backgroundPosition: `${-(lens.x * ZOOM - 90)}px ${-(lens.y * ZOOM - 90)}px`,
                }}
              />
            )}
            {!lens && <span className="loupe__hint hand">hover or touch to look closer</span>}
          </div>
          <p className="hand upclose__cap">Psalm 23 — move the loupe over it</p>
        </div>
      </div>
    </section>
  );
}
