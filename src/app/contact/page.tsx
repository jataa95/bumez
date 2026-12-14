import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Collect } from "@/components/Collect";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask Eze Ebube / BUMEZ about a work from Collection 01: pricing, availability and viewing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
      <Collect />
      <Reveal />
    </main>
  );
}
