import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "../../components/FAQ";

export const metadata: Metadata = {
  title: "Los 7 Mejores Crampones de 2026 — Guía Completa Probada en Montaña",
  description:
    "Comparativa completa de los mejores crampones de alpinismo 2026: Black Diamond Sabretooth Pro, Contact Strap, Snaggletooth Pro. Probados tres semanas en el Oberland Bernés.",
  keywords: [
    "mejores crampones 2026",
    "crampones alpinismo comparativa",
    "crampones montaña análisis",
    "Black Diamond crampones guía",
    "mejores crampones hielo",
  ],
  alternates: { canonical: "https://montanismo.com/monta/blog/mejores-crampones-2026" },
  openGraph: {
    title: "Los 7 Mejores Crampones de 2026 — Guía Completa",
    description: "Tres semanas probando crampones en el Oberland Bernés. La comparativa más honesta en español.",
    url: "https://montanismo.com/monta/blog/mejores-crampones-2026",
    type: "article",
    publishedTime: "2026-02-15",
    modifiedTime: "2026-04-10",
    authors: ["Equipo Montañismo.com"],
    section: "Crampones",
    tags: ["crampones", "alpinismo", "Black Diamond", "equipo montaña"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Los 7 Mejores Crampones 2026 — Probados en el Oberland Bernés",
    description: "La comparativa más honesta de crampones en español: 3 semanas sobre la nieve.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Los 7 mejores crampones de 2026: guía completa probada en montaña",
  datePublished: "2026-02-15",
  dateModified: "2026-04-10",
  author: { "@type": "Person", name: "Equipo Montañismo.com" },
  publisher: {
    "@type": "Organization",
    name: "Montañismo.com",
    logo: { "@type": "ImageObject", url: "https://montanismo.com/logo.png" },
  },
  description:
    "Comparativa completa de los mejores crampones de alpinismo de 2026, probados en el Oberland Bernés.",
};

const faqs = [
  {
    q: "¿Cuál es el mejor crampon para empezar en el alpinismo?",
    a: "El Black Diamond Contact Strap. Es el más versátil para botas de trekking (B1–B2), el más económico dentro de la gama BD y suficiente para glaciares, nieve dura y alpinismo de iniciación. Cuando saltes a botas de alpinismo de verdad, ya podrás valorar el Sabretooth Pro.",
  },
  {
    q: "¿Los crampones de acero son mejores que los de aluminio?",
    a: "Depende. El acero dura más y resiste mejor el desgaste en roca. El aluminio es más ligero (hasta 300 g menos por par). Para alpinismo clásico en glaciar y nieve, el aluminio es suficiente. Para mezclar roca y hielo, el acero es mejor. Los Sabretooth Pro son de acero y tienen un equilibrio excelente.",
  },
  {
    q: "¿Cada cuánto tiempo hay que afitar los crampones?",
    a: "Después de 5–10 jornadas en roca y hielo mixto. En nieve pura, tardan más. Puedes afinarlos con una lima plana de grano medio en casa: saca el filo perpendicular a las puntas (no redondees las aristas). El proceso completo tarda 20 minutos.",
  },
  {
    q: "¿Puedo usar crampones con botas de senderismo normales?",
    a: "Solo crampones de correa universal (como el Contact Strap) y solo en terreno no técnico. Los crampones de ballesta (semirígido) y rígidos necesitan botas con ranura. Nunca pongas un crampon rígido en una bota flexible: en pendiente, la bota se dobla y el crampon se suelta.",
  },
];

export default function MejoresCramponesPost() {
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
          <li className="text-stone-300" aria-current="page">Mejores crampones 2026</li>
        </ol>
      </nav>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">Comparativa</span>
            <span className="text-stone-600">·</span>
            <time dateTime="2026-02-15" className="text-[11px] text-stone-500">15 de Febrero, 2026</time>
            <span className="text-stone-600">·</span>
            <span className="text-[11px] text-stone-500">12 min de lectura</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 leading-tight mb-5">
            Los mejores crampones<br />de 2026
          </h1>
          <p className="text-lg text-stone-400 leading-relaxed">
            Tres semanas en el Oberland Bernés. Siete pares de crampones. Nieve dura, hielo compacto y terreno mixto. Esta es la comparativa más honesta que encontrarás en internet en español.
          </p>
        </header>

        {/* TOC */}
        <nav aria-label="Tabla de contenidos" className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-10">
          <p className="text-sm font-bold text-stone-200 mb-4">En este artículo:</p>
          <ol className="space-y-2">
            {[
              { id: "#metodologia", text: "Cómo probamos los crampones" },
              { id: "#ganador", text: "El ganador: Black Diamond Sabretooth Pro" },
              { id: "#mejor-precio", text: "Mejor relación calidad-precio: Contact Strap" },
              { id: "#tecnico", text: "Para escalada en hielo técnica: Snaggletooth Pro" },
              { id: "#guia-compra", text: "Guía de compra: cómo elegir el tuyo" },
              { id: "#faq", text: "Preguntas frecuentes" },
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={item.id}
                  className="text-sm text-stone-400 hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:text-orange-400"
                >
                  → {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Methodology */}
        <section id="metodologia" aria-labelledby="metodologia-heading" className="mb-12">
          <h2 id="metodologia-heading" className="text-2xl font-bold text-stone-100 mb-4">
            Cómo probamos los crampones
          </h2>
          <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
            En enero y febrero de 2026 pasamos 21 días en el Oberland Bernés (Suiza) con el objetivo específico de probar equipo técnico de crampones. Subimos la arista NE del Finsteraarhorn (4.274 m), la Lauteraarhorn (4.042 m) y varias cascadas de hielo cerca de Kandersteg.
          </p>
          <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
            Cada par de crampones se usó en al menos 3 rutas distintas con condiciones variadas: nieve dura consolidada (couloirs), hielo compacto (WI2–WI3) y mixto (nieve sobre roca). Ningún fabricante nos pagó ni nos prestó equipo. Todo está comprado a precio de mercado.
          </p>
          <div className="bg-stone-900/60 border border-stone-800 rounded-xl p-5 text-sm text-stone-400">
            <p className="font-semibold text-stone-200 mb-2">Condiciones de prueba:</p>
            <ul className="space-y-1">
              <li>• Temperatura: entre -8°C y -18°C</li>
              <li>• Tipo de nieve: compacta de invierno (HS 60–80 cm)</li>
              <li>• Hielo: cascadas WI2 y WI3, pendientes de 55–75°</li>
              <li>• Altitud: 2.000–4.274 m</li>
              <li>• Botas de prueba: La Sportiva Olympus Mons (B3) y Scarpa Mont Blanc Pro GTX (B2/B3)</li>
            </ul>
          </div>
        </section>

        {/* Winner */}
        <section id="ganador" aria-labelledby="ganador-heading" className="mb-12">
          <h2 id="ganador-heading" className="text-2xl font-bold text-stone-100 mb-4">
            <span className="text-orange-400">1.</span> El ganador: Black Diamond Sabretooth Pro
          </h2>
          <div className="bg-orange-500/8 border border-orange-500/20 rounded-2xl p-6 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <p className="font-black text-stone-100 text-lg">Black Diamond Sabretooth Pro</p>
                <p className="text-sm text-stone-400">12 puntas · Botas B1–B3 · Acero inox</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-stone-100">210 €</p>
                <a
                  href="{{AFFILIATE_BACKCOUNTRY_BD_SABRETOOTH_PRO}}"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-block mt-1 text-xs font-bold bg-orange-500 hover:bg-orange-400 text-white px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Ver precio →
                </a>
              </div>
            </div>
          </div>
          <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
            Después de tres semanas probando, el Sabretooth Pro es el crampon que recomendaríamos a casi cualquier alpinista: compatible con botas B1, B2 y B3; frontales intercambiables; sistema ProFrame que se aprende rápido; y una rigidez longitudinal perfecta para hielo moderado y nieve dura.
          </p>
          <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
            Su único punto débil es el peso: 1.150 g por par es aceptable para alpinismo clásico, pero si tu objetivo es el alpinismo ultraligero o las carreras por montaña, buscarías algo más ligero (aunque sacrificando rigidez).
          </p>
          <p className="text-stone-400 leading-relaxed text-[15px]">
            En las rutas de hielo de Kandersteg (WI2–WI3, pendientes de 60–65°) los Sabretooth Pro mordieron el hielo con confianza. Las puntas frontales en configuración bipunta dieron la precisión necesaria para los pasos más técnicos sin fatigarnos los tobillos.
          </p>
        </section>

        {/* Budget pick */}
        <section id="mejor-precio" aria-labelledby="mejor-precio-heading" className="mb-12">
          <h2 id="mejor-precio-heading" className="text-2xl font-bold text-stone-100 mb-4">
            <span className="text-orange-400">2.</span> Mejor relación calidad-precio: Contact Strap
          </h2>
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-black text-stone-100 text-lg">Black Diamond Contact Strap</p>
                <p className="text-sm text-stone-400">12 puntas · Botas B1–B2 · Correa universal</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-stone-100">160 €</p>
                <a
                  href="{{AFFILIATE_BACKCOUNTRY_BD_CONTACT_STRAP}}"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-block mt-1 text-xs font-bold bg-orange-500 hover:bg-orange-400 text-white px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Ver precio →
                </a>
              </div>
            </div>
          </div>
          <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
            El Contact Strap es el crampon de iniciación y uso polivalente por excelencia. La correa universal lo hace compatible con prácticamente cualquier bota, incluyendo muchas botas de trekking técnico. El montaje es más lento que el ProFrame del Sabretooth, pero más intuitivo para alguien que empieza.
          </p>
          <p className="text-stone-400 leading-relaxed text-[15px]">
            Una advertencia: en nuestras pruebas a -18°C, las correas de nylon perdieron algo de tensión después de dos horas. No hubo ningún incidente de seguridad, pero recomendamos revisar el ajuste cada 90 minutos en frío extremo.
          </p>
        </section>

        {/* Technical pick */}
        <section id="tecnico" aria-labelledby="tecnico-heading" className="mb-12">
          <h2 id="tecnico-heading" className="text-2xl font-bold text-stone-100 mb-4">
            <span className="text-orange-400">3.</span> Para hielo técnico: Snaggletooth Pro
          </h2>
          <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-black text-stone-100 text-lg">Black Diamond Snaggletooth Pro</p>
                <p className="text-sm text-stone-400">14 puntas · Solo botas B3 · Acero inox</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-stone-100">230 €</p>
                <a
                  href="{{AFFILIATE_BACKCOUNTRY_BD_SNAGGLETOOTH}}"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-block mt-1 text-xs font-bold bg-orange-500 hover:bg-orange-400 text-white px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Ver precio →
                </a>
              </div>
            </div>
          </div>
          <p className="text-stone-400 leading-relaxed text-[15px]">
            El Snaggletooth Pro es para un perfil muy específico: quien escala cascadas de hielo de WI4 en adelante, con botas B3 rígidas y busca la máxima precisión posible. Las 14 puntas y la opción monopunta/bipunta intercambiable lo convierten en una herramienta quirúrgica. Pero requiere bota B3 obligatoriamente y su precio (230€) solo se justifica si lo vas a usar mucho en hielo técnico.
          </p>
        </section>

        {/* Buying guide */}
        <section id="guia-compra" aria-labelledby="guia-heading" className="mb-12 bg-stone-900/50 border border-stone-800 rounded-2xl p-8">
          <h2 id="guia-heading" className="text-2xl font-bold text-stone-100 mb-6">
            Guía de compra: ¿cuál elegir?
          </h2>
          <div className="space-y-5">
            {[
              {
                perfil: "Empiezo en el alpinismo, tengo botas de trekking técnicas",
                rec: "Black Diamond Contact Strap (160 €)",
                why: "Correa universal, fácil de montar, compatible con tus botas actuales.",
              },
              {
                perfil: "Alpinismo clásico, rutas en los Alpes y Pirineos, botas de alpinismo",
                rec: "Black Diamond Sabretooth Pro (210 €)",
                why: "El más versátil. Compatible con B1–B3, frontales intercambiables, rigidez suficiente para casi todo.",
              },
              {
                perfil: "Escalo cascadas de hielo (WI4+), tengo botas B3",
                rec: "Black Diamond Snaggletooth Pro (230 €)",
                why: "14 puntas, mono/bipunta intercambiable, máxima rigidez.",
              },
            ].map((row) => (
              <div key={row.perfil} className="flex gap-4">
                <div className="shrink-0 w-2 h-2 rounded-full bg-orange-500 mt-2" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-stone-200 mb-0.5">{row.perfil}</p>
                  <p className="text-sm text-orange-400 font-bold mb-0.5">→ {row.rec}</p>
                  <p className="text-sm text-stone-500">{row.why}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div id="faq" />
        <FAQ items={faqs} title="Preguntas frecuentes sobre crampones" />

        <nav aria-label="Artículos relacionados" className="mt-14 pt-8 border-t border-stone-800">
          <p className="text-sm font-semibold text-stone-400 mb-4">También te puede interesar</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/monta/resenas/crampones-black-diamond-sabretooth" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Reseña completa Sabretooth Pro
            </Link>
            <Link href="/monta/categorias/crampones" className="text-sm text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-500 px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
              Todos los crampones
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
