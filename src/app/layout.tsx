import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PublicFooter } from "@/components/public/PublicFooter";
import { PublicHeader } from "@/components/public/PublicHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Aarogya Medical | Pharmacy in Kanpur",
    template: "%s | Aarogya Medical",
  },
  description: "Find medicine information and pharmacy contact details for Aarogya Medical in Kanpur, Uttar Pradesh.",
  keywords: ["Aarogya Medical", "medical store in Kanpur", "pharmacy in Kanpur", "medicine availability Kanpur"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Aarogya Medical | Pharmacy in Kanpur",
    description: "Search medicine information and confirm availability with the pharmacy.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Aarogya Medical - Kanpur" }],
  },
  twitter: { card: "summary_large_image", title: "Aarogya Medical | Pharmacy in Kanpur", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: "Aarogya Medical",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kanpur",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
  };
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <PublicHeader />
        <div className="flex-1">{children}</div>
        <PublicFooter />
      </body>
    </html>
  );
}
