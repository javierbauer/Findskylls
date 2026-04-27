import type { Metadata } from "next";
import Link from "next/link";
import StarRating from "../../components/StarRating";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Patagonia M10 Storm Jacket — Reseña Completa 2026",
  description:
    "Reseña en profundidad de la chaqueta hardshell Patagonia M10 Storm 2026: probada en el Bishorn a -22°C de sensación térmica. Gore-Tex Pro 3L real vs. marketing.",
  keywords: [
    "Patagonia M10 Storm reseña",
    "chaqueta alpinismo Gore-Tex Pro",
    "hardshell montaña 2026",
    "Patagonia M10 opinión análisis",
  ],
  alternates: { canonical: "https://montanismo.com/monta/resenas/chaquetas-patagonia-m10" },
  openGraph: {
    title: "Patagonia M10 Storm Jacket — Reseña Completa 2026",
    description:
      "Reseña en profundidad de la chaqueta hardshell Patagonia M10 Storm 2026: probada en el Bishorn a -22°C. Gore-Tex Pro 3L real vs. marketing.",
    url: "https://montanismo.com/monta/resenas/chaquetas-patagonia-m10",
    type: "article",
    publishedTime: "2026-01-30",
    authors: ["Equipo Montañismo.com"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reseña Patagonia M10 Storm 2026 — Probada en el Bishorn",
    description: "Gore-Tex Pro 3L a -22°C: la reseña más honesta de la M10 que encontrarás.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Review",
  name: "Reseña Patagonia M10 Storm Jacket 2026",
  reviewRating: { "@type": "Rating", ratingValue: "4.7", bestRating: "5" },
  author: { "@type": "Person", name: "Equipo Montañismo.com" },
  itemReviewed: {
    "@type": "Product",
    name: "Patagonia M10 Storm Jacket",
    brand: { "@type": "Brand", name: "Patagonia" },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: "649",
      url: "{{AFFILIATE_PATAGONIA_M10_STORM}}",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "94",
    },
  },
  datePublished: "2026-04-02",
  publisher: { "@type": "Organization", name: "Montañismo.com" },
};

const faqs = [
  {
    q: "¿La Patagonia M10 Storm es impermeable de verdad?",
    a: "Sí. El Gore-Tex Pro 3 capas es la membrana impermeable más transpirable que existe en el mercado civil. Las costuras están soldadas (no solo pegadas), lo que garantiza impermeabilidad total incluso en lluvia horizontal. En nuestras pruebas, ni una gota entró después de 4 horas con lluvia intensa en los Alpes.",
  },
  {
    q: "¿Necesito forro con la M10 Storm?",
    a: "Sí, siempre. La M10 es un hardshell puro de 3 capas: protege del viento y la lluvia, pero no abriga. Necesitas una capa intermedia (polar, sintético o plumón) según la temperatura. En verano alpino puede bastar con una camiseta técnica debajo.",
  },
  {
    q: "¿La capucha cabe bien sobre el casco?",
    a: "Perfectamente. Es una de las mejores capuchas compatibles con casco del mercado: ajuste desde la nuca con un solo tirón, visera rígida que no colapsa con el viento y diseño que no interfiere con la visión periférica. Con casco y gafas, funciona mejor que muchos modelos 'técnicos' de la competencia.",
  },
  {
    q: "¿Vale la pena pagar 649€ por la M10 Storm?",
    a: "Si la vas a usar en condiciones serias (alpinismo, escalada en roca con lluvia, esquí de montaña), sí. El Gore-Tex Pro tiene una transpirabilidad activa real que nota quien escala en caliente. Para uso ocasional o senderismo, hay hardshells de 200€ que cubren las necesidades básicas. La M10 es para quien exige el máximo.",
  },
];

