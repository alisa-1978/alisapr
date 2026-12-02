import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationLd, personLd } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FloatingActions } from "@/components/FloatingActions";
import { JsonLd } from "@/components/JsonLd";
import { ScrollProgress } from "@/components/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ALISA PR | Founder-led PR & Digital Marketing Agency in Dubai",
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder, url: site.url + "/about" }],
  creator: site.founder,
  publisher: site.legalName,
  category: "Public Relations",
  alternates: { canonical: site.url },
  openGraph: {
    type: "website", siteName: site.name, locale: "en_AE", url: site.url,
    title: "ALISA PR | Founder-led PR & Digital Marketing in Dubai",
    description: site.description,
    images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: "ALISA PR: Your story, heard around the world" }],
  },
  twitter: { card: "summary_large_image", title: "ALISA PR | PR & Digital Marketing in Dubai", description: site.description, images: ["/og-default.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#fffaf5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <JsonLd data={[organizationLd, personLd, { "@context": "https://schema.org", "@type": "WebSite", "@id": site.url + "/#website", url: site.url, name: site.name, publisher: { "@id": site.url + "/#organization" }, inLanguage: "en-AE" }]} />
      </body>
    </html>
  );
}
