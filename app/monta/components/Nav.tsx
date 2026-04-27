"use client";

import { useState } from "react";
import Link from "next/link";

const categorias = [
  { href: "/monta/categorias/crampones", label: "Crampones" },
  { href: "/monta/categorias/piolets", label: "Piolets" },
  { href: "/monta/categorias/chaquetas", label: "Chaquetas Técnicas" },
  { href: "/monta/categorias/arneses", label: "Arneses" },
  { href: "/monta/categorias/mochilas", label: "Mochilas y Chalecos" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-stone-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/monta"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-1 focus-visible:ring-offset-stone-950 rounded-md"
          >
            <MountainLogo />
            <span className="font-bold text-[15px] tracking-tight leading-none">
              <span className="text-orange-400">montañismo</span>
              <span className="text-stone-500">.com</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Navegación principal">
            <div
              className="relative"
              onMouseLeave={() => setCatOpen(false)}
            >
              <button
                onMouseEnter={() => setCatOpen(true)}
                onClick={() => setCatOpen((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-stone-300 hover:text-stone-100 rounded-lg hover:bg-stone-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                aria-expanded={catOpen}
                aria-haspopup="true"
              >
                Categorías
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${catOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {catOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-52 bg-stone-900 border border-stone-700/80 rounded-xl shadow-2xl shadow-black/70 py-1.5 overflow-hidden">
                  {categorias.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="flex items-center px-4 py-2.5 text-sm text-stone-300 hover:text-stone-100 hover:bg-stone-800 transition-colors focus-visible:outline-none focus-visible:bg-stone-800"
                      onClick={() => setCatOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink href="/monta/resenas">Reseñas</NavLink>
            <NavLink href="/monta/blog">Blog</NavLink>
            <NavLink href="/monta/about">Nosotros</NavLink>
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/monta/blog/mejores-crampones-2026"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              Guía 2026
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-stone-300 hover:text-stone-100 rounded-lg hover:bg-stone-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-stone-800/60 bg-stone-950/98 backdrop-blur-sm">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-0.5" aria-label="Menú móvil">
            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-stone-500">
              Categorías
            </p>
            {categorias.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="flex items-center px-3 py-2.5 text-sm font-medium text-stone-300 hover:text-stone-100 hover:bg-stone-800/60 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {cat.label}
              </Link>
            ))}
            <div className="h-px bg-stone-800 my-2" role="separator" />
            {[
              { href: "/monta/resenas", label: "Todas las reseñas" },
              { href: "/monta/blog", label: "Blog y guías" },
              { href: "/monta/about", label: "Sobre nosotros" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center px-3 py-2.5 text-sm font-medium text-stone-300 hover:text-stone-100 hover:bg-stone-800/60 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/monta/blog/mejores-crampones-2026"
                className="flex items-center justify-center gap-1.5 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-white px-4 py-3 rounded-lg transition-colors w-full"
                onClick={() => setMobileOpen(false)}
              >
                Guía completa 2026 →
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-3 py-2 text-sm font-medium text-stone-300 hover:text-stone-100 rounded-lg hover:bg-stone-800/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
    >
      {children}
    </Link>
  );
}

function MountainLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M1 23L9 7L13 14L17.5 9L25 23H1Z" fill="#f97316" fillOpacity="0.85" />
      <path d="M13 14L17.5 9L25 23H7L13 14Z" fill="#f97316" fillOpacity="0.5" />
      <path d="M15.5 9L17.5 6L19.5 9L17.5 8.2Z" fill="white" fillOpacity="0.85" />
      <path d="M7.5 7L9 4.5L10.5 7L9 6.4Z" fill="white" fillOpacity="0.7" />
    </svg>
  );
}
