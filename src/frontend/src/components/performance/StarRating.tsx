import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { useState } from "react";

const LABELS: Record<number, string> = {
  1: "Poor",
  2: "Below Average",
  3: "Average",
  4: "Good",
  5: "Excellent",
};

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
  "data-ocid"?: string;
}

export function StarRating({
  value,
  onChange,
  readonly = false,
  size = "md",
  showLabel = true,
  className,
  "data-ocid": dataOcid,
}: StarRatingProps) {
  const [hovered, setHovered] = useState(0);

  const sizeMap = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-7 w-7",
  };

  const labelColorMap: Record<number, string> = {
    1: "text-destructive",
    2: "text-orange-400",
    3: "text-accent",
    4: "text-primary",
    5: "text-emerald-400",
  };

  const effective = hovered || value;

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      data-ocid={dataOcid}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readonly}
            aria-label={`Rate ${star} — ${LABELS[star]}`}
            onClick={() => !readonly && onChange?.(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            className={cn(
              "transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
              readonly ? "cursor-default" : "cursor-pointer",
            )}
          >
            <Star
              className={cn(
                sizeMap[size],
                "transition-smooth",
                star <= effective
                  ? effective >= 4
                    ? "fill-amber-400 stroke-amber-400"
                    : effective >= 3
                      ? "fill-amber-300 stroke-amber-300"
                      : "fill-amber-500 stroke-amber-500"
                  : "fill-transparent stroke-muted-foreground/40",
              )}
            />
          </button>
        ))}
      </div>
      {showLabel && effective > 0 && (
        <span
          className={cn(
            "text-xs font-medium tabular-nums",
            labelColorMap[effective] ?? "text-muted-foreground",
          )}
        >
          {LABELS[effective]}
        </span>
      )}
    </div>
  );
}
