import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Guía de Equipo de Montañismo para Principiantes 2026 — Qué Comprar y Qué No",
  description:
    "Todo lo que necesita saber un principiante sobre equipo de montañismo: qué es imprescindible, qué puede esperar, cómo elegir arnés, crampones y chaqueta técnica sin gastar de más.",
  keywords: [
    "equipo montañismo principiantes",
    "guía alpinismo principiantes",
    "qué equipo necesito para montañismo",
    "primer equipo alpinismo",
    "equipo montaña básico",
  ],
  alternates: { canonical: "https://montanismo.com/monta/blog/guia-equipo-principiantes" },
  openGraph: {
    title: "Guía de Equipo de Montañismo para Principiantes 2026",
    description:
      "Todo lo que necesita saber un principiante: qué es imprescindible, qué puede esperar, cómo elegir arnés, crampones y chaqueta sin gastar de más.",
    url: "https://montanismo.com/monta/blog/guia-equipo-principiantes",
    type: "article",
    publishedTime: "2026-03-10",
    modifiedTime: "2026-04-15",
    authors: ["Equipo Montañismo.com"],
    section: "Guías",
    tags: ["principiantes", "equipo montañismo", "alpinismo", "guía compra"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guía Equipo Montañismo Principiantes 2026 — Qué Comprar y Qué No",
    description: "La guía honesta para quien empieza en el alpinismo: ahorra dinero sin comprometer seguridad.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Guía completa de equipo de montañismo para principiantes 2026",
  datePublished: "2026-03-10",
  dateModified: "2026-04-15",
  author: { "@type": "Person", name: "Equipo Montañismo.com" },
  publisher: { "@type": "Organization", name: "Montañismo.com" },
  description: "Todo lo que necesita saber un principiante para comprar su primer equipo técnico de montañismo.",
};

const faqs = [
  {
    q: "¿Cuánto cuesta equiparse básico para empezar en el alpinismo?",
    a: "Un equipo básico completo (crampones + piolet + arnés + casco + cuerda) cuesta entre 400 y 700 €. Puedes empezar con equipo de segunda mano en buen estado para reducir el presupuesto inicial. La chaqueta técnica puedes aplazarla si tienes una softshell decente.",
  },
  {
    q: "¿Qué debo comprar primero?",
    a: "Por orden de prioridad: casco (imprescindible desde el primer día), crampones (para cualquier ruta con nieve dura), piolet (compañero obligatorio de los crampones) y arnés (para rutas con secciones de roca o glaciar encordado). La chaqueta técnica puede esperar.",
  },
  {
    q: "¿Es mejor comprar el equipo en tienda física o online?",
    a: "Para el arnés, te recomendamos probarlo en tienda (la comodidad del ajuste es personal). Para crampones y piolets, si conoces tu talla de bota y la longitud de piolet que necesitas, comprar online es perfectamente válido y suele ser más económico.",
  },
  {
    q: "¿Puedo hacer mis primeras rutas con raquetas en vez de crampones?",
    a: "Las raquetas y los crampones cubren terrenos distintos. Las raquetas son para nieve profunda y suave; los crampones para nieve dura, glaciares y hielo. En el alpinismo clásico, necesitas crampones. Para rutas de invierno con nieve blanda, las raquetas pueden ser la herramienta correcta.",
  },
  {
    q: "¿Cuándo debo contratar un guía de alta montaña?",
    a: "Para tus primeras rutas técnicas (glaciar, nieve dura >35°, crampones y piolet), siempre. Un guía IFMGA no solo te mantiene seguro: te enseña técnicas que tardarías años en aprender solo. La inversión (150–300€ por jornada) se amortiza rápido en seguridad y progresión.",
  },
];

export default function GuiaPrincipiantes() {
  return (
    <div className="pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li><Link href="/monta/blog" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Blog</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Guía principiantes</li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">Guía de compra</span>
            <span className="text-stone-600">·</span>
            <time dateTime="2026-03-10" className="text-[11px] text-stone-500">10 de Marzo, 2026</time>
            <span className="text-stone-600">·</span>
            <span className="text-[11px] text-stone-500">15 min de lectura</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 leading-tight mb-5">
            Guía completa de equipo<br />para principiantes 2026
          </h1>
          <p className="text-lg text-stone-400 leading-relaxed">
            Todo lo que necesitas saber antes de comprar tu primer equipo técnico de montañismo: qué es imprescindible desde el primer día, qué puede esperar, y cómo no gastar 2.000€ de más.
          </p>
        </header>

        {/* TOC */}
        <nav aria-label="Tabla de contenidos" className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-10">
          <p className="text-sm font-bold text-stone-200 mb-4">En este artículo:</p>
          <ol className="space-y-2">
            {[
              { id: "#antes", text: "Antes de comprar nada" },
              { id: "#imprescindible", text: "El equipo imprescindible" },
              { id: "#presupuesto", text: "Presupuesto orientativo" },
              { id: "#marcas", text: "Las marcas que recomendamos" },
              { id: "#errores", text: "Los 5 errores más comunes" },
              { id: "#faq", text: "Preguntas frecuentes" },
            ].map((item) => (
              <li key={item.id}>
                <a href={item.id} className="text-sm text-stone-400 hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:text-orange-400">
                  → {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-12">
          {/* Before buying */}
          <section id="antes" aria-labelledby="antes-heading">
            <h2 id="antes-heading" className="text-2xl font-bold text-stone-100 mb-4">Antes de comprar nada</h2>
            <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
              El error más común que vemos en principiantes es comprar equipo antes de saber qué tipo de montañismo van a practicar. Un alpinista de rutas clásicas en los Pirineos necesita un equipo muy distinto al que escala vías ferrata o hace trekking de alta montaña.
            </p>
            <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
              Antes de abrir la cartera, hazte estas preguntas:
            </p>
            <ul className="space-y-3 mb-4">
              {[
                "¿Voy a ir a glaciares? (Si es sí, necesitas crampones y piolet desde el día 1)",
                "¿Quiero escalar roca técnica? (Arnés, cuerda, casco, material de escalada)",
                "¿Haré rutas de invierno con nieve dura? (Crampones, piolet, ropa adecuada)",
                "¿Mi objetivo son las vías ferrata? (Arnés específico, casco, kit de vía ferrata)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] text-stone-400">
                  <span className="text-orange-500 mt-0.5 shrink-0" aria-hidden="true">→</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="bg-stone-800/50 border border-stone-700 rounded-xl p-5">
              <p className="text-sm font-semibold text-stone-200 mb-1">Consejo fundamental</p>
              <p className="text-sm text-stone-400 leading-relaxed">
                Haz tus primeras jornadas técnicas con un guía IFMGA antes de comprar equipo propio. Aprenderás qué necesitas de verdad, probarás el equipo del guía y ahorrarás dinero en compras innecesarias.
              </p>
            </div>
          </section>

          {/* Essential gear */}
          <section id="imprescindible" aria-labelledby="imprescindible-heading">
            <h2 id="imprescindible-heading" className="text-2xl font-bold text-stone-100 mb-6">El equipo imprescindible</h2>
            <div className="space-y-8">
              {[
                {
                  n: "01",
                  title: "Casco",
                  from: "desde 60 €",
                  why: "No hay excusa para escalar sin casco. Los rockfall (caída de piedras) son el principal accidente en alta montaña. Un casco básico de ABS cuesta menos que una consulta de urgencias.",
                  rec: "Black Diamond Half Dome o Petzl Meteor",
                },
                {
                  n: "02",
                  title: "Crampones",
                  from: "desde 160 €",
                  why: "Para cualquier ruta con nieve dura, glaciar o hielo. Empieza con el Contact Strap si tus botas son de trekking, o con el Sabretooth Pro si tienes botas de alpinismo.",
                  rec: "Black Diamond Contact Strap (iniciación) o Sabretooth Pro (alpinismo)",
                  linkHref: "/monta/categorias/crampones",
                  linkText: "Ver crampones →",
                },
                {
                  n: "03",
                  title: "Piolet",
                  from: "desde 90 €",
                  why: "El piolet va junto a los crampones. Para rutas nevadas y alpinismo clásico, el Raven Pro de 55–60 cm es la elección más popular. Para iniciación absoluta, el Raven más barato es suficiente.",
                  rec: "Black Diamond Raven (iniciación) o Raven Pro (alpinismo)",
                  linkHref: "/monta/categorias/piolets",
                  linkText: "Ver piolets →",
                },
                {
                  n: "04",
                  title: "Arnés",
                  from: "desde 65 €",
                  why: "Para rutas de glaciar encordado, escalada en roca o vías ferrata. El Zone es suficiente para iniciación. El Solution Guide si planeas escalar con regularidad.",
                  rec: "Black Diamond Zone (iniciación) o Solution Guide (escalada seria)",
                  linkHref: "/monta/categorias/arneses",
                  linkText: "Ver arneses →",
                },
                {
                  n: "05",
                  title: "Ropa técnica",
                  from: "desde 100 €",
                  why: "El sistema de tres capas: base transpirante, intermedia cálida (polar o sintético), exterior cortaviento/impermeable. No hace falta gastar 650€ en una Patagonia M10 para empezar.",
                  rec: "Softshell de calidad + polar + base Merino para tus primeras temporadas",
                  linkHref: "/monta/categorias/chaquetas",
                  linkText: "Ver chaquetas →",
                },
              ].map((item) => (
                <div key={item.n} className="flex gap-5">
                  <div className="shrink-0 text-3xl font-black text-stone-700 tabular-nums leading-none mt-0.5">
                    {item.n}
                  </div>
                  <div>
                    <h3 className="font-black text-stone-100 text-lg mb-1">{item.title}
                      <span className="ml-3 text-sm font-normal text-stone-500">{item.from}</span>
                    </h3>
                    <p className="text-[15px] text-stone-400 leading-relaxed mb-2">{item.why}</p>
                    <p className="text-sm font-semibold text-orange-400 mb-2">→ {item.rec}</p>
                    {item.linkHref && (
                      <Link href={item.linkHref} className="text-sm text-stone-500 hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">
                        {item.linkText}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Budget */}
          <section id="presupuesto" aria-labelledby="presupuesto-heading">
            <h2 id="presupuesto-heading" className="text-2xl font-bold text-stone-100 mb-4">Presupuesto orientativo</h2>
            <div className="border border-stone-800 rounded-xl overflow-hidden">
              {[
                { nivel: "Iniciación (primer año)", rango: "300–500 €", incluye: "Casco + crampones básicos + piolet iniciación + arnés Zone" },
                { nivel: "Intermedio (segunda temporada)", rango: "600–900 €", incluye: "Upgrade a crampones Sabretooth Pro + Raven Pro + Solution Guide" },
                { nivel: "Avanzado", rango: "1.200–2.000 €", incluye: "Equipo completo con hardshell Gore-Tex Pro, botas B3 y crampones técnicos" },
              ].map((row, i) => (
                <div key={row.nivel} className={`px-5 py-4 ${i % 2 === 0 ? "bg-stone-900/40" : ""}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <span className="text-sm font-bold text-stone-200">{row.nivel}</span>
                    <span className="text-sm font-black text-orange-400 tabular-nums">{row.rango}</span>
                  </div>
                  <p className="text-xs text-stone-500">{row.incluye}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Brands */}
          <section id="marcas" aria-labelledby="marcas-heading">
            <h2 id="marcas-heading" className="text-2xl font-bold text-stone-100 mb-4">Las marcas que recomendamos</h2>
            <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
              Para equipo técnico de seguridad (crampones, arneses, piolets), nos limitamos a fabricantes con décadas de experiencia y procesos de control de calidad rigurosos:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { brand: "Black Diamond", for: "Crampones, arneses, piolets, frontales, mochilas", why: "El estándar de la industria para equipo técnico americano. Excelente relación precio/calidad." },
                { brand: "Patagonia", for: "Chaquetas técnicas, ropa de actividad", why: "Líderes en innovación de materiales y sostenibilidad. Sus hardshell Gore-Tex Pro son de las mejores." },
                { brand: "Mountain Hardwear", for: "Chaquetas, tiendas de expedición, sacos", why: "La marca favorita de los alpinistas de alta altitud. Sus precios son altos pero la calidad lo justifica." },
                { brand: "REI Co-op", for: "Equipo básico, primera capa, accesorios", why: "La cooperativa americana. Precio más accesible, buena calidad para iniciación." },
              ].map((item) => (
                <div key={item.brand} className="bg-stone-900/60 border border-stone-800 rounded-xl p-5">
                  <p className="font-bold text-stone-100 mb-1">{item.brand}</p>
                  <p className="text-xs font-semibold text-orange-400 mb-2">{item.for}</p>
                  <p className="text-sm text-stone-400">{item.why}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Common errors */}
          <section id="errores" aria-labelledby="errores-heading">
            <h2 id="errores-heading" className="text-2xl font-bold text-stone-100 mb-6">Los 5 errores más comunes</h2>
            <div className="space-y-4">
              {[
                { n: "1", err: "Comprar crampones sin verificar la compatibilidad con las botas", fix: "Mira siempre la clasificación B de tus botas (B0, B1, B2, B3) y el tipo de crampon que aceptan. Error muy común que puede ser peligroso." },
                { n: "2", err: "Elegir la longitud de piolet equivocada", fix: "El piolet debe llegar hasta tu tobillo con el brazo extendido. Si eres alto y compras un piolet de 55 cm, lo usarás mal sin darte cuenta." },
                { n: "3", err: "Escatimar en el casco", fix: "El casco es el seguro de vida más barato del montañismo. Un casco de 60€ que cumple la norma CE EN 12492 protege igual que uno de 200€." },
                { n: "4", err: "Comprar ropa de lluvia de ciudad como capa exterior técnica", fix: "Las chaquetas impermeables de ciudad no transpiran en actividad intensa. Acabarás más mojado por dentro (sudor) que por fuera (lluvia)." },
                { n: "5", err: "No practicar el montaje de crampones antes de salir a montaña", fix: "Monta y desmonta los crampones 10 veces en casa con guantes puestos antes de tu primera ruta. En campo frío y con prisa, los errores cuestan caro." },
              ].map((item) => (
                <div key={item.n} className="border border-stone-800 rounded-xl p-5">
                  <p className="text-sm font-bold text-red-400 mb-1">Error #{item.n}: {item.err}</p>
                  <p className="text-sm text-stone-400 leading-relaxed">{item.fix}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div id="faq" />
        <FAQ items={faqs} title="Preguntas frecuentes para principiantes" />

        <nav aria-label="Artículos relacionados" className="mt-14 pt-8 border-t border-stone-800">
          <p className="text-sm font-semibold text-stone-400 mb-4">Próximos pasos</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/monta/categorias/crampones" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Ver crampones
            </Link>
            <Link href="/monta/categorias/piolets" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Ver piolets
            </Link>
            <Link href="/monta/categorias/arneses" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Ver arneses
            </Link>
            <Link href="/monta/blog/mejores-crampones-2026" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Guía crampones 2026
            </Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
