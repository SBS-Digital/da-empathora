import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { GiveawayVideo } from "@/components/GiveawayVideo";
import { InitiativeMarquee } from "@/components/InitiativeMarquee";
import { Eyebrow, LeafDivider } from "@/components/Ornaments";
import { community, featuredEvent, ggg, home, initiatives, president, presidentCaption, registrationLine, values } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden grain">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-12 md:pb-28 md:pt-20">
          <div className="md:col-span-6 lg:col-span-6">
            <Eyebrow tone="burgundy">{home.hero.label}</Eyebrow>
            <h1 className="display-xl mt-6 text-green-900">
              Where Compassion <span className="italic text-burgundy-800">Meets</span> Purpose.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{home.hero.subtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <ButtonLink href="/about" variant="green">
                Discover Our Mission
              </ButtonLink>
              <ButtonLink href="/get-involved" variant="outline">
                Become Part of the Movement
              </ButtonLink>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-md md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div className="relative">
              <div
                className="absolute -right-4 -top-4 hidden h-full w-full rounded-[1.5rem] border border-gold-500/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[5/7] w-full overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-30px_rgba(14,80,49,0.45)]">
                <Image
                  src={president.image}
                  alt={president.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 448px, (min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-16 hidden rounded-2xl bg-burgundy-800 px-6 py-5 text-ivory shadow-xl lg:block">
                <p className="font-display text-2xl italic leading-tight">Giving Hope.</p>
                <p className="font-display text-2xl italic leading-tight text-gold-300">Changing Lives.</p>
              </div>
            </div>
            <figcaption className="eyebrow mt-6 text-center text-burgundy-800 lg:mt-16 lg:pl-36 lg:text-left">{presidentCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Community engagement */}
      <section id="community" className="scroll-mt-24 bg-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 sm:px-8 md:grid-cols-12 md:pb-28">
          <div className="md:col-span-6 md:col-start-2">
            <Eyebrow tone="burgundy">{community.label}</Eyebrow>
            <h2 className="display-lg mt-5 text-green-900">{community.title}</h2>
            {community.body.map((p) => (
              <p key={p} className="mt-5 text-ink-soft">
                {p}
              </p>
            ))}
            <Link
              href="/initiatives#outreach"
              className="mt-8 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-burgundy-800 transition-all hover:gap-3"
            >
              About our community outreach <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mx-auto w-full max-w-[280px] md:col-span-4 md:col-start-8 md:max-w-[320px]">
            <GiveawayVideo
              src="/video/thanksgiving-giveaway.mp4"
              poster="/video/thanksgiving-giveaway-poster.webp"
              label={community.videoLabel}
            />
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-beige/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
          <div className="relative md:col-span-5">
            <div className="absolute -right-4 -top-4 hidden h-full w-full rounded-[1.5rem] border border-gold-500/50 md:block" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/about.webp"
                alt="Two people holding hands across a table in comfort"
                fill
                sizes="(min-width: 768px) 38vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow tone="burgundy">{home.intro.label}</Eyebrow>
            <h2 className="display-lg mt-5 text-green-900">{home.intro.title}</h2>
            {home.intro.body.map((p) => (
              <p key={p} className="mt-5 text-ink-soft">
                {p}
              </p>
            ))}
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-burgundy-800 hover:gap-3 transition-all"
            >
              Read our story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="text-center">
          <Eyebrow tone="burgundy" center>
            What Guides Us
          </Eyebrow>
          <h2 className="display-lg mx-auto mt-5 max-w-2xl text-green-900">Four values at the heart of everything we do.</h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-gold-500/30 bg-gold-500/30 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.name} className="bg-ivory p-8 lg:p-9">
              <p className="font-display text-5xl text-gold-700">0{i + 1}</p>
              <h3 className="mt-5 text-3xl text-burgundy-800">{v.name}</h3>
              <p className="mt-3 text-[0.95rem] text-ink-soft">{v.short}</p>
            </div>
          ))}
        </div>
      </section>

      <InitiativeMarquee />

      {/* What we do */}
      <section className="bg-green-900 text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow tone="light">What We Do</Eyebrow>
              <h2 className="display-lg mt-5 max-w-xl">Six ways we serve.</h2>
            </div>
            <ButtonLink href="/initiatives" variant="outline-light">
              All Initiatives
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((item) => (
              <Link
                key={item.id}
                href={`/initiatives#${item.id}`}
                className="group overflow-hidden rounded-[1.25rem] bg-green-950/50 ring-1 ring-ivory/10 transition hover:ring-gold-300/60"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-ivory">{item.name}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-ivory/70">{item.summary}</p>
                  <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-300">
                    Learn more <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Signature experience */}
      <section className="relative isolate overflow-hidden bg-burgundy-800 text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
          <div>
            <Eyebrow tone="light">Signature Experience</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] italic leading-[1.02]">
              Grace, Glamour <span className="text-gold-300">&amp;</span> Glory
            </h2>
            <p className="mt-5 font-display text-2xl italic text-gold-300">{ggg.line}</p>
            <p className="mt-6 inline-flex rounded-full border border-gold-300/50 px-5 py-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ivory">
              <time dateTime={featuredEvent.start}>{featuredEvent.datesLabel}</time>
            </p>
            <p className="mt-3 text-[0.9rem] text-ivory/80">{registrationLine(featuredEvent)}</p>
            <p className="mt-5 max-w-md text-ivory/80">{ggg.description}</p>
            <div className="mt-9">
              <ButtonLink href="/grace-glamour-glory" variant="light">
                Explore Grace, Glamour &amp; Glory
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="arch relative aspect-[4/5] overflow-hidden ring-1 ring-gold-300/40 ring-offset-8 ring-offset-burgundy-800">
              <Image
                src="/images/ggg-detail.webp"
                alt="Two smiling women in elegant gowns"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 md:py-28">
        <LeafDivider />
        <p className="eyebrow mt-8 text-burgundy-800">Our Vision</p>
        <blockquote className="mt-6 font-display text-[clamp(1.8rem,3.6vw,2.9rem)] italic leading-snug text-green-900">
          &ldquo;{home.vision}&rdquo;
        </blockquote>
      </section>

      {/* Closing call */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/closing.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-green-950/85" />
        <div className="mx-auto max-w-3xl px-5 py-24 text-center text-ivory sm:px-8 md:py-32">
          <Eyebrow tone="light" center>
            Be Part of Something Meaningful
          </Eyebrow>
          <h2 className="display-lg mt-5">Together, we can make a difference.</h2>
          <p className="mx-auto mt-5 max-w-xl text-ivory/80">
            Grow with us, connect with us and become part of a community dedicated to uplifting others.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/get-involved" variant="light">
              Get Involved
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
