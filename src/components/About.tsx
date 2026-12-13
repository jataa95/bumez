import Image from "next/image";
import { site, works } from "@/content/site";

export function About() {
  return (
    <section id="artist" className="section about">
      <div className="wrap about__grid">
        <div className="about__art" data-reveal>
          <figure className="about__photo">
            <Image src="/reels/the-best-part-of-life.jpg" alt="The Best Part of Life under its white cloth, moments before the unveiling, in the studio." width={540} height={960} sizes="(max-width: 900px) 70vw, 30vw" />
          </figure>
          <figure className="about__polaroid">
            <Image src="/media/artist.webp" alt="Bumez in a white cap and a red striped shirt, beside a covered canvas." width={330} height={420} sizes="160px" />
            <figcaption className="hand">the artist, before a reveal</figcaption>
          </figure>
          <p className="about__hand hand" aria-hidden>
            under the cloth
            <svg viewBox="0 0 80 40">
              <path d="M4 6 C 20 30, 45 34, 72 20 M72 20 l -12 -2 M72 20 l -5 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </p>
        </div>

        <div className="about__copy" data-reveal>
          <p className="eyebrow">The artist</p>
          <h2 className="display">
            I create <em>beautiful things</em>
          </h2>
          <p className="about__lead">
            Bumez is a painter and musician whose canvases carry the things words cannot: a prayer, a farewell, a feeling that comes from deep inside
            the soul.
          </p>
          <p>
            The figures are built in thick, sculpted paint, robes and gowns raised off the canvas like cloth, against grounds of cobalt, amber and
            night. A white dove and a red rose turn up again and again. Every painting is a 1 of 1, and every one is revealed the same way: under a
            cloth, pulled away on camera.
          </p>
          <p>
            Away from the easel, Bumez makes music. The {site.music.kind} <em>{site.music.title}</em> carries the same words as the caption behind <em>Hope</em>.
          </p>
          <dl className="facts">
            <div>
              <dt>Works here</dt>
              <dd>{works.length} originals, each 1 of 1</dd>
            </div>
            <div>
              <dt>Signs</dt>
              <dd>A dove and a rose</dd>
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
    </section>
  );
}
