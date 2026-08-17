import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import EmergencyBanner from "@/components/EmergencyBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import { businessInfo } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elec-Paris | Électricien Urgence 24h/24 Paris & Hauts-de-Seine (92)",
  description:
    "Électricien professionnel à Paris 75 & Hauts-de-Seine 92. Dépannage urgent 24h/24, mise aux normes NFC 15-100, recherche de pannes. 20 ans d'expérience. Devis gratuit. Appel direct : 01 45 25 07 33",
  keywords: [
    "électricien Paris",
    "électricien 92",
    "dépannage électrique urgent",
    "électricien Hauts-de-Seine",
    "urgence électricien 24h",
    "mise aux normes Paris",
    "électricien Paris 15e",
    "électricien Boulogne",
    "DESA Services",
    "disjoncteur qui saute Paris",
  ],
  authors: [{ name: "Elec-Paris — DESA Services" }],
  openGraph: {
    title: "Elec-Paris — Électricien Urgence 24h/24 Paris & Hauts-de-Seine",
    description:
      "Dépannage électrique rapide 24h/24 et 7j/7. Plus de 20 ans d'expérience. Devis gratuit sans engagement.",
    type: "website",
    locale: "fr_FR",
    siteName: "Elec-Paris",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "Elec-Paris — DESA Services",
  "description":
    "Électricien professionnel à Paris (75) et Hauts-de-Seine (92). Dépannage électrique urgent 24h/24, mise aux normes et installation.",
  "telephone": "+33145250733",
  "email": businessInfo.email,
  "areaServed": [
    { "@type": "City", "name": "Paris" },
    { "@type": "AdministrativeArea", "name": "Hauts-de-Seine" },
  ],
  "openingHours": "Mo-Su 00:00-23:59",
  "priceRange": "€€",
  "serviceType": [
    "Dépannage électrique urgent",
    "Mise aux normes NFC 15-100",
    "Recherche de pannes",
    "Rénovation électrique",
    "Installation tableau électrique",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col">
        <EmergencyBanner />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
