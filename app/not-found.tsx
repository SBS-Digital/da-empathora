import { ButtonLink } from "@/components/Button";
import { LeafDivider } from "@/components/Ornaments";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-32 text-center">
      <LeafDivider />
      <h1 className="display-lg mt-8 text-burgundy-800">This page could not be found.</h1>
      <p className="mt-4 text-ink-soft">The page may have moved. Let&rsquo;s get you back home.</p>
      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </section>
  );
}
