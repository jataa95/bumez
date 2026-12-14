import type { Metadata } from "next";
import { Unveiling } from "@/components/Unveiling";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Unveilings",
  description: "Watch works from Collection 01 by Eze Ebube / BUMEZ revealed from under the cloth.",
  alternates: { canonical: "/unveilings" },
};

export default function UnveilingsPage() {
  return (
    <main>
      <Unveiling />
      <CtaBand title="Want to see one in person?" text="Ask about any work in the collection, and how to view it." />
      <Reveal />
    </main>
  );
}
