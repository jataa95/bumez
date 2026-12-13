"use client";

import { openWork } from "./enquire";

export function OpenWorkButton({ slug, className, label, children }: { slug: string; className?: string; label: string; children: React.ReactNode }) {
  return (
    <button className={className} onClick={() => openWork(slug)} aria-label={label}>
      {children}
    </button>
  );
}
