import type { Metadata } from "next";
import { About } from "@/components/About";
import { UpClose } from "@/components/UpClose";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.bio[0],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <About />
      <UpClose />
      <Faq />
      <CtaBand />
      <Reveal />
    </main>
  );
}
