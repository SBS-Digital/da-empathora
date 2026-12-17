import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using the Da Empathora Inc. website.",
};

export default function TermsPage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <LegalPage title="Terms of Service" updated="December 17, 2026">
      <p>
        These terms apply to your use of www.daempathora.org, the website of Da Empathora Inc., a nonprofit
        organization. By using the website, you agree to them.
      </p>

      <h2>Using the website</h2>
      <p>Please use the website lawfully and respectfully. Do not:</p>
      <ul>
        <li>send false information, spam or automated submissions through our forms;</li>
        <li>try to disrupt the website or gain access to parts of it that are not public;</li>
        <li>use the website to harass or harm anyone.</li>
      </ul>

      <h2>Our content</h2>
      <p>
        The text, logo, photographs and video on this website belong to Da Empathora Inc. or are used with permission.
        Some photographs are licensed stock images. Please do not copy or reuse them without our written permission.
        You are welcome to share links to any page.
      </p>

      <h2>Giving</h2>
      <p>
        Online gifts are processed on Clover&rsquo;s secure payment page, under Clover&rsquo;s terms. If you have a
        question about a gift you made, email {mail}.
      </p>

      <h2>Events and tickets</h2>
      <p>
        Event registration and tickets are sold through Eventbrite. The price, refund policy and any other terms for a
        ticket are shown on the Eventbrite page at the time of purchase. Event details on this website may change; the
        latest information is on our <Link href="/events">Upcoming Events</Link> page.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Our website links to other sites, such as Clover, Eventbrite and social media. We are not responsible for their
        content or practices.
      </p>

      <h2>No warranties</h2>
      <p>
        We work to keep the website accurate and available, but we provide it &ldquo;as is&rdquo;, without promises
        that it will always be error-free or uninterrupted. To the extent the law allows, Da Empathora Inc. is not
        liable for losses that come from using the website.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle the information you share with us.
      </p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms. The date at the top shows when they last changed.</p>

      <h2>Contact us</h2>
      <p>Questions about these terms: {mail}.</p>
    </LegalPage>
  );
}
