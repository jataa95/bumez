import Link from "next/link";

export function CtaBand({ title = "Found a work that speaks to you?", text = "DM for pricing and availability, or send a message from the site." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band" data-theme="dark">
      <div className="wrap cta-band__inner" data-reveal>
        <p className="cta-band__title">{title}</p>
        <div className="cta-band__side">
          <p>{text}</p>
          <Link href="/contact" className="btn btn--light">
            Send a message <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
