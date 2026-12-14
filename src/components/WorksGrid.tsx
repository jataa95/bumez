"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { rooms, works, type Room } from "@/content/site";

type Filter = "All" | Room;
const filters: Filter[] = ["All", ...rooms.map((r) => r.room)];
const count = (f: Filter) => (f === "All" ? works.length : works.filter((w) => w.room === f).length);

/** Every work in the collection, filterable by room. The filter is kept in the address (?room=faith). */
export function WorksGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("room");
    const match = filters.find((f) => f.toLowerCase() === q?.toLowerCase());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the address on load
    if (match) setFilter(match);
  }, []);

  const pick = (f: Filter) => {
    setFilter(f);
    const url = new URL(location.href);
    if (f === "All") url.searchParams.delete("room");
    else url.searchParams.set("room", f.toLowerCase());
    history.replaceState(history.state, "", url);
  };

  const list = useMemo(() => (filter === "All" ? works : works.filter((w) => w.room === filter)), [filter]);
  const room = rooms.find((r) => r.room === filter);

  return (
    <section className="works" aria-label="All works">
      <div className="wrap">
        <div className="works__bar">
          <div className="filters" role="toolbar" aria-label="Filter by room">
            {filters.map((f) => (
              <button key={f} className={`chip${filter === f ? " is-active" : ""}`} aria-pressed={filter === f} onClick={() => pick(f)}>
                {f}
                <sup>{count(f)}</sup>
              </button>
            ))}
          </div>
          <p className="works__note muted small" aria-live="polite">
            {room ? room.text : "Grouped into three rooms: Faith, Connection and Presence."}
          </p>
        </div>

        <ul className="works__grid" key={filter}>
          {list.map((w, n) => (
            <li key={w.slug} className="card" style={{ animationDelay: `${Math.min(n, 12) * 45}ms` }}>
              <Link href={w.href} className="card__link">
                <span className="card__img">
                  <Image src={w.thumb} alt={w.alt} width={w.w} height={w.h} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 31vw, 23vw" />
                </span>
                <span className="card__cap">
                  <span className="card__n">No. {String(w.no).padStart(2, "0")}</span>
                  <span className="card__title">{w.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
