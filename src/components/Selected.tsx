import Image from "next/image";
import Link from "next/link";
import { selected, workBy, works } from "@/content/site";

const picks = selected.map(workBy);

/** Six works from the collection, hung in an uneven editorial grid. */
export function Selected() {
  return (
    <section className="section selected">
      <div className="wrap">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Selected works</p>
            <h2 className="display">
              From <em>Collection 01</em>
            </h2>
          </div>
          <p className="muted">Six of the {works.length}. Each one opens on its own page, with the story behind it.</p>
        </div>

        <ul className="selected__grid">
          {picks.map((w, i) => (
            <li key={w.slug} className={`sel sel--${i + 1}`} data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <Link href={w.href} className="sel__link">
                <span className="sel__img">
                  <Image src={w.thumb} alt={w.alt} width={w.w} height={w.h} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 32vw" />
                </span>
                <span className="sel__cap">
                  <span className="sel__n">No. {String(w.no).padStart(2, "0")}</span>
                  <span className="sel__title">{w.title}</span>
                  <span className="sel__arrow" aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="selected__cta" data-reveal>
          <Link href="/works" className="btn btn--ink">
            See all {works.length} works <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
