import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contacto — Montañismo.com",
  description:
    "Ponte en contacto con el equipo de Montañismo.com: preguntas sobre equipo técnico, propuestas de colaboración o simplemente para hablar de montaña.",
  alternates: { canonical: "https://montanismo.com/monta/contacto" },
  openGraph: {
    title: "Contacto — Montañismo.com",
    description:
      "Ponte en contacto con el equipo de Montañismo.com: preguntas sobre equipo técnico, propuestas de colaboración o simplemente para hablar de montaña.",
    url: "https://montanismo.com/monta/contacto",
    type: "website",
  },
};

export default function ContactoPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Contacto</li>
        </ol>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Contacto</p>
          <h1 className="text-4xl font-black text-stone-100 leading-tight mb-4">
            Hablamos de montaña.
          </h1>
          <p className="text-stone-400 leading-relaxed">
            Respondemos a todos los mensajes. Si tienes una duda sobre qué equipo comprar, si quieres proponernos una colaboración o simplemente quieres contarnos de dónde has bajado este fin de semana, escríbenos.
          </p>
        </header>

        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-8 mb-8">
          <form action="mailto:hola@montanismo.com" method="get" encType="text/plain" aria-label="Formulario de contacto">
            <div className="space-y-5">
              <div>
                <label htmlFor="nombre" className="block text-sm font-semibold text-stone-300 mb-1.5">
                  Nombre <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:border-transparent transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-stone-300 mb-1.5">
                  Correo electrónico <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:border-transparent transition-colors"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label htmlFor="asunto" className="block text-sm font-semibold text-stone-300 mb-1.5">
                  Asunto
                </label>
                <select
                  id="asunto"
                  name="asunto"
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:border-transparent transition-colors"
                >
                  <option value="pregunta-equipo">Pregunta sobre equipo</option>
                  <option value="colaboracion">Propuesta de colaboración</option>
                  <option value="error">Error en la web</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label htmlFor="mensaje" className="block text-sm font-semibold text-stone-300 mb-1.5">
                  Mensaje <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:border-transparent transition-colors resize-none"
                  placeholder="Cuéntanos lo que necesitas…"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-3.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
              >
                Enviar mensaje →
              </button>
            </div>
          </form>
        </div>

        <p className="text-xs text-stone-500 leading-relaxed">
          También puedes escribirnos directamente a{" "}
          <a
            href="mailto:hola@montanismo.com"
            className="text-stone-400 hover:text-orange-400 transition-colors underline underline-offset-2 focus-visible:outline-none focus-visible:text-orange-400"
          >
            hola@montanismo.com
          </a>
          . Respondemos en 24–48 horas (salvo que estemos en montaña, que puede demorarse unos días).
        </p>
      </div>
    </div>
  );
}
