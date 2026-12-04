import { ScrollToTop } from "@/components/ScrollToTop";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cinzel";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { socials, site } from "@/lib/site";


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Amolex Digital Tech | Result-Based Digital Marketing Agency in Addis Ababa",
    template: "%s | Amolex Digital Tech",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", images: ["/media/amolex-ad-poster.jpg"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0e4d36" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phones.map((p) => p.replace(/\s/g, "")),
  description: site.description,
  image: `${site.url}/logo.png`,
  areaServed: "Addis Ababa, Ethiopia",
  hasMap: site.mapsUrl,
  sameAs: socials.map((x) => x.href).filter((h) => !h.includes("/p/")),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Amhara Bank HQ Building (ORDA Building), 15th Floor, Legehar",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  knowsAbout: ["Digital marketing", "Social media marketing", "Branding", "Web development", "Mobile app development", "E-commerce", "AI automation"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div style={{ position: "relative" }}>
          <ScrollToTop />
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
