import { useTranslation } from "@/hooks/use-translation";
import type { PerformanceReview } from "@/types";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  type TooltipProps,
  XAxis,
  YAxis,
} from "recharts";

interface TrendPoint {
  cycle: string;
  score: number;
}

interface PerformanceTrendChartProps {
  reviews: PerformanceReview[];
  employeeName?: string;
}

interface CustomTooltipPayload {
  payload: TrendPoint;
}

function CustomTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;

  const item = payload[0] as CustomTooltipPayload;
  const score = item.payload.score;

  const label2 =
    score >= 4.5
      ? "Excellent"
      : score >= 3.5
        ? "Good"
        : score >= 2.5
          ? "Average"
          : "Below Average";

  return (
    <div className="glass-card rounded-xl border border-border/60 px-4 py-3 shadow-lg text-sm">
      <p className="text-muted-foreground text-xs mb-1">{label}</p>
      <p className="font-bold text-foreground text-base">{score.toFixed(1)}</p>
      <p className="text-primary text-xs mt-0.5">{label2}</p>
    </div>
  );
}

export function PerformanceTrendChart({
  reviews,
  employeeName,
}: PerformanceTrendChartProps) {
  const { t } = useTranslation();

  const data: TrendPoint[] = reviews
    .slice()
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    )
    .map((r) => {
      const avg =
        r.categories.length > 0
          ? r.categories.reduce((s, c) => s + c.rating, 0) / r.categories.length
          : r.overallRating;
      return { cycle: r.reviewCycle, score: Number.parseFloat(avg.toFixed(2)) };
    });

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-muted-foreground text-sm">
        {t("No trend data available")}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {employeeName && (
        <p className="text-sm text-muted-foreground">
          {t("Performance trend for")}{" "}
          <span className="font-semibold text-foreground">{employeeName}</span>
        </p>
      )}
      <ResponsiveContainer width="100%" height={220}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.62 0.18 250)" />
              <stop offset="100%" stopColor="oklch(0.58 0.2 180)" />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="oklch(var(--border))"
            opacity={0.5}
          />
          <XAxis
            dataKey="cycle"
            tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <ReferenceLine
            y={3}
            stroke="oklch(var(--muted-foreground))"
            strokeDasharray="4 4"
            opacity={0.4}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="url(#trendGradient)"
            strokeWidth={2.5}
            dot={{
              fill: "oklch(0.62 0.18 250)",
              r: 5,
              strokeWidth: 2,
              stroke: "oklch(var(--background))",
            }}
            activeDot={{
              r: 7,
              fill: "oklch(0.62 0.18 250)",
              stroke: "oklch(var(--background))",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
