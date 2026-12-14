import Image from "next/image";
import { collectSteps, site, workBy } from "@/content/site";
import { OpenWorkButton } from "./OpenWorkButton";

const tilt = [-2.2, 1.6, -1.2, 2.4];
const picks = ["her-prime", "the-boys", "divine", "onye-owa"].map(workBy);

export function Collect() {
  return (
    <section id="collect" className="section collect">
      <div className="wrap">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Collect</p>
            <h2 className="display">
              Bring a work <em>into your life</em>
            </h2>
          </div>
          <p className="muted">
            Every work in {site.collection} can be enquired about directly. Message the artist with the title you love for pricing and availability.
          </p>
        </div>

        <ul className="pins">
          {picks.map((w, i) => (
            <li key={w.slug} className="pin" data-reveal style={{ ["--tilt" as string]: `${tilt[i]}deg`, transitionDelay: `${i * 80}ms` }}>
              <span className="pin__tape" aria-hidden />
              <OpenWorkButton slug={w.slug} className="pin__img" label={`View ${w.title}`}>
                <Image src={w.thumb} alt="" fill sizes="(max-width: 700px) 80vw, (max-width: 1100px) 44vw, 22vw" />
              </OpenWorkButton>
              <h3>{w.title}</h3>
              <p className="small">
                No. {String(w.no).padStart(2, "0")} · {site.collection}
              </p>
            </li>
          ))}
        </ul>

        <ol className="steps" data-reveal>
          {collectSteps.map((s) => (
            <li key={s.n} className="step">
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted small">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="collect__cta" data-reveal>
          <p className="hand">DM for pricing &amp; availability</p>
          <a href="#contact" className="btn btn--ink">
            Send a message <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
