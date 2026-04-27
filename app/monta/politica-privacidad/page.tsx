import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad — Montañismo.com",
  description:
    "Política de privacidad de Montañismo.com: qué datos recopilamos, cómo los usamos y tus derechos según el RGPD.",
  alternates: { canonical: "https://montanismo.com/monta/politica-privacidad" },
  openGraph: {
    title: "Política de Privacidad — Montañismo.com",
    description: "Política de privacidad de Montañismo.com: qué datos recopilamos, cómo los usamos y tus derechos según el RGPD.",
    url: "https://montanismo.com/monta/politica-privacidad",
    type: "website",
  },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Política de privacidad</li>
        </ol>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Legal</p>
          <h1 className="text-4xl font-black text-stone-100 leading-tight mb-3">Política de privacidad</h1>
          <p className="text-sm text-stone-500">Última actualización: 1 de Abril, 2026</p>
        </header>

        <div className="space-y-8 text-stone-400 text-[15px]">
          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">1. Responsable del tratamiento</h2>
            <p className="leading-relaxed">
              El responsable del tratamiento de los datos personales recogidos en este sitio web es Montañismo.com. Puedes contactarnos en{" "}
              <a href="mailto:privacidad@montanismo.com" className="text-orange-400 hover:text-orange-300 underline underline-offset-2 focus-visible:outline-none">
                privacidad@montanismo.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">2. Datos que recopilamos</h2>
            <p className="leading-relaxed mb-3">Recopilamos los siguientes datos en las siguientes circunstancias:</p>
            <ul className="space-y-2">
              {[
                "Correo electrónico: cuando te suscribes a nuestro newsletter (voluntario).",
                "Nombre: cuando nos contactas a través del formulario de contacto (voluntario).",
                "Datos de navegación: páginas visitadas, tiempo en el sitio y dispositivo, de forma anónima a través de herramientas de analítica.",
                "Cookies de terceros: cuando haces clic en enlaces de afiliado (Backcountry, Patagonia, REI, Mountain Hardwear).",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1 shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">3. Finalidad del tratamiento</h2>
            <p className="leading-relaxed">
              Usamos los datos para: enviar el newsletter al que te hayas suscrito, responder a las consultas recibidas a través del formulario de contacto, y mejorar el contenido y la estructura del sitio web mediante analíticas anónimas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">4. Base jurídica</h2>
            <p className="leading-relaxed">
              El tratamiento de datos se basa en el consentimiento del usuario (Art. 6.1.a RGPD) para el newsletter y el interés legítimo (Art. 6.1.f RGPD) para las analíticas anónimas. Puedes retirar tu consentimiento en cualquier momento.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">5. Tus derechos</h2>
            <p className="leading-relaxed mb-3">
              De acuerdo con el RGPD y la LOPDGDD, tienes derecho a:
            </p>
            <ul className="space-y-1">
              {["Acceder a tus datos personales", "Rectificarlos si son incorrectos", "Suprimirlos (derecho al olvido)", "Limitar su tratamiento", "Portabilidad de los datos", "Oponerte al tratamiento"].map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1 shrink-0">✓</span>{d}
                </li>
              ))}
            </ul>
            <p className="leading-relaxed mt-3">
              Puedes ejercer estos derechos escribiendo a{" "}
              <a href="mailto:privacidad@montanismo.com" className="text-orange-400 hover:text-orange-300 underline underline-offset-2 focus-visible:outline-none">
                privacidad@montanismo.com
              </a>
              . También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">6. Cookies</h2>
            <p className="leading-relaxed">
              Este sitio utiliza cookies propias de analítica (anónimas) y cookies de terceros de los programas de afiliados (Backcountry, Patagonia, REI, Mountain Hardwear). Puedes rechazar las cookies no esenciales desde la configuración de tu navegador.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-100 mb-3">7. Contacto</h2>
            <p className="leading-relaxed">
              Para cualquier consulta relacionada con esta política, contáctanos en{" "}
              <a href="mailto:privacidad@montanismo.com" className="text-orange-400 hover:text-orange-300 underline underline-offset-2 focus-visible:outline-none">
                privacidad@montanismo.com
              </a>
              {" "}o a través de{" "}
              <Link href="/monta/contacto" className="text-orange-400 hover:text-orange-300 underline underline-offset-2 focus-visible:outline-none">
                nuestro formulario de contacto
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
