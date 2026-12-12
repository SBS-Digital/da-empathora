import type { Metadata } from "next";
import { Eyebrow } from "@/components/Ornaments";
import { PageHero } from "@/components/PageHero";
import { PreviewForm } from "@/components/PreviewForm";
import { ways } from "@/content/site";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Attend an event, volunteer, partner with us or support the work of Da Empathora Inc.",
};

const icons: Record<string, React.ReactNode> = {
  attend: <path d="M4 7h16v13H4zM4 11h16M8 3v6M16 3v6" />,
  volunteer: <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" />,
  partner: <path d="M3 12l4-4 4 3 3-3 7 6M7 8v8M17 9v7M3 16h18" />,
  support: <path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z" />,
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
        <div className="mt-14 grid gap-6 md:grid-cols-2">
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
              <p className="mt-3 text-ink-soft">{w.text}</p>
              <div className="mt-7">
                <PreviewForm
                  variant="beige"
                  submitLabel={w.id === "support" ? "I'm Interested" : "Count Me In"}
                  successMessage="Thank you. We'll be in touch."
                  fields={[
                    { name: "name", label: "Name", required: true },
                    { name: "email", label: "Email", type: "email", required: true },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
