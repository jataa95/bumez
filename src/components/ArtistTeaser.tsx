import Image from "next/image";
import Link from "next/link";
import { about, site, workBy } from "@/content/site";

const art = workBy("keep-hope-alive");

export function ArtistTeaser() {
  return (
    <section className="section teaser teaser--artist">
      <div className="wrap teaser__grid teaser__grid--flip">
        <figure className="teaser__art" data-reveal>
          <Image src={art.thumb} alt={art.alt} width={art.w} height={art.h} sizes="(max-width: 900px) 80vw, 34vw" />
        </figure>
        <div className="teaser__copy" data-reveal>
          <p className="eyebrow">The artist</p>
          <h2 className="display">
            {site.fullName}, <em>known as Bumez</em>
          </h2>
          <p className="teaser__lead">{about.heading}</p>
          <p className="muted">
            A Nigerian artist born in Nsukka, Enugu State, whose work turns real-life moments into symbol: doves, roses, gold circles and red
            briefcases.
          </p>
          <Link href="/about" className="btn btn--ink">
            Read the story <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
