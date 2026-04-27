import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Mejores Arneses de Escalada y Alpinismo 2026 — Guía Completa",
  description:
    "Análisis de los mejores arneses de escalada y alpinismo 2026: Black Diamond Solution Guide y Zone. Comparativa de peso, comodidad y precio.",
  keywords: ["arneses escalada", "arneses alpinismo", "Black Diamond Solution", "arnés montaña 2026"],
  alternates: { canonical: "https://montanismo.com/monta/categorias/arneses" },
  openGraph: {
    title: "Mejores Arneses de Escalada y Alpinismo 2026 — Guía Completa",
    description:
      "Análisis de los mejores arneses de escalada y alpinismo 2026: Black Diamond Solution Guide y Zone. Comparativa de peso, comodidad y precio.",
    url: "https://montanismo.com/monta/categorias/arneses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mejores Arneses Alpinismo 2026 — Black Diamond Solution Guide vs Zone",
    description: "Comparativa completa de arneses técnicos de alpinismo para 2026.",
  },
};

const faqs = [
  {
    q: "¿Qué diferencia hay entre un arnés de escalada y uno de alpinismo?",
    a: "Los arneses de alpinismo son más ligeros y minimalistas, pensados para usarse encima de ropa de invierno gruesa. Los de escalada priorizan la comodidad en posición de descanso colgado. Para rutas mixtas (alpinismo + escalada técnica), el Black Diamond Solution Guide es el equilibrio perfecto.",
  },
  {
    q: "¿Cuánto debe pesar un arnés para alpinismo?",
    a: "Para alpinismo puro en rutas largas, intenta no superar los 350 g. Para alpinismo con algo de escalada técnica, hasta 550 g es razonable. El Solution Guide pesa 525 g y ofrece una comodidad que compensa ampliamente ese peso.",
  },
  {
    q: "¿Necesito un arnés con seguros automáticos?",
    a: "Sí, si escalas con guantes o en condiciones de frío. Los seguros automáticos (como los del Solution Guide) se cierran solos al pasar la hebilla, eliminando el error humano. Es una diferencia de seguridad real en alta montaña.",
  },
];

export default function ArnesesPage() {
  const products = getProductsByCategory("arneses");

  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Arneses</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Categoría</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Mejores arneses<br />de 2026
          </h1>
          <p className="text-stone-400 leading-relaxed">
            El arnés es el punto de contacto entre tú y la cuerda. No es el momento de escatimar. Analizamos los dos modelos de Black Diamond más vendidos en España: el Solution Guide para escalada avanzada y alpinismo, y el Zone para iniciación.
          </p>
        </header>

        <section aria-labelledby="comparison-heading" className="mb-14 overflow-x-auto">
          <h2 id="comparison-heading" className="text-xl font-bold text-stone-100 mb-5">Comparativa</h2>
          <table className="w-full border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-stone-800">
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Modelo</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Peso</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Seguros</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Porta-expresas</th>
                <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Precio</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Solution Guide", peso: "525 g", seguros: "4 × automáticos", porta: "4+2", precio: "109 €", badge: "⭐ Recomendado" },
                { name: "Zone", peso: "390 g", seguros: "2 × manuales", porta: "2+1", precio: "65 €", badge: "Iniciación" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-800/50 hover:bg-stone-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="text-sm font-semibold text-stone-200">{row.name}</span>
                    {row.badge && (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-orange-400">{row.badge}</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-stone-400 tabular-nums">{row.peso}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.seguros}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.porta}</td>
                  <td className="py-3.5 px-4 text-sm font-bold text-stone-200 text-right tabular-nums">{row.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="products-heading" className="mb-16">
          <h2 id="products-heading" className="text-2xl font-black text-stone-100 mb-8">Arneses analizados</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section aria-labelledby="review-cta" className="mb-16 bg-stone-900/50 border border-stone-800 rounded-2xl p-8">
          <h2 id="review-cta" className="text-xl font-bold text-stone-100 mb-3">
            Reseña en profundidad: Black Diamond Solution Guide
          </h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-4">
            Llevamos el Solution Guide en tres rutas de alpinismo en los Pirineos — incluyendo la Cresta de los Cobardes en Ordesa — y en dos jornadas de escalada en roca. Aquí contamos todo lo que importa.
          </p>
          <Link
            href="/monta/resenas/arneses-black-diamond-solution"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline"
          >
            Leer reseña completa →
          </Link>
        </section>

        <FAQ items={faqs} title="Preguntas frecuentes sobre arneses" />
      </div>
    </div>
  );
}
