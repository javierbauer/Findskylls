interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
  showNumber?: boolean;
}

export default function StarRating({
  rating,
  reviewCount,
  size = "md",
  showNumber = true,
}: StarRatingProps) {
  const sizeMap = {
    sm: { star: 12, text: "text-xs", gap: "gap-1" },
    md: { star: 15, text: "text-sm", gap: "gap-1.5" },
    lg: { star: 18, text: "text-base", gap: "gap-2" },
  };
  const { star, text, gap } = sizeMap[size];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div
      className={`flex items-center ${gap}`}
      aria-label={`Valoración: ${rating} de 5 estrellas${reviewCount ? `, ${reviewCount} reseñas` : ""}`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < fullStars;
          const isHalf = !isFull && hasHalf && i === fullStars;
          return <StarIcon key={i} filled={isFull} half={isHalf} size={star} />;
        })}
      </span>
      {showNumber && (
        <span className={`${text} font-semibold text-stone-200 tabular-nums`}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className={`${text} text-stone-500`}>
          ({reviewCount.toLocaleString("es-ES")})
        </span>
      )}
    </div>
  );
}

function StarIcon({ filled, half, size }: { filled: boolean; half: boolean; size: number }) {
  const path = "M8 1.2l1.8 3.7 4 .58-2.9 2.83.69 4L8 10.4l-3.59 1.9.69-4L2.2 5.48l4-.58z";
  if (filled) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
        <path d={path} fill="#f97316" />
      </svg>
    );
  }
  if (half) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
        <defs>
          <linearGradient id="star-half">
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#44403c" />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#star-half)" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d={path} fill="#44403c" />
    </svg>
  );
}
