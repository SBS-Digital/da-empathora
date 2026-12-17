import type { ReactNode } from "react";
import { Eyebrow } from "./Ornaments";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-24">
      <Eyebrow tone="burgundy">Da Empathora Inc.</Eyebrow>
      <h1 className="display-lg mt-5 text-green-900">{title}</h1>
      <p className="mt-4 text-[0.9rem] text-ink-soft">Last updated {updated}</p>
      <div className="legal mt-10 text-ink">{children}</div>
    </article>
  );
}
