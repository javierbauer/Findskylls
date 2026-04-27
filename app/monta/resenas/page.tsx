import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reseñas de Equipo de Montañismo 2026 — Análisis Completos",
  description:
    "Reseñas en profundidad de equipo técnico de montañismo probado en alta montaña: arneses Black Diamond, crampones, piolets y chaquetas Patagonia.",
  alternates: { canonical: "https://montanismo.com/monta/resenas" },
  openGraph: {
    title: "Reseñas de Equipo de Montañismo 2026 — Análisis Completos",
    description:
      "Reseñas en profundidad de equipo técnico de montañismo probado en alta montaña: arneses Black Diamond, crampones, piolets y chaquetas Patagonia.",
    url: "https://montanismo.com/monta/resenas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reseñas Equipo Montañismo 2026 — Análisis Reales",
    description: "Probados en alta montaña: las reseñas más honestas de equipo técnico en español.",
  },
};

const reviews = [
  {
    slug: "arneses-black-diamond-solution",
    title: "Black Diamond Solution Guide Harness",
    subtitle: "Reseña completa · Arneses",
    excerpt: "Después de tres temporadas y más de 150 largos de cuerda, el Solution Guide sigue siendo nuestro arnés de referencia para escalada técnica y alpinismo moderado.",
    rating: 4.9,
    date: "Marzo 2026",
    badge: "Recomendado",
  },
  {
    slug: "crampones-black-diamond-sabretooth",
    title: "Black Diamond Sabretooth Pro Crampons",
    subtitle: "Reseña completa · Crampones",
    excerpt: "Los probamos en hielo compacto en Gavarnie y en nieve dura en la Barre des Écrins. El Sabretooth Pro sale bien parado de ambas pruebas, aunque con matices importantes.",
    rating: 4.8,
    date: "Febrero 2026",
    badge: "Elección del editor",
  },
  {
    slug: "chaquetas-patagonia-m10",
    title: "Patagonia M10 Storm Jacket",
    subtitle: "Reseña completa · Chaquetas técnicas",
    excerpt: "La llevamos a la arista NE del Bishorn en marzo, con -22°C de sensación térmica. El Gore-Tex Pro 3L no defraudó ni una sola vez. Pero hay algo que nadie menciona.",
    rating: 4.7,
    date: "Abril 2026",
    badge: "Bestseller",
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 1.2l1.8 3.7 4 .58-2.9 2.83.69 4L8 10.4l-3.59 1.9.69-4L2.2 5.48l4-.58z"
            fill={i < Math.floor(rating) ? "#f97316" : "#44403c"}
          />
        </svg>
      ))}
      <span className="text-xs font-semibold text-stone-200 ml-1">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function ResenasPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Reseñas</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl mb-14">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Reseñas</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-4">
            Equipo analizado<br />en detalle
          </h1>
          <p className="text-stone-400 leading-relaxed">
            Cada reseña incluye pruebas en condiciones reales de uso, pros y contras honestos, especificaciones técnicas completas y comparativas con la competencia directa.
          </p>
        </header>

        <div className="grid gap-6 max-w-3xl">
          {reviews.map((review) => (
            <article
              key={review.slug}
              className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-stone-600 transition-all monta-card-hover"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
                      {review.subtitle}
                    </p>
                    <h2 className="text-xl font-bold text-stone-100 leading-snug">
                      {review.title}
                    </h2>
                  </div>
                  {review.badge && (
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">
                      {review.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <Stars rating={review.rating} />
                  <span className="text-xs text-stone-500">{review.date}</span>
                </div>

                <p className="text-sm text-stone-400 leading-relaxed mb-5">{review.excerpt}</p>

                <Link
                  href={`/monta/resenas/${review.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Leer reseña completa
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 bg-stone-900/50 border border-stone-800 rounded-2xl p-8 max-w-3xl">
          <h2 className="text-lg font-bold text-stone-100 mb-2">¿Buscas algo concreto?</h2>
          <p className="text-sm text-stone-400 leading-relaxed mb-4">
            Tenemos análisis detallados en nuestras guías de categoría. Si no encuentras lo que buscas, escríbenos.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { href: "/monta/categorias/crampones", label: "Crampones" },
              { href: "/monta/categorias/piolets", label: "Piolets" },
              { href: "/monta/categorias/chaquetas", label: "Chaquetas" },
              { href: "/monta/categorias/arneses", label: "Arneses" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
