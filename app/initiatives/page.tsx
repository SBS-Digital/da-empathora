import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Eyebrow } from "@/components/Ornaments";
import { InitiativeMarquee } from "@/components/InitiativeMarquee";
import { PageHero } from "@/components/PageHero";
import { initiatives } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Initiatives",
  description:
    "Empowerment conferences, transformational retreats, community outreach, support and advocacy, networking and mentorship, and special events.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        label="Our Initiatives"
        title="Meaningful experiences. Lasting difference."
        intro="Through a diverse range of initiatives, we create opportunities to inspire growth, provide support and strengthen individuals, families and communities."
        image="/images/retreat.webp"
        alt="A group of women in a green field making heart shapes with their hands"
      />
      <InitiativeMarquee />

      <nav aria-label="Initiatives" className="sticky top-20 z-20 border-b border-gold-500/25 bg-ivory/95 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-5 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em] sm:px-8">
          {initiatives.map((i) => (
            <li key={i.id} className="shrink-0">
              <Link href={`#${i.id}`} className="text-ink-soft hover:text-burgundy-800">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {initiatives.map((item, idx) => {
          const flip = idx % 2 === 1;
          return (
            <section
              key={item.id}
              id={item.id}
              className="grid scroll-mt-36 items-center gap-10 border-b border-gold-500/25 py-16 last:border-0 md:grid-cols-12 md:gap-14 md:py-24"
            >
              <div className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem]">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 46vw, 90vw" className="object-cover" />
                </div>
              </div>
              <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                <Eyebrow tone="burgundy">{String(idx + 1).padStart(2, "0")}</Eyebrow>
                <h2 className="display-md mt-4 text-green-900">{item.name}</h2>
                <p className="mt-4 text-[1.05rem] text-ink-soft">{item.summary}</p>
                <p className="mt-8 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-burgundy-800">
                  What to expect
                </p>
                <ul className="mt-4 space-y-3">
                  {item.expect.map((e) => (
                    <li key={e} className="flex gap-3 text-ink">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
                      {e}
                    </li>
                  ))}
                </ul>
                {item.id === "outreach" && (
                  <p className="mt-8 text-[0.95rem] text-ink-soft">
                    Most recently: our Thanksgiving giveaway.{" "}
                    <Link href="/#community" className="font-semibold text-burgundy-800 underline-offset-4 hover:underline">
                      Watch the video
                    </Link>
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-green-900 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="display-md">Want to be part of this work?</h2>
            <p className="mt-3 text-ivory/75">Attend, volunteer, partner or support. There is a place for you.</p>
          </div>
          <ButtonLink href="/get-involved" variant="light">
            Get Involved
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
