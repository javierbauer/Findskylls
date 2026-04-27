"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    // Simulate subscription (wire up to your email provider)
    setTimeout(() => setStatus("success"), 900);
  }

  return (
    <section className="bg-stone-900/50 border border-stone-800 rounded-2xl p-8 sm:p-10">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-3">
          Newsletter
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 mb-3">
          Equipo nuevo, probado por nosotros.
        </h2>
        <p className="text-stone-400 text-sm leading-relaxed mb-6">
          Cada mes: las mejores novedades de temporada, ofertas exclusivas en equipo técnico y un artículo de fondo que vale la pena leer. Sin spam, darse de baja en un clic.
        </p>

        {status === "success" ? (
          <div className="bg-stone-800/60 border border-stone-700 rounded-xl p-6 text-center" role="status" aria-live="polite">
            <p className="text-stone-100 font-semibold">¡Ya estás dentro!</p>
            <p className="text-sm text-stone-400 mt-1">
              Confirma tu correo y empieza a recibir las mejores guías de montañismo.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">
                Tu correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                disabled={status === "loading"}
                className="flex-grow bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:border-transparent disabled:opacity-50 transition-colors"
              />
              <button
                type="submit"
                disabled={status === "loading" || !email.trim()}
                className="shrink-0 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
              >
                {status === "loading" ? "Suscribiendo…" : "Suscribirme"}
              </button>
            </div>
            {status === "error" && (
              <p className="text-red-400 text-xs mt-2" role="alert">
                Algo salió mal. Inténtalo de nuevo.
              </p>
            )}
            <p className="text-[11px] text-stone-600 mt-3">
              Sin spam. Darse de baja en cualquier momento.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
