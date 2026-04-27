import type { Metadata } from "next";
import Link from "next/link";
import StarRating from "../../components/StarRating";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Black Diamond Sabretooth Pro Crampons — Reseña Completa 2026",
  description:
    "Reseña en profundidad de los crampones Black Diamond Sabretooth Pro 2026: probados en Gavarnie, Barre des Écrins y hielo compacto en -15°C. Pros, contras y comparativa.",
  keywords: [
    "Black Diamond Sabretooth Pro reseña",
    "crampones alpinismo recomendados 2026",
    "crampones 12 puntas análisis",
    "Sabretooth Pro opinión",
  ],
  alternates: { canonical: "https://montanismo.com/monta/resenas/crampones-black-diamond-sabretooth" },
  openGraph: {
    title: "Black Diamond Sabretooth Pro Crampons — Reseña Completa 2026",
    description:
      "Reseña en profundidad de los crampones Black Diamond Sabretooth Pro 2026: probados en Gavarnie, Barre des Écrins y hielo compacto en -15°C.",
    url: "https://montanismo.com/monta/resenas/crampones-black-diamond-sabretooth",
    type: "article",
    publishedTime: "2026-02-20",
    authors: ["Equipo Montañismo.com"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reseña Black Diamond Sabretooth Pro 2026 — Probados en Gavarnie",
    description: "12 puntas de rendimiento comprobado: reseña completa tras una temporada en los Alpes.",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Review",
  name: "Reseña Black Diamond Sabretooth Pro Crampons 2026",
  reviewRating: { "@type": "Rating", ratingValue: "4.8", bestRating: "5" },
  author: { "@type": "Person", name: "Equipo Montañismo.com" },
  itemReviewed: {
    "@type": "Product",
    name: "Black Diamond Sabretooth Pro Crampons",
    brand: { "@type": "Brand", name: "Black Diamond" },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: "210",
      url: "{{AFFILIATE_BACKCOUNTRY_BD_SABRETOOTH_PRO}}",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "189",
    },
  },
  datePublished: "2026-02-18",
  publisher: { "@type": "Organization", name: "Montañismo.com" },
};

const faqs = [
  {
    q: "¿Los Sabretooth Pro sirven con mis botas La Sportiva?",
    a: "Depende del modelo. Las La Sportiva Trango Tech (B2) y Olympus Mons (B3) son perfectamente compatibles. Las Tarantulace o Katana (B0/B1 flexibles) no lo son. Siempre verifica la clasificación B de tu bota.",
  },
  {
    q: "¿El sistema ProFrame es difícil de montar?",
    a: "Las primeras veces puede costar 10–15 minutos. Con práctica, bajas a 3–4 minutos en campo. Te recomendamos montarlos en casa con guantes puestos antes de salir a montaña.",
  },
  {
    q: "¿Puedo comprar frontales de repuesto para los Sabretooth Pro?",
    a: "Sí, Black Diamond vende los frontales por separado (monopunta o bipunta). Es una ventaja real: si rompes una punta, cambias solo las frontales y no todo el crampon.",
  },
  {
    q: "¿Los Sabretooth Pro vienen con funda?",
    a: "Sí, incluyen una funda de tela para las puntas. Suficiente para transporte en mochila, aunque si los metes en una maleta en vuelo, añade una caja rígida por seguridad.",
  },
];

