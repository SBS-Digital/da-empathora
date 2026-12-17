import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Da Empathora Inc. collects, uses and protects the information you share on this website.",
};

export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <LegalPage title="Privacy Policy" updated="December 17, 2026">
      <p>
        This policy explains what information Da Empathora Inc. (&ldquo;we&rdquo;, &ldquo;us&rdquo;), a nonprofit
        organization, collects through www.daempathora.org, how we use it and the choices you have.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>What you type into our forms: your name, email address, and, on the contact form, your reason for writing and your message.</li>
        <li>Which form you used and the page you sent it from.</li>
        <li>
          A scrambled (hashed) version of your internet address and the type of browser you used. We use these only to
          stop spam and repeated automated submissions. We do not store your internet address itself.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your message.</li>
        <li>To send the updates you asked for, such as event announcements and registration news.</li>
        <li>To protect our forms from spam and abuse.</li>
      </ul>
      <p>We do not sell, rent or trade your information, and we do not use advertising trackers on this website.</p>

      <h2>Who helps us run the website</h2>
      <p>We use a small number of service providers who handle information only to provide their service to us:</p>
      <ul>
        <li>Vercel, which hosts the website.</li>
        <li>Supabase, which stores form entries.</li>
        <li>Resend, which delivers the email that tells us a form was sent.</li>
      </ul>
      <p>
        If you give online, the payment is handled on Clover&rsquo;s secure page. If you buy a ticket, it is handled by
        Eventbrite. Those companies process your payment details under their own privacy policies; we do not receive
        your card number.
      </p>

      <h2>Information stored in your browser</h2>
      <p>
        This website saves one small entry in your browser to remember that you closed or answered the event signup
        window, so we don&rsquo;t show it again too soon. It contains no personal information. You can clear it at any
        time in your browser settings.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Every email we send for updates lets you unsubscribe. You can also ask us at {mail}.</li>
        <li>To see, correct or delete the information you sent us, email {mail} and we will respond.</li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        We keep form entries for as long as we need them to reply to you or to keep you updated, and delete them when
        you ask us to.
      </p>

      <h2>Children</h2>
      <p>
        This website is meant for adults. We do not knowingly collect information from children under 13. If you
        believe a child has sent us information, contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we will post the new version here and update the date at the top.</p>

      <h2>Contact us</h2>
      <p>Questions about this policy: {mail}.</p>
    </LegalPage>
  );
}
