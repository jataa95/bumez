import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { Selected } from "@/components/Selected";
import { UnveilTeaser } from "@/components/UnveilTeaser";
import { ArtistTeaser } from "@/components/ArtistTeaser";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Statement />
      <Selected />
      <UnveilTeaser />
      <ArtistTeaser />
      <CtaBand />
      <Reveal />
    </main>
  );
}
