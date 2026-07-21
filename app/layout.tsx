import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import BackToTop from "@/components/ui/BackToTop";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Melina Serine Hair | Coloriste & Balayage à Paris",
  description:
    "Atelier de coiffure de luxe à Paris. Spécialiste du balayage, de la coloration et de l'ombré hair. Réservez votre consultation personnalisée avec Melina Serine.",
  keywords: [
    "balayage Paris",
    "coloriste Paris",
    "ombré hair Paris",
    "coloration luxe Paris",
    "Melina Serine Hair",
    "atelier coiffure Paris 8",
  ],
  openGraph: {
    title: "Melina Serine Hair | Coloriste & Balayage à Paris",
    description:
      "Une expérience capillaire d'exception. Balayage, coloration et soins de luxe dans notre atelier parisien.",
    type: "website",
    locale: "fr_FR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        {children}
        <FloatingWhatsApp />
        <BackToTop />
      </body>
    </html>
  );
}
