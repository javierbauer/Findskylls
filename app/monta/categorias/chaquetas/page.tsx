import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Mejores Chaquetas de Montañismo 2026 — Gore-Tex Patagonia y Mountain Hardwear",
  description:
    "Análisis de las mejores chaquetas técnicas de montañismo 2026: Patagonia M10 Storm, Nano Puff, Mountain Hardwear High Exposure GTX y Premonition UL. Comparativa real.",
  keywords: ["chaqueta montañismo", "chaqueta alpinismo Gore-Tex", "Patagonia M10", "Mountain Hardwear chaqueta", "hardshell montaña 2026"],
  alternates: { canonical: "https://montanismo.com/monta/categorias/chaquetas" },
  openGraph: {
    title: "Mejores Chaquetas de Montañismo 2026 — Gore-Tex Patagonia y Mountain Hardwear",
    description:
      "Análisis de las mejores chaquetas técnicas de montañismo 2026: Patagonia M10 Storm, Nano Puff, Mountain Hardwear High Exposure GTX.",
    url: "https://montanismo.com/monta/categorias/chaquetas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mejores Chaquetas Montañismo 2026 — Patagonia y Mountain Hardwear",
    description: "Hardshell vs softshell: guía completa de chaquetas técnicas de alpinismo 2026.",
  },
};

const faqs = [
  {
    q: "¿Qué diferencia hay entre hardshell y softshell para montaña?",
    a: "La hardshell (como la Patagonia M10 o la MH High Exposure) tiene membranas impermeables tipo Gore-Tex y es la primera opción para lluvia intensa, nieve y viento. La softshell es más transpirable y cómoda en movimiento, pero no sella completamente el agua. Para alpinismo técnico, siempre hardshell.",
  },
  {
    q: "¿Vale la pena el precio de la Patagonia M10 Storm?",
    a: "Sí, si vas a usarla en condiciones serias. El Gore-Tex Pro 3 capas tiene una transpirabilidad real que nota mucho quien escala en caliente. Si solo la usarás en rutas de senderismo o viajes, hay opciones más económicas. Para rutas de alta montaña, la M10 se paga sola.",
  },
  {
    q: "¿Necesito una chaqueta con capucha compatible con casco?",
    a: "Siempre que uses casco, sí. Una capucha incompatible se monta sobre el casco de forma antinatural y pierde su función. Todos los modelos que recomendamos (M10, High Exposure, Premonition) tienen capuchas específicamente diseñadas para usarse sobre casco.",
  },
  {
    q: "¿Qué es el sistema de capas para montañismo?",
    a: "El sistema de tres capas es la base del equipamiento técnico: capa base (transpira el sudor), capa intermedia (retiene el calor) y capa externa (protege del viento y lluvia). La chaqueta técnica es siempre la capa externa. La Nano Puff funciona como capa intermedia o externa en condiciones secas.",
  },
];

export default function ChaquetasPage() {
  const products = getProductsByCategory("chaquetas");

  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Chaquetas Técnicas</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Categoría</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Chaquetas técnicas<br />de montañismo 2026
          </h1>
          <p className="text-stone-400 leading-relaxed">
            La capa exterior es tu último escudo contra los elementos. Cuatro modelos, cuatro niveles de prestaciones y precio. Desde la Nano Puff para campo base hasta la M10 Storm para rutas de cima en tormenta.
          </p>
        </header>

        {/* Comparison table */}
        <section aria-labelledby="comparison-heading" className="mb-14 overflow-x-auto">
          <h2 id="comparison-heading" className="text-xl font-bold text-stone-100 mb-5">Comparativa por uso</h2>
          <table className="w-full border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-stone-800">
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Modelo</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Tipo</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Membrana</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Peso</th>
                <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Precio</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "MH High Exposure GTX", tipo: "Hardshell 3L", membrana: "Gore-Tex Pro 40D", peso: "381 g", precio: "750 €", badge: "Élite" },
                { name: "Patagonia M10 Storm", tipo: "Hardshell 3L", membrana: "Gore-Tex Pro 3L", peso: "368 g", precio: "649 €", badge: "⭐ Editor" },
                { name: "MH Premonition UL", tipo: "Traje integral", membrana: "Gore-Tex Paclite", peso: "750 g", precio: "550 €", badge: "Expedición" },
                { name: "Patagonia Nano Puff", tipo: "Sintética", membrana: "PrimaLoft® Gold", peso: "312 g", precio: "299 €", badge: "Versátil" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-800/50 hover:bg-stone-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="text-sm font-semibold text-stone-200">{row.name}</span>
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-orange-400">{row.badge}</span>
                  </td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.tipo}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.membrana}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400 tabular-nums">{row.peso}</td>
                  <td className="py-3.5 px-4 text-sm font-bold text-stone-200 text-right tabular-nums">{row.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="products-heading" className="mb-16">
          <h2 id="products-heading" className="text-2xl font-black text-stone-100 mb-8">Todas las chaquetas analizadas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (<ProductCard key={p.id} product={p} />))}
          </div>
        </section>

        <section aria-labelledby="review-cta" className="mb-16 bg-stone-900/50 border border-stone-800 rounded-2xl p-8">
          <h2 id="review-cta" className="text-xl font-bold text-stone-100 mb-3">
            Reseña en profundidad: Patagonia M10 Storm
          </h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-4">
            La llevamos a la arista NE del Bishorn (4.153 m) en marzo, con -22°C de sensación térmica y viento de 60 km/h. Aquí contamos lo que encontramos.
          </p>
          <Link
            href="/monta/resenas/chaquetas-patagonia-m10"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline"
          >
            Leer reseña completa →
          </Link>
        </section>

        <FAQ items={faqs} title="Preguntas frecuentes sobre chaquetas técnicas" />
      </div>
    </div>
  );
}
