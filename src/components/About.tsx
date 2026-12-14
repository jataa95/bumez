import Image from "next/image";
import { about, site, workBy, works } from "@/content/site";

const art = workBy("keep-hope-alive");

export function About() {
  return (
    <section id="artist" className="section about about--page">
      <div className="wrap about__grid">
        <div className="about__art" data-reveal>
          <figure className="about__photo">
            <Image src={art.src} alt={art.alt} width={art.w} height={art.h} sizes="(max-width: 900px) 80vw, 34vw" />
          </figure>
          <p className="about__hand hand" aria-hidden>
            {art.title}, {site.year}
            <svg viewBox="0 0 80 40">
              <path d="M4 6 C 20 30, 45 34, 72 20 M72 20 l -12 -2 M72 20 l -5 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </p>
        </div>

        <div className="about__copy" data-reveal>
          <p className="eyebrow">The artist</p>
          <h1 className="display">
            Eze Ebube, <em>known as Bumez</em>
          </h1>
          <p className="about__lead">{about.heading}</p>
          {about.bio.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <dl className="facts">
            <div>
              <dt>Born</dt>
              <dd>{site.born}</dd>
            </div>
            <div>
              <dt>Artist name</dt>
              <dd>BUMEZ</dd>
            </div>
            <div>
              <dt>Collection</dt>
              <dd>
                {site.collection} · {site.year} · {works.length} works
              </dd>
            </div>
            <div>
              <dt>Themes</dt>
              <dd>{about.themes.join(", ")}</dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="u">
                  {site.instagramHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>Listen</dt>
              <dd>
                <a href={site.music.href} target="_blank" rel="noopener noreferrer" className="u">
                  {site.music.title} {site.music.kind}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="wrap">
        <figure className="artist-statement" data-reveal>
          <p className="eyebrow">Artist statement</p>
          <p className="artist-statement__head">{about.statementHeading}</p>
          <blockquote>
            {about.statement.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </blockquote>
          <figcaption className="hand">— Eze Ebube</figcaption>
        </figure>
      </div>
    </section>
  );
}
