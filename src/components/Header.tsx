"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  // close the menu whenever the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = 36;
      const hit = Array.from(document.querySelectorAll<HTMLElement>("[data-theme=dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setDark(hit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}${dark && !open ? " on-dark" : ""}`}>
      <div className="wrap header__inner">
        <Link href="/" className="brand" aria-label="Bumez, home">
          <span className="brand__name">Bumez</span>
          <span className="brand__dot" aria-hidden />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.slice(0, -1).map((l) => (
            <Link key={l.href} href={l.href} className={active(l.href) ? "is-active" : ""} aria-current={active(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn--ink btn--sm header__cta">
          Enquire <span aria-hidden>→</span>
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="burger__line" />
          <span className="burger__line" />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...nav].map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="mobile-menu__n">0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
