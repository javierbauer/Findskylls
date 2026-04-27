import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog de Montañismo — Guías y Artículos de Alpinismo 2026",
  description:
    "Artículos y guías de compra de equipo de montañismo escritas por alpinistas reales: comparativas de crampones, guías para principiantes y análisis de las novedades 2026.",
  alternates: { canonical: "https://montanismo.com/monta/blog" },
  openGraph: {
    title: "Blog de Montañismo — Guías y Artículos de Alpinismo 2026",
    description:
      "Artículos y guías de compra de equipo de montañismo escritas por alpinistas reales: comparativas de crampones, guías para principiantes.",
    url: "https://montanismo.com/monta/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog de Montañismo 2026 — Guías de Equipo Técnico",
    description: "Artículos escritos por alpinistas reales sobre equipo técnico de montaña.",
  },
};

const posts = [
  {
    slug: "mejores-crampones-2026",
    title: "Los 7 mejores crampones de 2026: guía completa probada en montaña",
    excerpt:
      "Tres semanas en el Oberland Bernés con siete pares distintos. Esto es lo que aprendimos sobre crampones, botas y el mito del crampon 'universal'.",
    category: "Comparativas",
    date: "15 de Febrero, 2026",
    readTime: "12 min",
    badge: "Más leído",
  },
  {
    slug: "guia-equipo-principiantes",
    title: "Guía completa de equipo de montañismo para principiantes 2026",
    excerpt:
      "Todo lo que necesitas saber antes de comprar tu primer equipo técnico: qué es imprescindible, qué puede esperar y cómo no gastar 2.000€ de más.",
    category: "Guías de compra",
    date: "10 de Marzo, 2026",
    readTime: "15 min",
    badge: "Esencial",
  },
];

export default function BlogPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Blog</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Blog</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Guías y artículos<br />de montañismo
          </h1>
          <p className="text-stone-400 leading-relaxed">
            No escribimos para rellenar páginas. Cada artículo es el resultado de semanas de pruebas en campo, conversaciones con guías de alta montaña y muchas horas comparando especificaciones que nadie más se molesta en leer.
          </p>
        </header>

        <div className="grid gap-8 max-w-3xl">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-stone-600 transition-all monta-card-hover"
            >
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{post.category}</span>
                  {post.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">
                      {post.badge}
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-stone-100 leading-tight mb-3 group-hover:text-orange-50 transition-colors">
                  <Link
                    href={`/monta/blog/${post.slug}`}
                    className="focus-visible:outline-none focus-visible:underline"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-stone-400 text-sm leading-relaxed mb-5">{post.excerpt}</p>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-xs text-stone-500">
                    <time>{post.date}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime} de lectura</span>
                  </div>
                  <Link
                    href={`/monta/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    Leer artículo →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
