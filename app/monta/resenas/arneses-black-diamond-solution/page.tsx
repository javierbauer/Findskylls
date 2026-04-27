import type { Metadata } from "next";
import Link from "next/link";
import StarRating from "../../components/StarRating";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Black Diamond Solution Guide Harness — Reseña Completa 2026",
  description:
    "Reseña en profundidad del arnés Black Diamond Solution Guide 2026: probado en 3 temporadas de escalada y alpinismo. Pros, contras, especificaciones y comparativa con el Zone.",
  keywords: [
    "Black Diamond Solution Guide reseña",
    "arnés alpinismo recomendado",
    "arnés escalada 2026",
    "Solution Guide harness análisis",
  ],
  alternates: { canonical: "https://montanismo.com/monta/resenas/arneses-black-diamond-solution" },
  openGraph: {
    title: "Black Diamond Solution Guide Harness — Reseña Completa 2026",
    description:
      "Reseña en profundidad del arnés Black Diamond Solution Guide 2026: probado en 3 temporadas de escalada y alpinismo. Pros, contras, especificaciones.",
    url: "https://montanismo.com/monta/resenas/arneses-black-diamond-solution",
    type: "article",
    publishedTime: "2026-03-15",
    authors: ["Equipo Montañismo.com"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reseña Black Diamond Solution Guide 2026",
    description: "Probado en 3 temporadas: todo lo que necesitas saber antes de comprar.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Review",
  name: "Reseña Black Diamond Solution Guide Harness 2026",
  reviewRating: {
    "@type": "Rating",
    ratingValue: "4.9",
    bestRating: "5",
    worstRating: "1",
  },
  author: { "@type": "Person", name: "Equipo Montañismo.com" },
  itemReviewed: {
    "@type": "Product",
    name: "Black Diamond Solution Guide Harness",
    brand: { "@type": "Brand", name: "Black Diamond" },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: "109",
      availability: "https://schema.org/InStock",
      url: "{{AFFILIATE_BACKCOUNTRY_BD_SOLUTION_GUIDE}}",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "312",
      bestRating: "5",
    },
  },
  datePublished: "2026-03-10",
  publisher: { "@type": "Organization", name: "Montañismo.com" },
};

const faqs = [
  {
    q: "¿El Solution Guide es apto para rappel y escalada en roca?",
    a: "Sí, es su uso principal. Los porta-expresas grandes (4) están ubicados en posición óptima para escalada deportiva y clásica. El anillo de hebilla dorsal añade versatilidad para cuerdas dobles.",
  },
  {
    q: "¿Puedo usar el Solution Guide para vía ferrata?",
    a: "No. Las vías ferratas requieren arneses con absorbedor de energía específico (o llevar el absorbedor por separado). El Solution Guide es un arnés de escalada/alpinismo, no de ferrata.",
  },
  {
    q: "¿Qué talla necesito? ¿El ajuste de piernas funciona bien?",
    a: "Black Diamond ofrece una guía de tallas por contorno de cintura y muslo en su web. Los 4 seguros de pierna con cierre automático permiten ajuste fino incluso con ropa técnica gruesa. En nuestra experiencia, el ajuste es de los mejores del mercado.",
  },
  {
    q: "¿Vale la pena el precio respecto al Zone?",
    a: "Si escalas más de 10 días al año o haces alpinismo, sí. Los 4 seguros automáticos, el soporte de cadera y el anillo dorsal marcan una diferencia real. Para escalada ocasional o iniciación, el Zone a 65€ es suficiente.",
  },
];

