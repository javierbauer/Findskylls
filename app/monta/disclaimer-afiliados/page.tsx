import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso de Afiliados — Montañismo.com",
  description:
    "Información completa sobre el programa de afiliados de Montañismo.com: con qué plataformas trabajamos, cómo funcionan las comisiones y cómo afectan (o no) a nuestras reseñas.",
  alternates: { canonical: "https://montanismo.com/monta/disclaimer-afiliados" },
  openGraph: {
    title: "Aviso de Afiliados — Montañismo.com",
    description:
      "Información completa sobre el programa de afiliados de Montañismo.com y cómo afectan (o no) a nuestras reseñas.",
    url: "https://montanismo.com/monta/disclaimer-afiliados",
    type: "website",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="pt-24 pb-20">
      <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10" aria-label="Ruta de navegación">
        <ol className="flex items-center gap-2 text-sm text-stone-500">
          <li><Link href="/monta" className="hover:text-stone-300 transition-colors focus-visible:outline-none focus-visible:text-orange-400">Inicio</Link></li>
          <li aria-hidden="true" className="text-stone-700">/</li>
          <li className="text-stone-300" aria-current="page">Aviso de afiliados</li>
        </ol>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">Transparencia</p>
          <h1 className="text-4xl font-black text-stone-100 leading-tight mb-4">
            Aviso de afiliados
          </h1>
          <p className="text-stone-400 leading-relaxed">
            Queremos ser completamente transparentes sobre cómo financiamos este sitio y cómo afecta eso (o no) a lo que escribimos.
          </p>
        </header>

        <div className="prose-like space-y-8 text-stone-400">
          <section aria-labelledby="que-heading">
            <h2 id="que-heading" className="text-xl font-bold text-stone-100 mb-3">¿Qué son los enlaces de afiliado?</h2>
            <p className="leading-relaxed text-[15px]">
              Algunos de los enlaces que aparecen en este sitio son enlaces de afiliado. Esto significa que si haces clic en uno de esos enlaces y realizas una compra, recibimos una pequeña comisión de la tienda o del fabricante. El precio que pagas es exactamente el mismo que si hubieras ido directamente a la tienda; no hay ningún coste adicional para ti.
            </p>
          </section>

          <section aria-labelledby="con-quien">
            <h2 id="con-quien" className="text-xl font-bold text-stone-100 mb-3">Con quién trabajamos</h2>
            <div className="border border-stone-800 rounded-xl overflow-hidden">
              {[
                { plataforma: "Backcountry", tipo: "Tienda online especializada en outdoor", comision: "8–12%", productos: "Black Diamond, La Sportiva, Petzl, Arc'teryx" },
                { plataforma: "Patagonia", tipo: "Marca directa", comision: "hasta 8%", productos: "Toda la gama Patagonia" },
                { plataforma: "Mountain Hardwear", tipo: "Marca directa", comision: "hasta 10%", productos: "Toda la gama Mountain Hardwear" },
                { plataforma: "REI Co-op", tipo: "Cooperativa americana de outdoor", comision: "5%", productos: "Black Diamond, REI brand, Marmot" },
              ].map((row, i) => (
                <div key={row.plataforma} className={`px-5 py-4 ${i % 2 === 0 ? "bg-stone-900/40" : ""}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                    <span className="font-bold text-stone-200">{row.plataforma}</span>
                    <span className="text-sm font-black text-orange-400 tabular-nums">{row.comision}</span>
                  </div>
                  <p className="text-xs text-stone-500">{row.tipo}</p>
                  <p className="text-xs text-stone-600 mt-0.5">{row.productos}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="independencia">
            <h2 id="independencia" className="text-xl font-bold text-stone-100 mb-3">Independencia editorial</h2>
            <p className="leading-relaxed text-[15px] mb-3">
              Las comisiones de afiliado no afectan a nuestras valoraciones ni a nuestras recomendaciones. Seguimos estas reglas estrictamente:
            </p>
            <ul className="space-y-2">
              {[
                "Si un producto no nos gusta, lo decimos. Incluso si tiene una comisión alta.",
                "Nunca ocultamos productos mejores por la comisión que generan.",
                "Si recibimos equipo prestado por un fabricante, lo declaramos explícitamente.",
                "No aceptamos pagos de marcas a cambio de reseñas positivas.",
                "Nuestras valoraciones numéricas se basan en uso real, no en especificaciones de catálogo.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] text-stone-400">
                  <span className="text-orange-500 mt-1 shrink-0" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="como-identificar">
            <h2 id="como-identificar" className="text-xl font-bold text-stone-100 mb-3">Cómo identificar los enlaces de afiliado</h2>
            <p className="leading-relaxed text-[15px]">
              Todos los botones y enlaces con texto del tipo "Comprar en Backcountry", "Ver precio en Patagonia" o "Ver precio →" son enlaces de afiliado. Están marcados con <code className="bg-stone-800 text-orange-300 px-1 py-0.5 rounded text-sm">rel="noopener noreferrer sponsored"</code> en el código HTML, lo que es la práctica estándar de transparencia web.
            </p>
          </section>

          <section aria-labelledby="mas-info">
            <h2 id="mas-info" className="text-xl font-bold text-stone-100 mb-3">¿Tienes preguntas?</h2>
            <p className="leading-relaxed text-[15px]">
              Si tienes cualquier duda sobre nuestra política de afiliados o quieres saber si un producto específico tiene o no comisión,{" "}
              <Link
                href="/monta/contacto"
                className="text-orange-400 hover:text-orange-300 underline underline-offset-2 transition-colors focus-visible:outline-none"
              >
                escríbenos
              </Link>
              . Respondemos a todos los mensajes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
