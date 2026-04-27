import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Mejores Mochilas y Chalecos de Montañismo 2026 — Black Diamond Distance",
  description:
    "Análisis del Black Diamond Distance 15: el chaleco de alpinismo rápido y trail running más popular de 2026. Guía para elegir la mochila correcta según tu actividad.",
  keywords: ["mochila montañismo", "chaleco trail running", "Black Diamond Distance 15", "mochila alpinismo ligera 2026"],
  alternates: { canonical: "https://montanismo.com/monta/categorias/mochilas" },
  openGraph: {
    title: "Mejores Mochilas y Chalecos de Montañismo 2026 — Black Diamond Distance",
    description:
      "Análisis del Black Diamond Distance 15: el chaleco de alpinismo rápido más popular de 2026. Guía para elegir mochila según actividad.",
    url: "https://montanismo.com/monta/categorias/mochilas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mejores Mochilas Montañismo 2026 — Black Diamond Distance 15",
    description: "Guía completa para elegir mochila o chaleco de alpinismo en 2026.",
  },
};

const faqs = [
  {
    q: "¿Qué capacidad de mochila necesito para alpinismo de un día?",
    a: "Para rutas de un día sin vivac, entre 15 y 25 litros es suficiente. El Black Diamond Distance 15 está en el límite inferior y es perfecto para rutas rápidas con poco material. Si necesitas llevar crampones, cuerda y doble capa, sube a 20–25 L.",
  },
  {
    q: "¿Qué diferencia un chaleco de trail running de una mochila de alpinismo?",
    a: "El chaleco es más ajustado al cuerpo y optimizado para correr o moverse rápido. Las mochilas de alpinismo tienen más capacidad, porta-piolet, sistema de carga en cadera y estructura para cargas pesadas. El Distance 15 es híbrido: sirve para ambos.",
  },
  {
    q: "¿El Black Diamond Distance 15 aguanta la lluvia?",
    a: "Está fabricado en ripstop resistente al agua pero no es impermeable al 100%. Para lluvia intensa, usa una funda de lluvia (raincover). Los bolsillos frontales tienen cierre y protegen bien las barritas y el teléfono.",
  },
];

export default function MochilasPage() {
  const products = getProductsByCategory("mochilas");

  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Mochilas y Chalecos</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Categoría</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Mochilas y chalecos<br />de montañismo 2026
          </h1>
          <p className="text-stone-400 leading-relaxed">
            El renacimiento del alpinismo rápido y ligero ha traído con él una nueva generación de chalecos-mochila que pesan menos que muchos gorros de invierno. El Black Diamond Distance 15 es el líder indiscutible de esta categoría.
          </p>
        </header>

        <section aria-labelledby="products-heading" className="mb-16">
          <h2 id="products-heading" className="text-2xl font-black text-stone-100 mb-8">Mochilas y chalecos analizados</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length > 0 ? (
              products.map((p) => (<ProductCard key={p.id} product={p} />))
            ) : (
              <p className="text-stone-400 col-span-3">Próximamente más modelos en análisis.</p>
            )}
          </div>
        </section>

        <section aria-labelledby="guide-heading" className="mb-16 bg-stone-900/50 border border-stone-800 rounded-2xl p-8">
          <h2 id="guide-heading" className="text-xl font-bold text-stone-100 mb-6">
            ¿Qué mochila necesitas?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { rango: "10–15 L", uso: "Rutas de un día rápidas, trail running alpino, rotaciones cortas", rec: "BD Distance 15" },
              { rango: "20–30 L", uso: "Alpinismo de un día con material técnico completo (crampones, cuerda, ropa)", rec: "Próximamente" },
              { rango: "35–50 L", uso: "Rutas de dos días, bivouac planificado, expediciones de alta montaña", rec: "Próximamente" },
            ].map((tier) => (
              <div key={tier.rango} className="border-l-2 border-orange-500/50 pl-5">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">{tier.rango}</p>
                <p className="text-sm text-stone-400 leading-relaxed mb-2">{tier.uso}</p>
                <p className="text-xs font-semibold text-stone-300">→ {tier.rec}</p>
              </div>
            ))}
          </div>
        </section>

        <FAQ items={faqs} title="Preguntas frecuentes sobre mochilas de montaña" />
      </div>
    </div>
  );
}
