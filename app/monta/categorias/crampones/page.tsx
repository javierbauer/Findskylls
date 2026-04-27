import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Mejores Crampones 2026 — Comparativa y Guía de Compra",
  description:
    "Análisis completo de los mejores crampones de montañismo y alpinismo de 2026: Black Diamond Sabretooth Pro, Contact Strap, Snaggletooth Pro. Guía para elegir bien.",
  keywords: ["mejores crampones 2026", "crampones alpinismo", "crampones montaña", "Black Diamond crampones", "crampones hielo"],
  alternates: { canonical: "https://montanismo.com/monta/categorias/crampones" },
  openGraph: {
    title: "Mejores Crampones 2026 — Comparativa y Guía de Compra",
    description:
      "Análisis completo de los mejores crampones de montañismo y alpinismo de 2026: Black Diamond Sabretooth Pro, Contact Strap, Snaggletooth Pro.",
    url: "https://montanismo.com/monta/categorias/crampones",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mejores Crampones 2026 — Comparativa y Guía de Compra",
    description: "Black Diamond Sabretooth Pro, Contact Strap, Snaggletooth Pro — probados en alta montaña.",
  },
};

const faqs = [
  {
    q: "¿Qué diferencia hay entre crampones de 10 y 12 puntas?",
    a: "Los crampones de 10 puntas son más ligeros y suficientes para nieve dura y glaciares. Los de 12 puntas añaden dos puntas delanteras frontales que permiten escalar en hielo técnico y pendientes empinadas (más de 50°). Para alpinismo serio, lo estándar son 12 puntas.",
  },
  {
    q: "¿Qué tipo de bota necesito para los crampones Black Diamond?",
    a: "Depende del modelo. Los Contact Strap sirven con botas B1 (flexibles, tipo trekking). Los Sabretooth Pro son compatibles con botas B1, B2 y B3. Los Snaggletooth Pro requieren bota B3 de suela completamente rígida. Siempre consulta la especificación del fabricante.",
  },
  {
    q: "¿Cuándo necesito crampones de montaña?",
    a: "Siempre que la pendiente supere los 35° con nieve dura o hielo. En trekking glaciar suave, muchas veces bastará con cuchillas de hielo ligeras. Para alpinismo en los Alpes, Pirineos o cualquier ruta que cruce un couloir en primavera, los crampones son obligatorios.",
  },
  {
    q: "¿Puedo usar crampones de cordón (strap) con botas normales de senderismo?",
    a: "Con precaución, sí. Los crampones de correa universal (como el Contact Strap) se adaptan a la mayoría de botas. Sin embargo, los crampones de semirígido y rígido requieren botas con ranura en la puntera y el talón. Nunca uses un crampon rígido en una bota flexible.",
  },
];

export default function CramponesPage() {
  const products = getProductsByCategory("crampones");

  return (
    <div className="pt-24 pb-20">
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Crampones</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Categoría</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Mejores crampones<br />de 2026
          </h1>
          <p className="text-stone-400 leading-relaxed">
            Llevamos tres temporadas probando crampones en nieve, hielo y terreno mixto. Aquí tienes nuestra selección honesta, con los precios actualizados y los enlaces directos a las mejores tiendas online.
          </p>
        </header>

        {/* Comparison table */}
        <section aria-labelledby="comparison-heading" className="mb-14 overflow-x-auto">
          <h2 id="comparison-heading" className="text-xl font-bold text-stone-100 mb-5">
            Comparativa rápida
          </h2>
          <table className="w-full border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-stone-800">
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Modelo</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Puntas</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Peso/par</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Compat.</th>
                <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Precio</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Sabretooth Pro", puntas: "12", peso: "1.150 g", compat: "B1–B3", precio: "210 €", badge: "⭐ Editor" },
                { name: "Contact Strap", puntas: "12", peso: "1.050 g", compat: "B1–B2", precio: "160 €", badge: "Mejor precio" },
                { name: "Snaggletooth Pro", puntas: "14", peso: "1.280 g", compat: "Solo B3", precio: "230 €", badge: "" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-800/50 hover:bg-stone-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="text-sm font-semibold text-stone-200">{row.name}</span>
                    {row.badge && (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-orange-400">{row.badge}</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.puntas}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400 tabular-nums">{row.peso}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.compat}</td>
                  <td className="py-3.5 px-4 text-sm font-bold text-stone-200 text-right tabular-nums">{row.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Products */}
        <section aria-labelledby="products-heading" className="mb-16">
          <h2 id="products-heading" className="text-2xl font-black text-stone-100 mb-8">
            Todos los crampones analizados
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Buying guide */}
        <section aria-labelledby="guide-heading" className="mb-16 bg-stone-900/50 border border-stone-800 rounded-2xl p-8">
          <h2 id="guide-heading" className="text-2xl font-bold text-stone-100 mb-6">
            Guía de compra: ¿qué crampones necesitas?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Principiante / Glaciar", rec: "Contact Strap", why: "Universal, sencillo de montar, compatible con botas de trekking. Perfecto para glaciares y rutas nevadas de verano." },
              { title: "Alpinismo clásico", rec: "Sabretooth Pro", why: "El punto dulce. 12 puntas versátiles, compatibles con botas B1–B3 y con la opción de cambiar los frontales." },
              { title: "Hielo técnico / Mixto", rec: "Snaggletooth Pro", why: "14 puntas, mono o bipunta intercambiable. Solo tiene sentido con botas B3 rígidas y si escalas WI4 o más." },
            ].map((tier) => (
              <div key={tier.title} className="border-l-2 border-orange-500/50 pl-5">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">{tier.title}</p>
                <p className="font-bold text-stone-100 mb-2">Black Diamond {tier.rec}</p>
                <p className="text-sm text-stone-400 leading-relaxed">{tier.why}</p>
              </div>
            ))}
          </div>
        </section>

        <Link
          href="/monta/blog/mejores-crampones-2026"
          className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline mb-16"
        >
          Leer la comparativa detallada con pruebas en campo →
        </Link>

        <FAQ items={faqs} title="Preguntas frecuentes sobre crampones" />
      </div>
    </div>
  );
}
