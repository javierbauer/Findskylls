import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProducts } from "./data/products";
import ProductCard from "./components/ProductCard";
import Newsletter from "./components/Newsletter";

export const metadata: Metadata = {
  title: "Montañismo.com — Mejor Equipo de Alpinismo 2026",
  description:
    "Las mejores reseñas y comparativas de equipo de montañismo en español. Arneses Black Diamond, crampones, piolets y chaquetas Patagonia testados en alta montaña. Guía completa 2026.",
  alternates: { canonical: "https://montanismo.com/monta" },
  openGraph: {
    title: "Montañismo.com — Mejor Equipo de Alpinismo 2026",
    description:
      "Reseñas honestas de equipo técnico de montañismo: arneses, crampones, piolets y chaquetas testados en alta montaña por escaladores reales.",
    type: "website",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Montañismo.com",
  url: "https://montanismo.com/monta",
  description: "Reseñas y comparativas de equipo técnico de montañismo en español.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://montanismo.com/monta/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const categories = [
  {
    href: "/monta/categorias/crampones",
    label: "Crampones",
    desc: "12 y 14 puntas para nieve y hielo",
    icon: "M4 18L8 8l2 4 3-5 3 5 2-4 4 10H4Z",
    count: "5 productos",
  },
  {
    href: "/monta/categorias/piolets",
    label: "Piolets",
    desc: "Clásicos y técnicos Black Diamond",
    icon: "M12 3v18M5 10l7-7 7 7",
    count: "2 productos",
  },
  {
    href: "/monta/categorias/chaquetas",
    label: "Chaquetas",
    desc: "Gore-Tex Pro Patagonia y MH",
    icon: "M8 3C6 3 4 5 4 7v10l8 4 8-4V7c0-2-2-4-4-4H8z",
    count: "4 productos",
  },
  {
    href: "/monta/categorias/arneses",
    label: "Arneses",
    desc: "Black Diamond Solution y Zone",
    icon: "M12 20v-8m0 0C9 12 6 9 6 6h12c0 3-3 6-6 6z",
    count: "2 productos",
  },
  {
    href: "/monta/categorias/mochilas",
    label: "Mochilas",
    desc: "Chalecos y mochilas técnicas",
    icon: "M9 3h6l2 3v14H7V6l2-3z M9 10h6",
    count: "1 producto",
  },
];

const stats = [
  { value: "15+", label: "años testando equipo en alta montaña" },
  { value: "247", label: "productos analizados a fondo" },
  { value: "3", label: "continentes donde hemos escalado" },
];

const testimonials = [
  {
    quote: "Por fin una web en español que sabe de lo que habla. Compré el Sabretooth Pro siguiendo su recomendación y lo usé en el Mont Blanc sin ningún problema.",
    name: "Marta G.",
    loc: "Zaragoza · Mont Blanc 2025",
  },
  {
    quote: "La reseña del arnés Solution Guide es la más completa que he leído. Incluso comparan el ajuste con guantes de alpinismo puestos.",
    name: "Pau F.",
    loc: "Barcelona · Escalador 10 años",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* ── Hero ── */}
      <section
        className="monta-hero-bg relative min-h-[92vh] flex flex-col justify-center pt-16 overflow-hidden"
        aria-label="Inicio"
      >
        {/* Mountain silhouette */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full opacity-30"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,200 L0,148 L80,90 L160,118 L260,50 L360,95 L460,38 L540,72 L620,20 L700,55 L780,10 L860,48 L940,18 L1020,60 L1100,28 L1180,68 L1260,35 L1340,75 L1440,30 L1440,200 Z"
            fill="#292524"
          />
          <path
            d="M770,10 L780,10 L810,40 L790,35 Z"
            fill="white"
            opacity="0.6"
          />
          <path
            d="M930,18 L940,18 L965,42 L945,38 Z"
            fill="white"
            opacity="0.5"
          />
          <path
            d="M450,38 L460,38 L482,62 L464,57 Z"
            fill="white"
            opacity="0.45"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-6">
              <span className="w-6 h-px bg-orange-400" aria-hidden="true" />
              Actualizado Abril 2026
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-stone-100 leading-[1.05] tracking-tight mb-6">
              El mejor equipo{" "}
              <span className="relative inline-block">
                de montañismo
                <span
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-500 rounded-full"
                  aria-hidden="true"
                />
              </span>
              <br />
              <span className="text-stone-400">en español.</span>
            </h1>

            <p className="text-lg sm:text-xl text-stone-400 leading-relaxed mb-8 max-w-xl">
              Arneses, crampones, piolets y chaquetas técnicas probadas en el Mont Blanc, los Pirineos
              y los Andes. No escribimos sobre equipo que no hemos usado.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/monta/blog/mejores-crampones-2026"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-7 py-4 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 text-[15px]"
              >
                Ver guía 2026
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/monta/resenas"
                className="inline-flex items-center gap-2 border border-stone-600 hover:border-orange-400 text-stone-200 hover:text-orange-400 font-semibold px-7 py-4 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 text-[15px]"
              >
                Ver reseñas
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 mt-10">
              {stats.map((s) => (
                <div key={s.value}>
                  <p className="text-3xl font-black text-stone-100 tabular-nums">{s.value}</p>
                  <p className="text-xs text-stone-500 mt-0.5 max-w-[120px] leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Brand trust bar ── */}
      <div className="border-y border-stone-800/60 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 shrink-0">
              Marcas que analizamos
            </p>
            {["Black Diamond", "Patagonia", "Mountain Hardwear", "REI Co-op", "Backcountry"].map((b) => (
              <span key={b} className="text-sm font-semibold text-stone-500 hover:text-stone-300 transition-colors">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured products ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" aria-labelledby="products-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-2">
              Selección 2026
            </p>
            <h2 id="products-heading" className="text-3xl sm:text-4xl font-black text-stone-100 leading-tight">
              Equipo que recomendamos
            </h2>
            <p className="text-stone-400 mt-2 text-sm max-w-md">
              Cada producto ha pasado al menos una temporada completa en nuestras manos antes de aparecer aquí.
            </p>
          </div>
          <Link
            href="/monta/resenas"
            className="text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors shrink-0 focus-visible:outline-none focus-visible:underline"
          >
            Ver todas las reseñas →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="bg-stone-900/30 border-y border-stone-800/60 py-16" aria-labelledby="categories-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="categories-heading" className="text-2xl font-black text-stone-100 mb-8 text-center">
            Explora por categoría
          </h2>
          <nav aria-label="Categorías de equipo" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group flex flex-col items-center text-center p-5 bg-stone-900 border border-stone-800 rounded-2xl hover:border-orange-500/50 hover:bg-stone-800/50 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center mb-3 group-hover:bg-orange-500/20 transition-colors">
                  <svg className="w-5 h-5 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d={cat.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-stone-200 group-hover:text-stone-100 transition-colors">
                  {cat.label}
                </span>
                <span className="text-xs text-stone-500 mt-1 leading-snug">{cat.desc}</span>
                <span className="text-[10px] text-stone-600 mt-2 font-medium">{cat.count}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* ── Featured blog post ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" aria-labelledby="blog-heading">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">
              Artículo de fondo
            </p>
            <h2 id="blog-heading" className="text-3xl sm:text-4xl font-black text-stone-100 leading-tight mb-4">
              Los 7 mejores crampones de 2026
            </h2>
            <p className="text-stone-400 leading-relaxed mb-4">
              Después de pasar tres semanas en el Oberland Bernés con siete pares distintos de crampones — desde el Contact Strap hasta el Snaggletooth Pro — tenemos respuestas claras sobre cuál es el mejor para cada tipo de escalada.
            </p>
            <p className="text-stone-400 leading-relaxed mb-6">
              Probamos en hielo compacto, nieve dura, mixto y terraza nevada. El resultado es la comparativa más honesta que encontrarás en internet en español.
            </p>
            <Link
              href="/monta/blog/mejores-crampones-2026"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors focus-visible:outline-none focus-visible:underline"
            >
              Leer la guía completa
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-stone-800 to-stone-950 flex items-center justify-center">
                <svg width="120" height="120" viewBox="0 0 80 80" fill="none" aria-hidden="true" className="opacity-20">
                  <path d="M10 65L28 25L40 45L55 30L70 65H10Z" fill="white" />
                  <path d="M49 30L55 20L61 30L55 27Z" fill="white" opacity="0.7" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-500/80 text-white">
                    Guía completa
                  </span>
                </div>
                <p className="text-sm font-semibold text-stone-200">
                  7 crampones · 3 semanas · Oberland Bernés
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why trust us ── */}
      <section className="bg-stone-900/30 border-y border-stone-800/60 py-16" aria-labelledby="trust-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="trust-heading" className="text-2xl font-black text-stone-100 mb-10 text-center">
            Por qué confiar en nosotros
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Testado en campo real",
                body: "Todo el equipo pasa al menos una temporada completa con nosotros. No hacemos reseñas de laboratorio.",
                icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
              },
              {
                title: "Sin equipo gratis a cambio",
                body: "Las marcas no nos envían material a cambio de reseñas favorables. Si lo compramos, lo decimos. Si no, también.",
                icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
              },
              {
                title: "Transparencia en afiliados",
                body: "Gestionamos enlaces de afiliado de Backcountry, Patagonia y REI. Las comisiones no afectan nuestras valoraciones.",
                icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center mt-0.5">
                  <svg className="w-5 h-5 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-stone-100 text-[15px] mb-1">{item.title}</h3>
                  <p className="text-sm text-stone-400 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading" className="text-2xl font-black text-stone-100 mb-8 text-center">
          Lo que dicen los lectores
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-6"
            >
              <svg className="w-6 h-5 text-orange-500/40 mb-4" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
                <path d="M0 20V12.5C0 5.5 4.5 1.5 13.5 0l1 2C10 3 8 5.5 8 8h4v12H0zm14 0V12.5C14 5.5 18.5 1.5 27.5 0l1 2C24 3 22 5.5 22 8h4v12H14z" />
              </svg>
              <blockquote>
                <p className="text-stone-300 text-sm leading-relaxed italic">{t.quote}</p>
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-stone-700 flex items-center justify-center text-stone-300 text-sm font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-200">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.loc}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <Newsletter />
      </section>
    </>
  );
}
