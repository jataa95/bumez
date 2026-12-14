import type { MetadataRoute } from "next";
import { nav, site, works } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((n) => n.href), ...works.map((w) => w.href)].map((path) => ({ url: new URL(path, site.url).toString() }));
}
