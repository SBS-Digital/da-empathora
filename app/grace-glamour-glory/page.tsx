import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, Leaves } from "@/components/Ornaments";
import { PageHero } from "@/components/PageHero";
import { SiteForm } from "@/components/SiteForm";
import { featuredEvent, ggg, registrationLine } from "@/content/site";

export const metadata: Metadata = {
  title: "Grace, Glamour & Glory",
  description:
    "Grace, Glamour & Glory: a journey of rediscovery, renewal and elevation for women. June 12 to 14, 2027.",
};

export default function GGGPage() {
  return (
    <>
      <PageHero
        label="Signature Experience"
        title={
          <span className="italic">
            Grace, Glamour <span className="text-gold-300">&amp;</span> Glory
          </span>
        }
        intro={ggg.line}
        image="/images/ggg-hero.webp"
        alt="Deep burgundy flowers in close-up"
        tone="burgundy"
      >
        <p className="mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-full border border-gold-300/50 px-5 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-gold-300">
          <time dateTime={featuredEvent.start}>{featuredEvent.datesLabel}</time>
        </p>
      </PageHero>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <Eyebrow tone="burgundy">The Experience</Eyebrow>
          <h2 className="display-lg mt-5 text-burgundy-800">Made to nourish the soul and celebrate womanhood.</h2>
          <p className="mt-6 text-[1.05rem] text-ink-soft">{ggg.description}</p>
          <p className="mt-4 text-[1.05rem] text-ink-soft">
            It is a space to pause, to be poured into and to be reminded of the grace you carry, the beauty you hold and
            the glory still ahead.
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <div className="arch relative mx-auto aspect-[4/5] max-w-sm overflow-hidden">
            <Image
              src="/images/ggg-detail.webp"
              alt="Two smiling women in elegant gowns"
              fill
              sizes="(min-width: 768px) 36vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-burgundy-900 text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="text-center">
            <Leaves className="mx-auto h-10 w-20" />
            <h2 className="display-lg mt-6">Three movements of the journey</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ggg.themes.map((t, i) => (
              <div key={t.name} className="rounded-[1.5rem] border border-gold-300/25 bg-burgundy-800/60 p-9 text-center">
                <p className="font-display text-lg italic text-gold-300">{["I", "II", "III"][i]}</p>
                <h3 className="mt-3 text-4xl italic">{t.name}</h3>
                <p className="mt-4 text-ivory/80">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="burgundy" center>
            The Crowning
          </Eyebrow>
          <h2 className="display-lg mt-5 text-burgundy-800">{ggg.queens.title}</h2>
          <p className="mt-5 text-[1.05rem] text-ink-soft">{ggg.queens.intro}</p>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {ggg.queens.names.map((q) => (
            <li
              key={q}
              className="flex flex-col items-center rounded-[1.5rem] border border-gold-500/40 bg-ivory px-8 py-10 text-center"
            >
              <svg viewBox="0 0 48 32" className="h-9 w-14 text-gold-500" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 26L2 8l12 9 10-14 10 14 12-9-2 18z" />
                <path d="M6 30h36" />
              </svg>
              <h3 className="mt-5 font-display text-3xl italic text-burgundy-800">{q}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-beige/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
          <div>
            <Eyebrow tone="burgundy">{featuredEvent.datesLabel}</Eyebrow>
            <h2 className="display-md mt-5 text-green-900">Be the first to know.</h2>
            <p className="mt-5 text-ink-soft">
              {registrationLine(featuredEvent)} Location and event details will be announced soon. Share your name
              and email and we will reach out as soon as they are available.
            </p>
            {featuredEvent.registration.url && (
              <a
                href={featuredEvent.registration.url}
                target="_blank"
                rel="noopener"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-burgundy-800 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-900"
              >
                Reserve Your Spot <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <div className="rounded-[1.5rem] bg-ivory p-7 shadow-sm ring-1 ring-gold-500/25 sm:p-9">
            <SiteForm
              form="event_signup"
              consent
              variant="beige"
              submitLabel="Keep Me Updated"
              successMessage="You're on the list."
              fields={[
                { name: "name", label: "Name", required: true, full: true },
                { name: "email", label: "Email", type: "email", required: true, full: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
