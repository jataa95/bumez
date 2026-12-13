"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const SRC = "/works/psalm-23.webp";
const ZOOM = 2.2;

const details = [
  { src: "/media/detail-halo.webp", title: "The halo", from: "Psalm 23", text: "Gold laid on in rings, like rays you could run a finger around." },
  { src: "/media/detail-petals.webp", title: "The petals", from: "In Her Prime", text: "A gown pulled up off the canvas in ruffles of cream and red." },
  { src: "/media/detail-gown.webp", title: "The beads", from: "The Best Part of Life", text: "Silk-blue folds edged with single raised dots of paint." },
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
            The paint <em>stands up</em>
          </h2>
          <p className="muted">
            On a phone screen these look like pictures. In the room they are sculpted: paint pushed into ridges, rings and petals that catch the
            light and throw their own small shadows. Move the loupe over the canvas.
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
            data-cursor=""
            onPointerMove={move}
            onPointerDown={move}
            onPointerLeave={(e) => e.pointerType === "mouse" && setLens(null)}
            style={{ touchAction: "none" }}
          >
            <Image src={SRC} alt="Psalm 23: a man in a cream robe kneels in prayer beneath a golden halo." fill sizes="(max-width: 900px) 92vw, 40vw" draggable={false} />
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
          <p className="hand upclose__cap">Psalm 23, the halo up close</p>
        </div>
      </div>
    </section>
  );
}
