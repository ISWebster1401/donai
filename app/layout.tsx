import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import { SiteHeader } from "@/components/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: t.common.meta.title,
  description: t.common.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={DEFAULT_LOCALE}>
      <body className={`${geistSans.variable} antialiased`}>
        <SiteHeader />
        {children}
        <footer className="px-6 py-8 text-center text-sm text-stone-500">{t.common.footer}</footer>
      </body>
    </html>
  );
}
