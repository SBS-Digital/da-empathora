import Image from "next/image";
import type { ReactNode } from "react";
import { Eyebrow } from "./Ornaments";

export function PageHero({
  label,
  title,
  intro,
  image,
  alt,
  tone = "green",
  children,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  image: string;
  alt: string;
  tone?: "green" | "burgundy";
  children?: ReactNode;
}) {
  const overlay =
    tone === "burgundy"
      ? "from-burgundy-900/95 via-burgundy-900/80 to-burgundy-900/35"
      : "from-green-950/95 via-green-950/80 to-green-950/30";
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className={`absolute inset-0 -z-10 bg-gradient-to-r ${overlay}`} />
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="max-w-2xl text-ivory">
          <Eyebrow tone="light">{label}</Eyebrow>
          <h1 className="display-xl mt-5">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
