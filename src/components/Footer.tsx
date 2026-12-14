import Link from "next/link";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer" data-theme="dark">
      <div className="wrap">
        <p className="footer__sig" aria-hidden>
          Welcome to Heaven
        </p>
        <div className="footer__row">
          <p className="small">
            © {new Date().getFullYear()} {site.fullName} / {site.name}. All artworks and images © the artist.
          </p>
          <nav className="footer__nav" aria-label="Footer">
            {nav.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={site.music.href} target="_blank" rel="noopener noreferrer">
              Music
            </a>
          </nav>
          <p className="small">
            Site by{" "}
            <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="u">
              {site.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
