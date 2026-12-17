import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/Ornaments";
import { PageHero } from "@/components/PageHero";
import { SiteForm } from "@/components/SiteForm";
import { community, events, registrationLine } from "@/content/site";

export const metadata: Metadata = {
  title: "Upcoming Events",
  description: "Upcoming events from Da Empathora Inc., including Grace, Glamour & Glory, June 12 to 14, 2027.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        label="Upcoming Events"
        title="Come gather with us."
        intro="Conferences, retreats and celebrations where people connect, grow and lift each other up."
        image="/images/event.webp"
        alt="An elegant table set with white flowers and candles"
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        {events.length === 0 ? (
          <div className="mx-auto max-w-xl text-center">
            <h2 className="display-md text-green-900">New events are on the way.</h2>
            <p className="mt-4 text-ink-soft">Join our email list and we will let you know as soon as they are announced.</p>
            <div className="mt-8 text-left">
              <SiteForm
                form="subscribe"
                consent
                fields={[{ name: "email", label: "Email", type: "email", required: true, full: true }]}
                submitLabel="Keep Me Posted"
                successMessage="You're on the list."
              />
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {events.map((e) => (
              <article
                key={e.id}
                id={e.id}
                className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-40px_rgba(78,10,27,0.45)] ring-1 ring-gold-500/30 md:grid-cols-12"
              >
                <div className="bg-burgundy-800 p-8 text-ivory sm:p-10 md:col-span-5">
                  <Eyebrow tone="light">Signature Experience</Eyebrow>
                  <h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.2rem)] italic leading-[1.05]">{e.name}</h2>
                  <dl className="mt-8 space-y-4 text-[0.95rem]">
                    <div>
                      <dt className="eyebrow text-gold-300">Dates</dt>
                      <dd className="mt-1 font-display text-2xl">
                        <time dateTime={e.start}>{e.datesLabel}</time>
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-gold-300">Details</dt>
                      <dd className="mt-1 text-ivory/85">{e.location || "Event details to be announced"}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-gold-300">Registration</dt>
                      <dd className="mt-1 text-ivory/85">{registrationLine(e)}</dd>
                    </div>
                  </dl>
                  {e.registration.url && (
                    <a
                      href={e.registration.url}
                      target="_blank"
                      rel="noopener"
                      className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-burgundy-900 transition-colors hover:bg-gold-300"
                    >
                      Reserve Your Spot <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <div className="p-8 sm:p-10 md:col-span-7">
                  <p className="text-[1.05rem] text-ink-soft">{e.summary}</p>
                  <Link
                    href={e.href}
                    className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-burgundy-800 transition-all hover:gap-3"
                  >
                    About {e.name} <span aria-hidden="true">→</span>
                  </Link>
                  <div className="mt-8 border-t border-gold-500/25 pt-8">
                    <p className="font-display text-2xl text-green-900">Be the first to know</p>
                    <p className="mb-6 mt-2 text-[0.95rem] text-ink-soft">
                      Leave your name and email and we will tell you when registration opens.
                    </p>
                    <SiteForm
                      form="event_signup"
                      variant="beige"
                      consent
                      submitLabel="Notify Me"
                      successMessage="You're on the list."
                      fields={[
                        { name: "name", label: "Name", required: true },
                        { name: "email", label: "Email", type: "email", required: true },
                      ]}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-beige/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Eyebrow tone="burgundy">Recently</Eyebrow>
            <h2 className="display-md mt-5 text-green-900">{community.title}</h2>
            <p className="mt-5 text-ink-soft">{community.body[0]}</p>
            <Link
              href="/#community"
              className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-burgundy-800 transition-all hover:gap-3"
            >
              Watch the video <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Link href="/#community" className="group mx-auto block w-full max-w-[220px] md:col-span-4 md:col-start-9" aria-label="Watch the Thanksgiving giveaway video on the home page">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] ring-1 ring-gold-500/40 ring-offset-4 ring-offset-beige">
              <Image
                src="/video/thanksgiving-giveaway-poster.webp"
                alt=""
                fill
                sizes="220px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory/90 text-burgundy-800 shadow-lg">
                  <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              </span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
