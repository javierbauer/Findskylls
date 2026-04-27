import type { Product } from "../data/products";
import StarRating from "./StarRating";

interface ProductCardProps {
  product: Product;
  size?: "default" | "compact";
}

export default function ProductCard({ product, size = "default" }: ProductCardProps) {
  const { name, shortName, brand, price, rating, reviewCount, summary, badge, pros, affiliateLink, platform, commission } = product;

  return (
    <article className="monta-card-hover bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col group">
      {/* Product image area */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-stone-800 to-stone-900 overflow-hidden">
        {badge && (
          <span className="absolute top-3 left-3 z-10 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/90 text-white backdrop-blur-sm">
            {badge}
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path d="M10 65L28 25L40 45L55 30L70 65H10Z" fill="white" />
            <path d="M49 30L55 20L61 30L55 27Z" fill="white" opacity="0.7" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-[11px] font-medium text-stone-300 uppercase tracking-wider">{brand}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="font-bold text-stone-100 text-[15px] leading-snug mb-1">
          {size === "compact" ? shortName : name}
        </h3>

        <StarRating rating={rating} reviewCount={reviewCount} size="sm" />

        <p className="text-sm text-stone-400 leading-relaxed mt-2.5 flex-grow">
          {summary}
        </p>

        {size !== "compact" && pros.length > 0 && (
          <ul className="mt-3 space-y-1">
            {pros.slice(0, 2).map((pro) => (
              <li key={pro} className="flex items-start gap-1.5 text-xs text-stone-400">
                <span className="text-orange-500 mt-0.5 shrink-0" aria-hidden="true">✓</span>
                {pro}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
          <div>
            <p className="text-xl font-bold text-stone-100">
              {price.toLocaleString("es-ES")} €
            </p>
            <p className="text-[10px] text-stone-500 mt-0.5">
              vía {platform} · comisión {commission}
            </p>
          </div>
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 text-sm font-semibold bg-orange-500 hover:bg-orange-400 text-white px-4 py-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
            aria-label={`Comprar ${name} en ${platform} (enlace de afiliado)`}
          >
            Ver precio →
          </a>
        </div>
      </div>
    </article>
  );
}
