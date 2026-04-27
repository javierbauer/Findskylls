import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Mejores Piolets de Montañismo 2026 — Black Diamond Raven y Raven Pro",
  description:
    "Análisis de los mejores piolets de alpinismo 2026: Black Diamond Raven y Raven Pro. Guía para elegir la longitud correcta y cuándo necesitas un piolet técnico.",
  keywords: ["mejores piolets 2026", "piolet alpinismo", "Black Diamond Raven Pro", "piolet montaña"],
  alternates: { canonical: "https://montanismo.com/monta/categorias/piolets" },
  openGraph: {
    title: "Mejores Piolets de Montañismo 2026 — Black Diamond Raven y Raven Pro",
    description:
      "Análisis de los mejores piolets de alpinismo 2026: Black Diamond Raven y Raven Pro. Guía para elegir la longitud correcta.",
    url: "https://montanismo.com/monta/categorias/piolets",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mejores Piolets 2026 — Black Diamond Raven y Raven Pro",
    description: "Guía completa para elegir piolet de alpinismo en 2026.",
  },
};

const faqs = [
  {
    q: "¿Qué longitud de piolet necesito?",
    a: "La regla clásica: el piolet colgado del brazo extendido a tu lado debe llegar hasta el tobillo. En la práctica: estatura hasta 165 cm → 55 cm; 165–175 cm → 60 cm; más de 175 cm → 65 cm. Para esquí de montaña, usa el modelo más corto (50–55 cm).",
  },
  {
    q: "¿Cuándo necesito un piolet técnico (curvo) en lugar de uno clásico?",
    a: "Si escalas hielo técnico (WI3+) o rutas mixtas con secciones verticales, necesitas un piolet técnico con mango curvo pronunciado. Para alpinismo clásico en los Alpes o Pirineos, el Raven Pro (ligeramente curvado) es más que suficiente.",
  },
  {
    q: "¿El Raven Pro es mejor que el Raven normal?",
    a: "Depende del uso. El Raven Pro tiene el mango curvado y la cabeza de aluminio (más ligera), ideal para alpinismo moderado. El Raven tiene cabeza de acero (más pesada pero más resistente) y es mejor opción para uso duro en glaciares o si eres principiante.",
  },
  {
    q: "¿Necesito piolet para rutas de esquí de montaña?",
    a: "En muchas rutas de esquí de montaña sí, especialmente las que cruzan couloirs o cornisas. El Raven Pro de 50 cm es el favorito de los skimontañistas por su ligereza (305 g) y porque cabe fácilmente en el porta-piolet de la mochila.",
  },
];

export default function PioletsPage() {
  const products = getProductsByCategory("piolets");

  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Piolets</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Categoría</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Mejores piolets<br />de alpinismo 2026
          </h1>
          <p className="text-stone-400 leading-relaxed">
            El piolet sigue siendo la herramienta más importante del alpinista. No porque se use continuamente, sino porque cuando se necesita, no hay alternativa. Analizamos los dos modelos de referencia: el Raven para iniciación y el Raven Pro para alpinismo serio.
          </p>
        </header>

        <section aria-labelledby="comparison-heading" className="mb-14 overflow-x-auto">
          <h2 id="comparison-heading" className="text-xl font-bold text-stone-100 mb-5">Comparativa</h2>
          <table className="w-full border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-stone-800">
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Modelo</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Peso (55 cm)</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Cabeza</th>
                <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Perfil</th>
                <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-stone-400">Precio</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Raven Pro", peso: "305 g", cabeza: "Aluminio 6061", perfil: "Curvado", precio: "130 €", badge: "⭐ Recomendado" },
                { name: "Raven", peso: "490 g", cabeza: "Acero", perfil: "Recto", precio: "90 €", badge: "Iniciación" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-800/50 hover:bg-stone-900/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="text-sm font-semibold text-stone-200">{row.name}</span>
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-orange-400">{row.badge}</span>
                  </td>
                  <td className="py-3.5 px-4 text-sm text-stone-400 tabular-nums">{row.peso}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.cabeza}</td>
                  <td className="py-3.5 px-4 text-sm text-stone-400">{row.perfil}</td>
                  <td className="py-3.5 px-4 text-sm font-bold text-stone-200 text-right tabular-nums">{row.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="products-heading" className="mb-16">
          <h2 id="products-heading" className="text-2xl font-black text-stone-100 mb-8">Piolets analizados</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
            {products.map((p) => (<ProductCard key={p.id} product={p} />))}
          </div>
        </section>

        <FAQ items={faqs} title="Preguntas frecuentes sobre piolets" />
      </div>
    </div>
  );
}