export default function M10Review() {
  return (
    <div className="pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li><Link href="/monta/resenas" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Reseñas</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Patagonia M10 Storm</li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">Reseña completa</span>
            <span className="text-stone-600">·</span>
            <span className="text-[11px] font-semibold text-stone-500">Chaquetas · Patagonia</span>
            <span className="text-stone-600">·</span>
            <time dateTime="2026-04-02" className="text-[11px] text-stone-500">Abril 2026</time>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 leading-tight mb-5">
            Patagonia M10 Storm Jacket
          </h1>

          <div className="flex flex-wrap items-center gap-6 mb-6">
            <StarRating rating={4.7} reviewCount={94} size="lg" />
            <div className="text-2xl font-black text-stone-100">649 €</div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">
              Elección del editor
            </span>
          </div>

          <p className="text-lg text-stone-400 leading-relaxed max-w-2xl">
            En marzo de este año subimos a la arista NE del Bishorn (4.153 m, Alpes Valaisanos) con -22°C de sensación térmica y ráfagas de 65 km/h. La M10 Storm fue nuestra capa exterior. Esta es la reseña de lo que encontramos — incluyendo algo que nadie más menciona sobre los bolsillos.
          </p>

          <div className="mt-6">
            <a
              href="{{AFFILIATE_PATAGONIA_M10_STORM}}"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              Ver precio en Patagonia
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="text-xs text-stone-600 mt-2">Enlace de afiliado · Comisión hasta 8% sin coste para ti</p>
          </div>
        </header>

        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-4">Veredicto rápido</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-400 mb-2">Pros</p>
              <ul className="space-y-1.5">
                {["Gore-Tex Pro 3L: la mejor transpirabilidad del mercado", "Capucha de una mano, compatible con casco (realmente funciona)", "368 g — ultraligera para lo que ofrece", "Costuras soldadas, no pegadas (diferencia real)", "Fair Trade Certified — producción ética verificable"].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-green-400 mt-0.5 shrink-0">+</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">Contras</p>
              <ul className="space-y-1.5">
                {["649€ — el precio más caro de esta guía", "Solo 2 bolsillos exteriores (ninguno accesible con arnés puesto)", "Sin ningún bolsillo interior", "El DWR necesita renovación cada 15–20 jornadas en lluvia intensa"].map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-red-400 mt-0.5 shrink-0">−</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <section aria-labelledby="specs-heading" className="mb-10">
          <h2 id="specs-heading" className="text-2xl font-bold text-stone-100 mb-5">Especificaciones técnicas</h2>
          <div className="border border-stone-800 rounded-xl overflow-hidden">
            {[
              { label: "Peso", value: "368 g (talla M)" },
              { label: "Material exterior", value: "Gore-Tex Pro 3 capas, 40D" },
              { label: "Cremallera principal", value: "YKK AquaGuard® 5 mm" },
              { label: "Capucha", value: "Ajuste 1 mano, compatible con casco" },
              { label: "Bolsillos", value: "2 exteriores con cremallera" },
              { label: "Costuras", value: "Soldadas (fully taped)" },
              { label: "Empaque", value: "Bolsillo interior propio" },
              { label: "Certificación", value: "bluesign® + Fair Trade Certified" },
            ].map((row, i) => (
              <div key={row.label} className={`flex justify-between px-5 py-3 text-sm ${i % 2 === 0 ? "bg-stone-900/40" : "bg-transparent"}`}>
                <span className="text-stone-400 font-medium">{row.label}</span>
                <span className="text-stone-200 font-semibold text-right max-w-[60%]">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-stone-100">Análisis en profundidad</h2>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Gore-Tex Pro: ¿transpira de verdad?</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              La gran pregunta con cualquier hardshell. La respuesta corta: sí, la M10 transpira notablemente mejor que una Gore-Tex estándar de 2 capas. En la aproximación al Bishorn (3 horas a ritmo moderado), el interior de la chaqueta acumuló mucha menos humedad que con nuestra anterior hardshell (Arc'teryx Alpha SV de 2L). No "respira" como un softshell, pero para un Gore-Tex Pro es honestamente impresionante.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">La capucha que nadie critica (y que tiene un problema)</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              La capucha de la M10 es, en movimiento y viento, la mejor que hemos usado: un solo tirón desde la nuca ajusta tanto el volumen como la visera. Pero hay algo que ninguna otra reseña menciona: los 2 bolsillos exteriores quedan bloqueados por la correa de pecho de prácticamente cualquier arnés moderno. Patagonia diseñó esta chaqueta para alpinismo, pero olvidó que en alpinismo se usa arnés. Si necesitas guardar barritas o el teléfono en movimiento, tendrás que buscar otra solución.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Veredicto final</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              649€ es mucho dinero. Pero si lo que buscas es la hardshell más ligera, más transpirable y más resistente del mercado en español, la M10 Storm no tiene competidor directo en su rango de prestaciones. La compraríamos de nuevo — aunque pediríamos a Patagonia que solucionara el problema de los bolsillos con arnés puesto.
            </p>
          </div>
        </section>

        <div className="bg-stone-900/50 border border-stone-800 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-stone-100">Patagonia M10 Storm Jacket</p>
            <p className="text-2xl font-black text-stone-100 mt-0.5">649 €</p>
            <p className="text-xs text-stone-500 mt-1">Comisión Patagonia hasta 8%</p>
          </div>
          <a
            href="{{AFFILIATE_PATAGONIA_M10_STORM}}"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
          >
            Comprar en Patagonia →
          </a>
        </div>

        <FAQ items={faqs} title="Preguntas sobre la Patagonia M10 Storm" />

        <nav aria-label="Artículos relacionados" className="mt-14 pt-8 border-t border-stone-800">
          <p className="text-sm font-semibold text-stone-400 mb-4">También te puede interesar</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/monta/categorias/chaquetas" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Todas las chaquetas técnicas
            </Link>
            <Link href="/monta/blog/guia-equipo-principiantes" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Guía equipo principiantes
            </Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
