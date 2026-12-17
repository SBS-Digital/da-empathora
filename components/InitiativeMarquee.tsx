import { initiatives } from "@/content/site";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-row flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {initiatives.map((i) => (
        <li key={i.id} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-[1.45rem] italic sm:px-8 sm:text-[1.7rem]">{i.name}</span>
          <svg viewBox="0 0 20 20" className="h-3 w-3 text-gold-300" fill="currentColor" aria-hidden="true">
            <path d="M10 0c1.5 5 3.5 7.5 10 10-6.5 2.5-8.5 5-10 10C8.5 15 6.5 12.5 0 10 6.5 7.5 8.5 5 10 0z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

// A slow strip of initiative names. Pauses on hover and focus; stands still with reduced motion.
export function InitiativeMarquee() {
  return (
    <section aria-label="Our initiatives" className="marquee group overflow-hidden bg-burgundy-800 py-5 text-ivory" tabIndex={0}>
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
