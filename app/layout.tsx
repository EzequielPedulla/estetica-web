import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Beau_Rivage } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jost = Jost({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const beauRivage = Beau_Rivage({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Diamond Estudio",
  description:
    "Servicio de belleza y formación académica en Barrio Marítimo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${cormorantGaramond.variable} ${jost.variable} ${beauRivage.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
