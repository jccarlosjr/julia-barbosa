import type { Metadata } from "next";
import { Open_Sans, Cormorant_Garamond } from "next/font/google";
import SmoothScroll from "@/components/providers/smooth-scroll";
import CustomCursor from "@/components/ui/custom-cursor";
import Loader from "@/components/ui/loader";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Julia Barbosa | Branding, Tráfego Pago & Social Media",
  description: "Marcas que crescem não acontecem por acaso. Eu desenho a estratégia, a identidade e a execução que fazem isso acontecer. Especialista em Branding, Tráfego Pago e Social Media.",
  keywords: [
    "Branding",
    "Tráfego Pago",
    "Gestão de Tráfego",
    "Social Media",
    "Gestão de Redes Sociais",
    "Marketing Digital",
    "Identidade Visual",
    "Estratégia de Crescimento",
    "Julia Barbosa"
  ],
  authors: [{ name: "Julia Barbosa" }],
  openGraph: {
    title: "Julia Barbosa | Branding, Tráfego Pago & Social Media",
    description: "Marcas que crescem não acontecem por acaso. Estratégias de marketing integradas focadas em crescimento e marca.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Julia Barbosa | Branding, Tráfego Pago & Social Media",
    description: "Marcas que crescem não acontecem por acaso. Estratégias de marketing integradas focadas em crescimento e marca.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${openSans.variable} ${cormorantGaramond.variable} scroll-smooth`}
    >
      <body className="antialiased bg-white text-dark-brown selection:bg-rose-dust selection:text-dark-brown">
        <Loader />
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
