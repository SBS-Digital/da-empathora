import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/Button";
import { LogoMark } from "@/components/Logo";
import { Eyebrow, LeafDivider } from "@/components/Ornaments";
import { PageHero } from "@/components/PageHero";
import { about, home, values } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story, mission, vision and values of Da Empathora Inc.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="A movement of compassion, empowerment and positive change."
        intro="Da Empathora Inc. is a nonprofit organization founded on the belief that compassion, empowerment, unity and purposeful action can transform lives and strengthen communities."
        image="/images/sunset.webp"
        alt="A group of friends sitting together outdoors at golden hour"
      />

      {/* Story */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <Eyebrow tone="burgundy">Our Story</Eyebrow>
          <h2 className="display-md mt-5 text-green-900">The lives we touch. The hope we inspire. The legacy we leave.</h2>
        </div>
        <div className="space-y-5 text-[1.05rem] text-ink-soft md:col-span-7 md:col-start-6">
          {about.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-3 font-display text-2xl italic text-burgundy-800">{about.closing}</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-beige/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
          <div className="rounded-[1.5rem] bg-green-900 p-10 text-ivory md:p-12">
            <p className="eyebrow text-gold-300">Our Mission</p>
            <p className="mt-6 font-display text-[1.9rem] leading-snug">{about.mission}</p>
          </div>
          <div className="rounded-[1.5rem] bg-burgundy-800 p-10 text-ivory md:p-12">
            <p className="eyebrow text-gold-300">Our Vision</p>
            <p className="mt-6 font-display text-[1.9rem] italic leading-snug">{home.vision}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="text-center">
          <Eyebrow tone="burgundy" center>
            Our Values
          </Eyebrow>
          <h2 className="display-lg mt-5 text-green-900">What we stand for</h2>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-16">
          {values.map((v, i) => (
            <div key={v.name} className="flex gap-6 border-t border-gold-500/40 pt-8">
              <p className="font-display text-4xl text-gold-500">0{i + 1}</p>
              <div>
                <h3 className="text-3xl text-burgundy-800">{v.name}</h3>
                <p className="mt-3 text-ink-soft">{v.long}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="bg-ivory pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <LeafDivider className="mb-16" />
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="arch flex aspect-[4/5] w-full max-w-sm items-center justify-center bg-beige">
                <div className="text-center">
                  <LogoMark size={120} className="mx-auto opacity-90" />
                  <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                    Founder portrait to come
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-7">
              <Eyebrow tone="burgundy">Meet Our Founder</Eyebrow>
              <h2 className="display-lg mt-5 text-green-900">A message from our founder</h2>
              <div className="mt-6 rounded-2xl border border-dashed border-gold-500/60 bg-beige/40 p-8">
                <p className="font-display text-2xl italic text-burgundy-800">Founder biography to come.</p>
                <p className="mt-3 text-ink-soft">
                  This space will share our founder&rsquo;s story, the vision behind Da Empathora Inc. and a personal
                  welcome message.
                </p>
              </div>
              <div className="mt-8">
                <ButtonLink href="/get-involved">Join the Movement</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <Image src="/images/about.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-green-950/85" />
        <div className="mx-auto max-w-3xl px-5 py-20 text-center text-ivory sm:px-8">
          <h2 className="display-md">Everyone deserves to be seen, heard, valued and supported.</h2>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/initiatives" variant="light">
              Explore Our Initiatives
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
