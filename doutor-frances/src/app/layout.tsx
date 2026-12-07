import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/ui/WhatsAppButton";
import Navbar from "../components/layout/Navbar";
import type { Metadata } from "next";

import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/500-italic.css";

import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "Doutor Francês | Aprenda francês com um professor nativo",
  description:
    "Aprenda francês com aulas ao vivo, metodologia personalizada e acompanhamento individual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body><Navbar />{children}
        <Footer /><WhatsAppButton /></body>
    </html>
  );
}
