"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ENQUIRE_EVENT } from "./enquire";

const kinds = ["Collect a painting", "Ask about price", "Something new, made for me", "Press or exhibition", "Something else"];

export function Contact() {
  const [about, setAbout] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  const [sent, setSent] = useState<null | "copied" | "opened">(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const subject = (e as CustomEvent<string>).detail;
      setAbout(subject);
      setKind(kinds[0]);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener(ENQUIRE_EVENT, on);
    return () => window.removeEventListener(ENQUIRE_EVENT, on);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hello Bumez, my name is ${f.get("name")}.`,
      `I'm interested in: ${kind}${about ? ` (${about})` : ""}.`,
      f.get("where") ? `I'm based in: ${f.get("where")}.` : "",
      String(f.get("message") || ""),
    ].filter(Boolean);
    const text = lines.join("\n");

    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${kind}`)}&body=${encodeURIComponent(text)}`;
      setSent("opened");
      return;
    }
    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("opened");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setSent("copied");
    } catch {
      setSent("opened");
    }
    window.open(site.dm, "_blank", "noopener");
  }

  const via = site.email ? "email" : site.whatsapp ? "WhatsApp" : "Instagram";

  return (
    <section id="contact" className="section contact" data-theme="dark">
      <div className="wrap contact__grid">
        <div className="contact__intro" data-reveal>
          <p className="eyebrow eyebrow--light">Message</p>
          <h2 className="display">
            Bring a 1 of 1 <em>home</em>
          </h2>
          <p>
            DM for pricing and availability. Fill in the form and your message opens in {via}, ready to send straight to the artist.
          </p>
          <ul className="contact__links">
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <span>{site.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a href={site.music.href} target="_blank" rel="noopener noreferrer">
                Music <span>{site.music.title} {site.music.kind}</span>
              </a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={submit} data-reveal>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input ref={nameRef} id="name" name="name" required autoComplete="name" placeholder="Full name" />
          </div>
          <fieldset className="field">
            <legend>I&apos;m interested in</legend>
            <div className="kinds">
              {kinds.map((k) => (
                <label key={k} className={`kind${kind === k ? " is-active" : ""}`}>
                  <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                  {k}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="about">Work or subject</label>
            <input id="about" name="about" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="e.g. Psalm 23" />
          </div>
          <div className="field">
            <label htmlFor="where">Where are you based? (optional)</label>
            <input id="where" name="where" autoComplete="address-level2" placeholder="e.g. Lagos, London" />
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} placeholder="Anything else you would like Bumez to know" />
          </div>
          <button className="btn btn--light" type="submit">
            Send via {via} <span aria-hidden>→</span>
          </button>
          <p className="form__note" role="status" aria-live="polite">
            {sent === "copied" && "Your message is copied. Paste it into the Instagram chat that just opened."}
            {sent === "opened" && `Finish sending your message in ${via}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
