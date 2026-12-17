import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EventPopup } from "@/components/EventPopup";
import { isPreview, site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e5031",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-green-900 focus:px-5 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        {isPreview && (
          <div className="bg-burgundy-800 px-4 py-2 text-center text-[0.72rem] font-medium tracking-[0.08em] text-ivory">
            Preview for review. Not the final site.
          </div>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <EventPopup />
      </body>
    </html>
  );
}
