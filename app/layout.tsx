import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DonAI · Consigue donantes de sangre en minutos",
  description:
    "Crea una campaña con una frase, comparte el link y mira en vivo cómo se suman los donantes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
        <footer className="px-6 py-8 text-center text-sm text-stone-500">
          DonAI no está afiliada al Ministerio de Salud ni a ningún hospital.
          Prototipo de demostración.
        </footer>
      </body>
    </html>
  );
}
