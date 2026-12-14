import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { WorksGrid } from "@/components/WorksGrid";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { practice, site, works } from "@/content/site";

export const metadata: Metadata = {
  title: "Works",
  description: `All ${works.length} works in ${site.collection} (${site.year}) by Eze Ebube / BUMEZ.`,
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <main>
      <PageHead eyebrow={`${site.collection} · ${site.year}`} title={`${works.length} works,`} em="one language" lede={practice.text} />
      <WorksGrid />
      <CtaBand />
      <Reveal />
    </main>
  );
}
