import AnchorNavigation from "../components/navigation/AnchorNavigation";
import JsonLd from "../components/seo/JsonLd";
import { organization, professor, website } from "../lib/seo";
import AnalyticsConsent from "../components/analytics/AnalyticsConsent";
import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/ui/WhatsAppButton";
import Navbar from "../components/layout/Navbar";
import type { Metadata } from "next";

import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";

import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";

import "./globals.css";
import "./parisienne.css";
import "./mobile-premium.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://doutor-frances.pages.dev"
  ),
  title:
    "Doutor Francês | Aprenda francês com um professor nativo",
  description:
    "Aprenda francês com professor nativo, aulas ao vivo, metodologia personalizada, preparação TCF e DELF e materiais gratuitos.",
  applicationName: "Doutor Francês",
  keywords: [
    "curso de francês",
    "professor nativo de francês",
    "aulas de francês online",
    "francês para brasileiros",
    "preparatório TCF",
    "preparatório DELF",
    "Doutor Francês",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Doutor Francês",
    title: "Doutor Francês",
    description:
      "Aprenda francês com professor nativo e aulas personalizadas.",
    images: [
      {
        url: "/images/professor/ceo.webp",
        alt: "Professor Prince — Doutor Francês",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Doutor Francês",
    description:
      "Aprenda francês com professor nativo.",
    images: ["/images/professor/ceo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [organization, professor, website],
        }} />
        <Navbar />{children}
        <Footer /><WhatsAppButton /><AnalyticsConsent /><AnchorNavigation />
</body>
    </html>
  );
}
