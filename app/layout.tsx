import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { BookCallCta } from "@/components/book-call-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

import "./globals.css";

// One sans-serif family for headings and body (docs/PLAN.md section 5).
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <div className="aurora" aria-hidden="true" />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <BookCallCta />
        <SiteFooter />
      </body>
    </html>
  );
}
