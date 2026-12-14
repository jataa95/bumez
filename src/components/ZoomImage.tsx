"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/** The full painting; click to view it full screen, click again to zoom into a spot. */
export function ZoomImage({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const open = () => {
    setZoom(false);
    dialog.current?.showModal();
    document.documentElement.classList.add("modal-open");
  };
  const pan = (e: React.PointerEvent | React.MouseEvent, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <>
      <button className="zoom-trigger" onClick={open} aria-label={`View ${alt.split(".")[0]} full screen`}>
        <Image src={src} alt={alt} width={w} height={h} sizes="(max-width: 900px) 92vw, 52vw" priority />
        <span className="zoom-trigger__hint" aria-hidden>
          <svg viewBox="0 0 24 24">
            <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 20 20M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          View full screen
        </span>
      </button>
      <dialog ref={dialog} className="zoom" aria-label={alt.split(".")[0]} onClose={() => document.documentElement.classList.remove("modal-open")}>
        <div
          className={`zoom__stage${zoom ? " is-zoomed" : ""}`}
          onPointerMove={(e) => zoom && pan(e, e.currentTarget)}
          onClick={(e) => {
            pan(e, e.currentTarget);
            setZoom((z) => !z);
          }}
        >
          <Image src={src} alt="" width={w} height={h} sizes="100vw" style={{ transformOrigin: origin }} />
        </div>
        <p className="zoom__hint">{zoom ? "Move to look around · click to zoom out" : "Click anywhere to zoom in"}</p>
        <button className="zoom__close" onClick={() => dialog.current?.close()} aria-label="Close">
          <span aria-hidden>×</span>
        </button>
      </dialog>
    </>
  );
}
