import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ZoomImage } from "@/components/ZoomImage";
import { Reveal } from "@/components/Reveal";
import { findWork, rooms, site, works } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const w = findWork((await params).slug);
  if (!w) return {};
  return {
    title: w.title,
    description: w.text,
    alternates: { canonical: w.href },
    openGraph: { title: `${w.title} — Bumez`, description: w.text, images: [{ url: w.src, width: w.w, height: w.h, alt: w.title }] },
    twitter: { card: "summary_large_image", images: [w.src] },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const w = findWork((await params).slug);
  if (!w) notFound();
  const i = works.indexOf(w);
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const room = rooms.find((r) => r.room === w.room)!;
  const more = works.filter((x) => x.room === w.room && x.slug !== w.slug).slice(0, 4);

  return (
    <main className="work">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/works">Works</Link>
          <span aria-hidden>/</span>
          <Link href={`/works?room=${w.room.toLowerCase()}`}>{room.title}</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{w.title}</span>
        </nav>

        <div className="work__grid">
          <div className="work__art">
            <ZoomImage src={w.src} alt={w.alt} w={w.w} h={w.h} />
          </div>

          <div className="work__info">
            <p className="eyebrow">
              No. {pad(w.no)} of {works.length}
            </p>
            <h1 className="display work__title">{w.title}</h1>
            <p className="work__text">{w.text}</p>
            <dl className="facts work__facts">
              <div>
                <dt>Artist</dt>
                <dd>
                  {site.fullName} / {site.name}
                </dd>
              </div>
              <div>
                <dt>Collection</dt>
                <dd>
                  {site.collection} · {site.year}
                </dd>
              </div>
              <div>
                <dt>Room</dt>
                <dd>{room.title}</dd>
              </div>
              <div>
                <dt>Enquiries</dt>
                <dd>Price &amp; availability on request</dd>
              </div>
            </dl>
            <div className="work__actions">
              <Link href={`/contact?work=${w.slug}`} className="btn btn--ink">
                Ask about this work <span aria-hidden>→</span>
              </Link>
              {w.reel && (
                <Link href={`/unveilings?work=${w.slug}`} className="link-arrow">
                  ▶ Watch it unveiled
                </Link>
              )}
            </div>
          </div>
        </div>

        <nav className="work__pager" aria-label="More works">
          {[
            { w: prev, label: "Previous" },
            { w: next, label: "Next" },
          ].map(({ w: x, label }) => (
            <Link key={label} href={x.href} className={`pager pager--${label.toLowerCase()}`}>
              <span className="pager__thumb">
                <Image src={x.mini} alt="" width={x.w} height={x.h} sizes="80px" />
              </span>
              <span>
                <span className="pager__label">
                  {label === "Previous" ? "← " : ""}
                  {label}
                  {label === "Next" ? " →" : ""}
                </span>
                <span className="pager__title">{x.title}</span>
              </span>
            </Link>
          ))}
        </nav>

        <section className="more" aria-labelledby="more-title">
          <div className="more__head">
            <h2 id="more-title" className="more__title">
              More from <em>{room.title}</em>
            </h2>
            <Link href={`/works?room=${w.room.toLowerCase()}`} className="link-arrow">
              The whole room <span aria-hidden>→</span>
            </Link>
          </div>
          <ul className="more__grid">
            {more.map((x) => (
              <li key={x.slug} className="card" data-reveal>
                <Link href={x.href} className="card__link">
                  <span className="card__img">
                    <Image src={x.thumb} alt={x.alt} width={x.w} height={x.h} sizes="(max-width: 700px) 46vw, 23vw" />
                  </span>
                  <span className="card__cap">
                    <span className="card__n">No. {pad(x.no)}</span>
                    <span className="card__title">{x.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Reveal />
    </main>
  );
}
