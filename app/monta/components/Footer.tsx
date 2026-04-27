import Link from "next/link";

const categorias = [
  { href: "/monta/categorias/crampones", label: "Crampones" },
  { href: "/monta/categorias/piolets", label: "Piolets" },
  { href: "/monta/categorias/chaquetas", label: "Chaquetas Técnicas" },
  { href: "/monta/categorias/arneses", label: "Arneses" },
  { href: "/monta/categorias/mochilas", label: "Mochilas y Chalecos" },
];

const recursos = [
  { href: "/monta/resenas", label: "Todas las reseñas" },
  { href: "/monta/blog", label: "Blog y guías" },
  { href: "/monta/blog/mejores-crampones-2026", label: "Mejores crampones 2026" },
  { href: "/monta/blog/guia-equipo-principiantes", label: "Guía para principiantes" },
];

const legal = [
  { href: "/monta/about", label: "Sobre nosotros" },
  { href: "/monta/contacto", label: "Contacto" },
  { href: "/monta/politica-privacidad", label: "Política de privacidad" },
  { href: "/monta/disclaimer-afiliados", label: "Aviso de afiliados" },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-800/80 bg-stone-950">
      {/* Affiliate disclosure bar */}
      <div className="border-b border-stone-800/40 py-3 bg-stone-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-stone-500 text-center leading-relaxed">
            <span className="font-semibold text-stone-400">Aviso de afiliados:</span>{" "}
            Este sitio contiene enlaces de afiliado. Si realizas una compra a través de ellos, recibimos una pequeña comisión sin coste adicional para ti.{" "}
            <Link
              href="/monta/disclaimer-afiliados"
              className="underline underline-offset-2 hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400"
            >
              Más información →
            </Link>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/monta"
              className="inline-flex items-center gap-2 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded-md"
              aria-label="Montañismo.com — página de inicio"
            >
              <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <path d="M1 23L9 7L13 14L17.5 9L25 23H1Z" fill="#f97316" fillOpacity="0.85" />
                <path d="M15.5 9L17.5 6L19.5 9L17.5 8.2Z" fill="white" fillOpacity="0.85" />
              </svg>
              <span className="font-bold text-[15px]">
                <span className="text-orange-400">montañismo</span>
                <span className="text-stone-500">.com</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-[220px]">
              Reseñas honestas de equipo técnico de montañismo, escritas por escaladores reales con años de experiencia en alta montaña.
            </p>
            <p className="text-xs text-stone-600 mt-4 leading-relaxed">
              Testado en los Alpes, Pirineos y Andes.<br />
              Nunca aceptamos equipamiento a cambio de reseñas favorables.
            </p>
          </div>

          {/* Categorías */}
          <div>
            <h2 className="text-xs font-semibold text-stone-200 mb-4 uppercase tracking-wider">
              Categorías
            </h2>
            <ul className="space-y-2.5">
              {categorias.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-stone-200 transition-colors focus-visible:outline-none focus-visible:text-orange-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h2 className="text-xs font-semibold text-stone-200 mb-4 uppercase tracking-wider">
              Recursos
            </h2>
            <ul className="space-y-2.5">
              {recursos.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-stone-200 transition-colors focus-visible:outline-none focus-visible:text-orange-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-xs font-semibold text-stone-200 mb-4 uppercase tracking-wider">
              Legal e información
            </h2>
            <ul className="space-y-2.5">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-stone-200 transition-colors focus-visible:outline-none focus-visible:text-orange-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800/60 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-stone-600">
            © 2026 Montañismo.com — Todos los derechos reservados.
          </p>
          <p className="text-xs text-stone-600">
            Hecho desde la base del Matterhorn, con manos aún frías.
          </p>
        </div>
      </div>
    </footer>
  );
}
