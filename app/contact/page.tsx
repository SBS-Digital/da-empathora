import type { Metadata } from "next";
import { Eyebrow, Leaves } from "@/components/Ornaments";
import { SiteForm } from "@/components/SiteForm";
import { contactReasons, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Da Empathora Inc.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden grain">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <Eyebrow tone="burgundy">Contact Us</Eyebrow>
          <h1 className="display-xl mt-5 text-green-900">
            We&rsquo;d love to <span className="italic text-burgundy-800">hear</span> from you.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Whether you have a question, want to attend an event, volunteer or explore a partnership, send us a note and
            we will get back to you.
          </p>
          <div className="mt-12 rounded-[1.5rem] bg-green-900 p-8 text-ivory">
            <Leaves className="h-8 w-16" />
            <p className="mt-5 font-display text-2xl italic">Giving Hope. Changing Lives.</p>
            <p className="mt-5 text-[0.92rem] text-ivory/75">Email us directly</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 inline-block break-all font-display text-xl text-gold-300 underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <p className="mt-5 text-[0.92rem] text-ivory/70">
              Follow along for upcoming conferences, retreats, community outreach programs and opportunities to get
              involved.
            </p>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <div className="rounded-[1.5rem] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(14,80,49,0.4)] ring-1 ring-gold-500/25 sm:p-10">
            <h2 className="display-md text-burgundy-800">Send a message</h2>
            <div className="mt-8">
              <SiteForm
                form="contact"
                submitLabel="Send Message"
                successMessage="Thank you for reaching out."
                fields={[
                  { name: "name", label: "Name", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "reason", label: "Reason", type: "select", options: contactReasons, full: true },
                  { name: "message", label: "Message", type: "textarea", required: true, placeholder: "How can we help?" },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