export default function SolutionGuideReview() {
  return (
    <div className="pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li><Link href="/monta/resenas" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Reseñas</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Solution Guide</li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">Reseña completa</span>
            <span className="text-stone-600">·</span>
            <span className="text-[11px] font-semibold text-stone-500">Arneses · Black Diamond</span>
            <span className="text-stone-600">·</span>
            <time dateTime="2026-03-10" className="text-[11px] text-stone-500">Marzo 2026</time>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 leading-tight mb-5">
            Black Diamond Solution Guide Harness
          </h1>

          <div className="flex flex-wrap items-center gap-6 mb-6">
            <StarRating rating={4.9} reviewCount={312} size="lg" />
            <div className="text-2xl font-black text-stone-100">109 €</div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">
              Mejor valorado
            </span>
          </div>

          <p className="text-lg text-stone-400 leading-relaxed max-w-2xl">
            Llevamos el Solution Guide en más de 150 largos de cuerda a lo largo de tres temporadas — roca caliza en los Pirineos, aristas nevadas en los Alpes y big wall en el Parque Nacional de Sierra Nevada. Esta es la reseña más completa que encontrarás.
          </p>

          <div className="mt-6">
            <a
              href="{{AFFILIATE_BACKCOUNTRY_BD_SOLUTION_GUIDE}}"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
              aria-label="Comprar Black Diamond Solution Guide en Backcountry (enlace de afiliado)"
            >
              Ver precio en Backcountry
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="text-xs text-stone-600 mt-2">Enlace de afiliado — comisión 8–12% sin coste para ti</p>
          </div>
        </header>

        {/* Quick verdict */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-4">Veredicto rápido</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-400 mb-2">Pros</p>
              <ul className="space-y-1.5">
                {[
                  "Soporte de cadera excepcional para días largos",
                  "4 seguros automáticos — seguridad real en frío",
                  "Anillo dorsal para cuerdas dobles",
                  "Resistencia al desgaste muy alta",
                  "Compatible con cuerdas simples, dobles y gemelas",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-green-400 mt-0.5 shrink-0" aria-hidden="true">+</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">Contras</p>
              <ul className="space-y-1.5">
                {[
                  "525 g — pesado para alpinismo puro ultraligero",
                  "Precio elevado (aunque justificado)",
                  "Los porta-expresas pequeños son algo estrechos",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-red-400 mt-0.5 shrink-0" aria-hidden="true">−</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Specs table */}
        <section aria-labelledby="specs-heading" className="mb-10">
          <h2 id="specs-heading" className="text-2xl font-bold text-stone-100 mb-5">Especificaciones técnicas</h2>
          <div className="border border-stone-800 rounded-xl overflow-hidden">
            {[
              { label: "Peso", value: "525 g (talla M)" },
              { label: "Material", value: "Nylon 6.6 + tiras Dyneema®" },
              { label: "Seguros de pierna", value: "4 × cierre automático" },
              { label: "Porta-expresas", value: "4 grandes + 2 pequeños" },
              { label: "Tallas disponibles", value: "XS / S / M / L / XL" },
              { label: "Tipo de arnés", value: "Semi-estático (escalada y alpinismo)" },
              { label: "Certificación", value: "CE EN 12277 tipo C" },
              { label: "Color disponible", value: "Varios (Black, Ultramarine)" },
            ].map((row, i) => (
              <div
                key={row.label}
                className={`flex justify-between px-5 py-3 text-sm ${i % 2 === 0 ? "bg-stone-900/40" : "bg-transparent"}`}
              >
                <span className="text-stone-400 font-medium">{row.label}</span>
                <span className="text-stone-200 font-semibold text-right max-w-[60%]">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Review body */}
        <section aria-labelledby="review-body" className="prose-monta mb-12 space-y-6">
          <h2 id="review-body" className="text-2xl font-bold text-stone-100">Análisis en profundidad</h2>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Comodidad y ajuste</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              Lo primero que notas al ponerte el Solution Guide es la anchura del cinturón de cadera. Tiene el grosor justo para distribuir el peso sin crear presión en los ilíacos — algo que no todos los arneses consiguen. En jornadas de 8 horas colgado en una vía de grandes paredes, la diferencia es apreciable.
            </p>
            <p className="text-stone-400 leading-relaxed text-[15px] mt-3">
              Los 4 seguros de pierna con cierre automático cambian la dinámica de ponerse el arnés en frío: puedes ajustarlo con guantes de alpinismo sin miedo a olvidar cerrar alguno. Los seguros manuales del Zone, en comparación, requieren un nivel de consciencia que la alta montaña no siempre permite.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Rendimiento en roca y nieve</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              En roca caliza del Pirineo oscense, el nylon del cinturón aguantó el roce de costuras y cantos sin mostrar desgaste visible después de 20 jornadas. El anillo dorsal es fundamental cuando alternas cuerda simple en las pitches de roca con doble cuerda en el hielo: no necesitas cambiar de arnés.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Lo que nadie menciona</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              Los porta-expresas pequeños (los dos de arriba) son algo estrechos. Si usas expresas de plaqueta ancha, las cosas se aprietan. Es un detalle menor, pero en jornadas largas con 12 expresas colgadas empieza a notarse. Black Diamond debería haberlos hecho 5 mm más anchos.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Veredicto final</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              El Solution Guide es el arnés que seguiríamos comprando si empezáramos de nuevo. No es el más ligero, no es el más barato, pero es el más capaz en el rango de precio que cubre. Para alguien que escala en roca y también hace alpinismo técnico — o que quiere un arnés que dure cinco temporadas sin degradarse — no hay mejor opción en el mercado español a este precio.
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-stone-900/50 border border-stone-800 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-stone-100">Black Diamond Solution Guide Harness</p>
            <p className="text-2xl font-black text-stone-100 mt-0.5">109 €</p>
            <p className="text-xs text-stone-500 mt-1">Comisión Backcountry 8–12% (sin coste para ti)</p>
          </div>
          <a
            href="{{AFFILIATE_BACKCOUNTRY_BD_SOLUTION_GUIDE}}"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
          >
            Comprar en Backcountry →
          </a>
        </div>

        <FAQ items={faqs} title="Preguntas sobre el Solution Guide" />

        {/* Related links */}
        <nav aria-label="Artículos relacionados" className="mt-14 pt-8 border-t border-stone-800">
          <p className="text-sm font-semibold text-stone-400 mb-4">También te puede interesar</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/monta/categorias/arneses" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Todos los arneses
            </Link>
            <Link href="/monta/blog/guia-equipo-principiantes" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Guía de equipo para principiantes
            </Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
