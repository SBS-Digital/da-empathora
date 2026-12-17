import Link from "next/link";
import { builtBy, nav, site } from "@/content/site";
import { LogoMark } from "./Logo";
import { Leaves } from "./Ornaments";
import { SiteForm } from "./SiteForm";

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-magenta-800 text-ivory">
      <Leaves className="pointer-events-none absolute -right-10 -top-6 h-64 w-[32rem] opacity-[0.06]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ivory p-2.5">
              <LogoMark size={44} />
            </span>
            <div>
              <p className="font-display text-2xl tracking-[0.08em]">DA EMPATHORA</p>
              <p className="font-display text-lg italic text-gold-300">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/85">{site.footerBlurb}</p>
          <p className="mt-5 text-[0.95rem]">
            <a href={`mailto:${site.email}`} className="text-ivory underline-offset-4 hover:text-gold-300 hover:underline">
              {site.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow text-gold-300">Explore</p>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li>
              <Link href="/" className="text-ivory/90 hover:text-gold-300">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/90 hover:text-gold-300">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/get-involved#give" className="text-ivory/90 hover:text-gold-300">
                Give
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow text-gold-300">Stay connected</p>
          <p className="mt-5 text-[0.95rem] text-ivory/85">
            Hear about upcoming conferences, retreats, outreach and ways to get involved.
          </p>
          <SiteForm
            form="subscribe"
            variant="inline-dark"
            submitLabel="Subscribe"
            successMessage="Thank you for joining us."
            consent
            fields={[{ name: "email", label: "Email address", type: "email", required: true }]}
          />
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-[0.8rem] text-ivory/80 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300 hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Built with{" "}
            <a
              href={builtBy.url}
              target="_blank"
              rel="noopener"
              className="font-medium text-ivory underline-offset-4 hover:text-gold-300 hover:underline focus-visible:underline"
            >
              {builtBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
