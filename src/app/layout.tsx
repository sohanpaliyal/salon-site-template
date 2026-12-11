import type { Metadata, Viewport } from "next";
import { Gloock, Lexend } from "next/font/google";
import { business, fill } from "@/config/business";
import "./globals.css";

const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });
const lexend = Lexend({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-lexend", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.seo.siteUrl),
  title: fill(business.seo.title),
  description: fill(business.seo.description),
  alternates: { canonical: "/" },
  openGraph: {
    title: fill(business.seo.title),
    description: fill(business.seo.description),
    type: "website",
    locale: "en_IN",
    siteName: business.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e3dcd7",
};

// Google "LocalBusiness" structured data: helps the business show up with
// rating, hours and phone in search results.
function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: business.name,
    url: business.seo.siteUrl,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating,
      reviewCount: business.reviewCount.replace(/\D/g, ""),
    },
    openingHours: business.hours.map((h) => `${h.days} ${h.time}`),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${lexend.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
      </body>
    </html>
  );
}
