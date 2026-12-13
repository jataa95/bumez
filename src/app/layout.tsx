import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Manrope } from "next/font/google";
import { site, works } from "@/content/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], display: "swap" });
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

const title = "Bumez — Artist · 1 of 1 paintings";
const description =
  "Bumez (@bumez_11) paints prayer, grief, love and solitude in thick, sculpted impasto. Every canvas is a 1 of 1 original, available to collectors. Welcome to Heaven.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Bumez" },
  description,
  keywords: ["Bumez", "bumez_11", "Nigerian artist", "impasto painting", "1 of 1 painting", "art collectors", "African contemporary art", "buy original painting"],
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/works/psalm-23.webp", width: 533, height: 706, alt: "Psalm 23 by Bumez" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/works/psalm-23.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0c0b12" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.instagram],
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, artMedium: w.medium, image: new URL(w.src, site.url).toString() })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
