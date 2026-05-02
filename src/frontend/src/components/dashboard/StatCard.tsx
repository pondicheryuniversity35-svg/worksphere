import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export interface StatCardProps {
  id: string;
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  accentClass: string;
  gradientClass: string;
  trend?: { value: number; label: string };
  badge?: React.ReactNode;
  className?: string;
  isDragging?: boolean;
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

export function StatCard({
  id,
  title,
  value,
  subtitle,
  icon: Icon,
  accentClass,
  gradientClass,
  trend,
  badge,
  className,
  isDragging,
  dragHandleProps,
}: StatCardProps) {
  return (
    <motion.div
      data-ocid={`dashboard.stat.${id}`}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "glass-card rounded-2xl p-5 flex flex-col gap-4 transition-smooth cursor-default select-none",
        isDragging && "opacity-60 scale-95 ring-2 ring-primary/40",
        className,
      )}
    >
      {/* drag handle + icon row */}
      <div className="flex items-start justify-between">
        <div
          {...dragHandleProps}
          className="cursor-grab active:cursor-grabbing p-0.5 rounded opacity-40 hover:opacity-80 transition-smooth"
          aria-label="Drag to reorder"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="currentColor"
            aria-hidden="true"
            className="text-muted-foreground"
          >
            <circle cx="4" cy="3" r="1.2" />
            <circle cx="10" cy="3" r="1.2" />
            <circle cx="4" cy="7" r="1.2" />
            <circle cx="10" cy="7" r="1.2" />
            <circle cx="4" cy="11" r="1.2" />
            <circle cx="10" cy="11" r="1.2" />
          </svg>
        </div>
        <div className={cn("p-2.5 rounded-xl", accentClass, gradientClass)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* value */}
      <div>
        <p className="text-sm text-muted-foreground font-medium truncate">
          {title}
        </p>
        <p className="text-3xl font-display font-bold text-foreground mt-0.5 tabular-nums">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1 truncate">
            {subtitle}
          </p>
        )}
      </div>

      {/* trend / badge */}
      {(trend || badge) && (
        <div className="flex items-center gap-2 mt-auto">
          {trend && (
            <span
              className={cn(
                "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                trend.value === 0
                  ? "bg-muted text-muted-foreground"
                  : trend.value > 0
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-red-500/15 text-red-400",
              )}
            >
              {trend.value === 0 ? (
                <span className="text-[10px] font-bold">—</span>
              ) : trend.value > 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {trend.value === 0
                ? `0% ${trend.label}`
                : `${Math.abs(trend.value)}% ${trend.label}`}
            </span>
          )}
          {badge}
        </div>
      )}
    </motion.div>
  );
}