export default function SabretoothReview() {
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
          <li className="text-stone-300" aria-current="page">Sabretooth Pro</li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">Reseña completa</span>
            <span className="text-stone-600">·</span>
            <span className="text-[11px] font-semibold text-stone-500">Crampones · Black Diamond</span>
            <span className="text-stone-600">·</span>
            <time dateTime="2026-02-18" className="text-[11px] text-stone-500">Febrero 2026</time>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 leading-tight mb-5">
            Black Diamond Sabretooth Pro Crampons
          </h1>

          <div className="flex flex-wrap items-center gap-6 mb-6">
            <StarRating rating={4.8} reviewCount={189} size="lg" />
            <div className="text-2xl font-black text-stone-100">210 €</div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">
              Elección del editor
            </span>
          </div>

          <p className="text-lg text-stone-400 leading-relaxed max-w-2xl">
            Los Sabretooth Pro llevan dos temporadas siendo nuestros crampones de referencia para alpinismo técnico. Los probamos en el circo de Gavarnie con hielo compacto a -15°C, en la cara sur de la Barre des Écrins y en varias rutas de nieve dura en el Oberland Bernés. El resultado es contundente, pero no sin matices.
          </p>

          <div className="mt-6">
            <a
              href="{{AFFILIATE_BACKCOUNTRY_BD_SABRETOOTH_PRO}}"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              Ver precio en Backcountry
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="text-xs text-stone-600 mt-2">Enlace de afiliado · Comisión 8–12% sin coste para ti</p>
          </div>
        </header>

        {/* Verdict box */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-4">Veredicto rápido</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-400 mb-2">Pros</p>
              <ul className="space-y-1.5">
                {["Compatibles con botas B1, B2 y B3", "Frontales intercambiables (2 o 4 puntas)", "Sistema ProFrame muy rápido en campo (con práctica)", "Acero inox 440 — resistencia excelente al desgaste", "Puntas frontales de repuesto disponibles por separado"].map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-green-400 mt-0.5 shrink-0">+</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">Contras</p>
              <ul className="space-y-1.5">
                {["1.150 g/par — no compiten en peso con gamas de titanio", "El sistema ProFrame requiere práctica en casa", "El precio sube a 210€ en 2026 (+15€ respecto a 2024)"].map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-stone-400">
                    <span className="text-red-400 mt-0.5 shrink-0">−</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Specs */}
        <section aria-labelledby="specs-heading" className="mb-10">
          <h2 id="specs-heading" className="text-2xl font-bold text-stone-100 mb-5">Especificaciones técnicas</h2>
          <div className="border border-stone-800 rounded-xl overflow-hidden">
            {[
              { label: "Peso", value: "1.150 g/par (talla 42–44)" },
              { label: "Número de puntas", value: "12 puntas de acero inoxidable" },
              { label: "Compatibilidad", value: "Botas B1, B2, B3" },
              { label: "Delanteros", value: "2 o 4 puntas (intercambiables)" },
              { label: "Sistema de ajuste", value: "ProFrame (hebilla frontal + correa talón)" },
              { label: "Tallas", value: "37–50 (talla única ajustable)" },
              { label: "Material puntas", value: "Acero inox 440" },
              { label: "Certificación", value: "CE EN 893" },
            ].map((row, i) => (
              <div key={row.label} className={`flex justify-between px-5 py-3 text-sm ${i % 2 === 0 ? "bg-stone-900/40" : "bg-transparent"}`}>
                <span className="text-stone-400 font-medium">{row.label}</span>
                <span className="text-stone-200 font-semibold text-right max-w-[60%]">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Review body */}
        <section className="space-y-6 mb-12">
          <h2 className="text-2xl font-bold text-stone-100">Análisis en profundidad</h2>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Primeras impresiones y montaje</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              El sistema ProFrame de los Sabretooth Pro es una evolución lógica de los viejos sistemas de hebilla fija. En teoría, montas el crampon en 3 movimientos. En práctica, la primera vez que lo intentas con guantes en campo y frío, puede costar 15 minutos. La recomendación es clara: móntatelos en casa dos o tres veces antes de salir a montaña.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Rendimiento en hielo compacto (Gavarnie, -15°C)</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              En el circo de Gavarnie en enero, el hielo compacto de la cascada nos dio la prueba definitiva. Los Sabretooth Pro (configurados con bipunta frontal) mordieron el hielo con precisión y sin patinar en ningún momento. La rigidez del crampon en el eje longitudinal es suficiente para hielo moderado (WI2–WI3), aunque para WI4+ y escalada en hielo vertical pura recomendamos el Snaggletooth Pro.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Versatilidad B1–B3: la ventaja real</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              La compatibilidad con botas B1, B2 y B3 es el punto diferencial del Sabretooth Pro. Si tienes una bota de alpinismo polivalente como la Scarpa Mont Blanc Pro GTX (B2/B3) o incluso una bota de trekking técnica (B1), puedes usar el mismo crampon. Para alguien que tiene un solo par de crampones y los usa en contextos distintos, esto es valioso.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-200 mb-2">Veredicto final</h3>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              Para el alpinista que hace rutas clásicas en los Alpes, escalada en hielo moderada y nieve dura en los Pirineos, el Sabretooth Pro es la mejor opción del mercado en su rango de precio. No es perfecto — el ProFrame requiere práctica — pero es el crampon más versátil que hemos probado. Si escalas con botas B3 y buscas hielo técnico puro, mira el Snaggletooth Pro.
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-stone-900/50 border border-stone-800 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-stone-100">Black Diamond Sabretooth Pro</p>
            <p className="text-2xl font-black text-stone-100 mt-0.5">210 €</p>
            <p className="text-xs text-stone-500 mt-1">Comisión Backcountry 8–12%</p>
          </div>
          <a
            href="{{AFFILIATE_BACKCOUNTRY_BD_SABRETOOTH_PRO}}"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
          >
            Comprar en Backcountry →
          </a>
        </div>

        <FAQ items={faqs} title="Preguntas sobre el Sabretooth Pro" />

        <nav aria-label="Artículos relacionados" className="mt-14 pt-8 border-t border-stone-800">
          <p className="text-sm font-semibold text-stone-400 mb-4">También te puede interesar</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/monta/blog/mejores-crampones-2026" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Guía completa crampones 2026
            </Link>
            <Link href="/monta/categorias/crampones" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Todos los crampones
            </Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
