import Link from "next/link";
import { nav, site } from "@/content/site";
import { LogoMark } from "./Logo";
import { Leaves } from "./Ornaments";
import { PreviewForm } from "./PreviewForm";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-green-950 text-ivory">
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
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/75">
            A nonprofit organization where compassion meets purpose, empowerment inspires change and communities
            thrive.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow text-gold-300">Explore</p>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            <li>
              <Link href="/" className="text-ivory/85 hover:text-gold-300">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/85 hover:text-gold-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow text-gold-300">Stay connected</p>
          <p className="mt-5 text-[0.95rem] text-ivory/75">
            Hear about upcoming conferences, retreats, outreach and ways to get involved.
          </p>
          <PreviewForm
            variant="inline-dark"
            submitLabel="Subscribe"
            successMessage="Thank you for joining us."
            fields={[{ name: "email", label: "Email address", type: "email", required: true }]}
          />
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[0.8rem] text-ivory/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {site.name} All rights reserved.
          </p>
          <p>Built with SBS Digital LLC</p>
        </div>
      </div>
    </footer>
  );
}
