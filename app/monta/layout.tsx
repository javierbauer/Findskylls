import type { Metadata } from "next";
import "./monta.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://montanismo.com"),
  title: {
    default: "Montañismo.com — Equipo de Alpinismo en Español",
    template: "%s | Montañismo.com",
  },
  description:
    "Reseñas y comparativas honestas de equipo técnico de montañismo: arneses, crampones, piolets y chaquetas testados en alta montaña. Guías de compra 2026.",
  keywords: [
    "montañismo",
    "equipo montañismo",
    "alpinismo",
    "crampones 2026",
    "piolets",
    "arneses escalada",
    "chaquetas montaña",
    "Black Diamond",
    "Patagonia",
  ],
  authors: [{ name: "Equipo Montañismo.com" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Montañismo.com",
  },
  robots: { index: true, follow: true },
};

export default function MontaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen flex flex-col antialiased">
      <Nav />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
