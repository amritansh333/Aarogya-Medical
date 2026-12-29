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
    default: "Aarogya Medical Store",
    template: "%s | Aarogya Medical Store",
  },
  description: "Public pharmacy information and medicine availability.",
  openGraph: {
    title: "Aarogya Medical Store",
    description: "Find medicines and pharmacy information.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Aarogya Medical Store" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PublicHeader />
        <div className="flex-1">{children}</div>
        <PublicFooter />
      </body>
    </html>
  );
}
