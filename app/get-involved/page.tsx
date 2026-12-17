import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Eyebrow, Leaves } from "@/components/Ornaments";
import { PageHero } from "@/components/PageHero";
import { SiteForm } from "@/components/SiteForm";
import { give, site, ways } from "@/content/site";
import type { FormId } from "@/lib/forms";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Attend an event, volunteer, partner with us or give to support the work of Da Empathora Inc.",
};

const icons: Record<string, React.ReactNode> = {
  attend: <path d="M4 7h16v13H4zM4 11h16M8 3v6M16 3v6" />,
  volunteer: <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" />,
  partner: <path d="M3 12l4-4 4 3 3-3 7 6M7 8v8M17 9v7M3 16h18" />,
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        label="Get Involved"
        title="Be part of something meaningful."
        intro="Grow with us, connect with us and become part of a community dedicated to uplifting others and making a difference."
        image="/images/involved.webp"
        alt="A group of people stacking their hands together"
      />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="text-center">
          <Eyebrow tone="burgundy" center>
            Ways to Join Us
          </Eyebrow>
          <h2 className="display-lg mx-auto mt-5 max-w-2xl text-green-900">There is a place for you here.</h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {ways.map((w) => (
            <div key={w.id} id={w.id} className="flex flex-col rounded-[1.5rem] bg-beige/60 p-8 ring-1 ring-gold-500/25 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-900">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="var(--color-gold-300)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {icons[w.id]}
                </svg>
              </span>
              <h3 className="mt-6 text-3xl text-burgundy-800">{w.name}</h3>
              <p className="mt-3 flex-1 text-ink-soft">{w.text}</p>
              <div className="mt-7">
                <SiteForm
                  form={w.id as FormId}
                  variant="beige"
                  consent={w.id === "attend"}
                  submitLabel="Count Me In"
                  successMessage="Thank you. We'll be in touch."
                  fields={[
                    { name: "name", label: "Name", required: true, full: true },
                    { name: "email", label: "Email", type: "email", required: true, full: true },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Give */}
      <section id="give" className="relative scroll-mt-24 overflow-hidden bg-burgundy-800 text-ivory">
        <span id="support" className="absolute -top-24" aria-hidden="true" />
        <Leaves className="pointer-events-none absolute -left-10 -top-6 h-56 w-[28rem] opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
          <div>
            <Eyebrow tone="light">{give.label}</Eyebrow>
            <h2 className="display-lg mt-5">{give.title}</h2>
            {give.body.map((p) => (
              <p key={p} className="mt-5 max-w-md text-ivory/85">
                {p}
              </p>
            ))}
          </div>
          <div className="rounded-[1.5rem] bg-ivory p-7 text-ink shadow-xl ring-1 ring-gold-300/40 sm:p-9">
            {site.giveUrl ? (
              <div>
                <p className="font-display text-3xl text-burgundy-800">Give online</p>
                <div className="mt-6">
                  <a
                    href={site.giveUrl}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy-800 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-900"
                  >
                    Give Online <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="mt-4 text-[0.85rem] text-ink-soft">{give.helper}</p>
              </div>
            ) : (
              <div>
                <p className="mb-6 text-ink-soft">{give.interest}</p>
                <SiteForm
                  form="give_interest"
                  variant="light"
                  submitLabel="I'm Interested"
                  successMessage="Thank you. We'll be in touch."
                  fields={[
                    { name: "name", label: "Name", required: true, full: true },
                    { name: "email", label: "Email", type: "email", required: true, full: true },
                  ]}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
        <h2 className="display-md text-green-900">Have a question first?</h2>
        <p className="mt-4 text-ink-soft">We&rsquo;re happy to talk about volunteering, partnering or giving.</p>
        <div className="mt-8">
          <ButtonLink href="/contact" variant="outline">
            Contact Us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
