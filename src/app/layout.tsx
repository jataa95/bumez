import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Manrope } from "next/font/google";
import { site, works } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Preloader, preloadScript } from "@/components/Preloader";

const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], display: "swap" });
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

const title = "Bumez (Eze Ebube) — Artist · Collection 01";
const description =
  "BUMEZ is the artist name of Eze Ebube, a Nigerian artist born in Nsukka, Enugu State. Collection 01 (2026): forty-five works on identity, faith, resilience and human connection.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Bumez" },
  description,
  keywords: ["Bumez", "Eze Ebube", "bumez_11", "Nigerian artist", "Nsukka artist", "Collection 01", "African contemporary art", "art collectors"],
  authors: [{ name: `${site.fullName} (${site.name})` }],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/works/psalm-23.webp", width: 1056, height: 1511, alt: "Psalm 23 by Bumez" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/works/psalm-23.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0c0b12" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  birthPlace: site.born,
  url: site.url,
  sameAs: [site.instagram],
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, description: w.text, image: new URL(w.src, site.url).toString(), url: new URL(w.href, site.url).toString() })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
        <Preloader />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
