import Image from "next/image";
import { collectSteps, works } from "@/content/site";
import { OpenWorkButton } from "./OpenWorkButton";

const tilt = [-2.2, 1.6, -1.2, 2.4];
const available = works.filter((w) => w.status === "Available").slice(0, 4);

export function Collect() {
  return (
    <section id="collect" className="section collect">
      <div className="wrap">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Collect</p>
            <h2 className="display">
              One canvas, <em>one collector</em>
            </h2>
          </div>
          <p className="muted">
            There are no prints and no editions. When a painting goes home with someone, it is the only one there is. These are available right now.
          </p>
        </div>

        <ul className="pins">
          {available.map((w, i) => (
            <li key={w.slug} className="pin" data-reveal style={{ ["--tilt" as string]: `${tilt[i]}deg`, transitionDelay: `${i * 80}ms` }}>
              <span className="pin__tape" aria-hidden />
              <OpenWorkButton slug={w.slug} className="pin__img" label={`View ${w.title}`}>
                <Image src={w.src} alt="" fill sizes="(max-width: 700px) 80vw, (max-width: 1100px) 44vw, 22vw" />
              </OpenWorkButton>
              <h3>{w.title}</h3>
              <p className="small">
                <span className="pulse" aria-hidden /> Available · 1 of 1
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
