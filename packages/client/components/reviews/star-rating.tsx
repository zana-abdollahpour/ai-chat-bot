import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  size?: number;
}

export function StarRating({ value, size = 24 }: StarRatingProps) {
  const clampedValue = Math.max(0, Math.min(5, value));

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, index) => {
        const fillAmount = Math.max(0, Math.min(1, clampedValue - index));
        const percent = fillAmount * 100;

        return (
          <div
            key={index}
            className="relative inline-flex"
            style={{ width: size, height: size }}
          >
            {/* Empty (outline) star */}
            <Star
              size={size}
              stroke="currentColor"
              className="absolute inset-0 text-yellow-500"
              fill="none"
            />

            {/* Filled star clipped to the percentage */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${percent}%` }}
            >
              <Star
                size={size}
                stroke="currentColor"
                className="text-yellow-500"
                fill="currentColor"
                style={{ width: size, height: size }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
