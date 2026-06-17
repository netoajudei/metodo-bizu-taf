import type { Metadata } from "next";
import { Inter, Space_Mono, Archivo } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["700"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alessandra Dias — Do Zero à Farda | Preparação TAF",
  description:
    "Consultoria de preparação física para o TAF de concursos PM e PC. Método completo para mulheres que partem do zero até a aprovação.",
  openGraph: {
    title: "Alessandra Dias — Do Zero à Farda",
    description:
      "Preparação física completa para o TAF. Do zero à aprovação na PM e PC.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceMono.variable} ${archivo.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-bone">{children}</body>
    </html>
  );
}
