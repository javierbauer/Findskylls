import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Nosotros — Quiénes Somos y Cómo Trabajamos",
  description:
    "El equipo de Montañismo.com: escaladores y alpinistas reales que analizan equipo técnico con rigor y transparencia. Conoce nuestra metodología y nuestros principios editoriales.",
  alternates: { canonical: "https://montanismo.com/monta/about" },
  openGraph: {
    title: "Sobre Nosotros — Quiénes Somos y Cómo Trabajamos",
    description:
      "El equipo de Montañismo.com: escaladores y alpinistas reales que analizan equipo técnico con rigor y transparencia.",
    url: "https://montanismo.com/monta/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sobre Montañismo.com",
    description: "Alpinistas reales, reseñas honestas.",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Sobre nosotros</li>
        </ol>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Sobre nosotros</p>
          <h1 className="text-4xl sm:text-5xl font-black text-stone-100 leading-tight mb-5">
            Escaladores que escriben<br />sobre escalada.
          </h1>
          <p className="text-lg text-stone-400 leading-relaxed max-w-2xl">
            Montañismo.com nació de una frustración concreta: la falta de análisis serios y en español sobre equipo técnico de montañismo. Todo lo que existía eran traducciones de webs americanas o reseñas de 200 palabras escritas por gente que nunca había subido un 4.000.
          </p>
        </header>

        <div className="space-y-10 max-w-2xl">
          <section aria-labelledby="quienes-heading">
            <h2 id="quienes-heading" className="text-2xl font-bold text-stone-100 mb-4">Quiénes somos</h2>
            <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
              Somos un equipo de tres escaladores y alpinistas con entre 10 y 20 años de experiencia en alta montaña. Hemos escalado en los Alpes suizos y franceses, los Pirineos, los Dolomitas, los Andes peruanos y la Patagonia chilena. No somos atletas de élite, somos montañistas serios con vidas normales.
            </p>
            <p className="text-stone-400 leading-relaxed text-[15px]">
              La diferencia con la mayoría de webs de equipo es simple: nosotros usamos el material antes de escribir sobre él. No hacemos reseñas de catálogo.
            </p>
          </section>

          <section aria-labelledby="metodologia-heading">
            <h2 id="metodologia-heading" className="text-2xl font-bold text-stone-100 mb-4">Nuestra metodología</h2>
            <div className="space-y-4">
              {[
                { n: "01", title: "Compra propia o préstamo declarado", body: "Todo el equipo que analizamos lo compramos a precio de mercado. Si algún fabricante nos presta material, lo declaramos explícitamente en la reseña." },
                { n: "02", title: "Mínimo 5 jornadas de uso real", body: "No escribimos sobre equipo que no hemos usado al menos 5 jornadas completas en condiciones reales (no en el gimnasio)." },
                { n: "03", title: "Sin reseñas de catálogo", body: "No copiamos especificaciones del fabricante sin haberlas verificado. Si el fabricante dice 'ligero', medimos el peso en nuestra báscula." },
                { n: "04", title: "Transparencia en las comisiones", body: "Usamos enlaces de afiliado de Backcountry, Patagonia, Mountain Hardwear y REI. Las comisiones que recibimos no afectan nuestras valoraciones — si algo no nos gusta, lo decimos." },
              ].map((item) => (
                <div key={item.n} className="flex gap-4 p-5 bg-stone-900/50 border border-stone-800 rounded-xl">
                  <span className="text-2xl font-black text-stone-700 shrink-0 leading-none">{item.n}</span>
                  <div>
                    <p className="font-bold text-stone-200 mb-1">{item.title}</p>
                    <p className="text-sm text-stone-400 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="contacto-cta">
            <h2 id="contacto-cta" className="text-2xl font-bold text-stone-100 mb-3">¿Tienes alguna pregunta?</h2>
            <p className="text-stone-400 leading-relaxed text-[15px] mb-4">
              Si no encuentras lo que buscas en nuestras guías, o tienes dudas sobre qué equipo comprar, escríbenos. Respondemos a todos los mensajes.
            </p>
            <Link
              href="/monta/contacto"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              Contactar →
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
