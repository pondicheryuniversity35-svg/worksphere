import { useEmployees } from "@/api/employee-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { useTranslation } from "@/hooks/use-translation";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface SalaryBand {
  label: string;
  count: number;
  color: string;
}

const BAND_THRESHOLDS = [
  { label: "< 30K", max: 30_000, color: "#6366f1" },
  { label: "30K–60K", max: 60_000, color: "#3b82f6" },
  { label: "60K–90K", max: 90_000, color: "#10b981" },
  { label: "90K–1.2L", max: 120_000, color: "#f59e0b" },
  { label: "> 1.2L", max: Number.POSITIVE_INFINITY, color: "#f97316" },
];

interface LabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
}

const RADIAN = Math.PI / 180;
function renderCustomLabel({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: LabelProps) {
  if (percent < 0.08) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export function SalaryDistributionChart() {
  const { t } = useTranslation();
  const { data: empData, isLoading } = useEmployees();
  const employees = empData?.data ?? [];

  if (isLoading) {
    return <LoadingSkeleton variant="card" rows={1} className="h-48" />;
  }

  const bands: SalaryBand[] = BAND_THRESHOLDS.map((band, idx) => ({
    label: band.label,
    count: employees.filter((e) => {
      const sal = e.salary ?? 0;
      const prevMax = idx > 0 ? BAND_THRESHOLDS[idx - 1].max : 0;
      return sal >= prevMax && sal < band.max;
    }).length,
    color: band.color,
  }));

  const hasData = employees.length > 0 && bands.some((b) => b.count > 0);

  if (!hasData) {
    return (
      <div
        data-ocid="dashboard.salary_chart"
        className="flex flex-col items-center justify-center h-48 text-center gap-2"
      >
        <span className="text-3xl">📊</span>
        <p className="text-sm font-medium text-muted-foreground">
          No salary data yet
        </p>
        <p className="text-xs text-muted-foreground/70">
          Add employees with salary information to see the distribution.
        </p>
      </div>
    );
  }

  const activeBands = bands.filter((b) => b.count > 0);

  return (
    <div
      data-ocid="dashboard.salary_chart"
      className="flex flex-col sm:flex-row items-center gap-4"
    >
      <div className="w-full sm:w-48 h-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={activeBands}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={36}
              outerRadius={72}
              paddingAngle={3}
              labelLine={false}
              label={renderCustomLabel}
            >
              {activeBands.map((band) => (
                <Cell key={band.label} fill={band.color} fillOpacity={0.9} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "oklch(0.15 0.01 255 / 0.9)",
                border: "1px solid oklch(0.3 0.02 255)",
                borderRadius: "10px",
                fontSize: 12,
                backdropFilter: "blur(12px)",
              }}
              formatter={(val: number, name: string) => [
                `${val} ${t("employees.employees") || "employees"}`,
                name,
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-col gap-2 min-w-0">
        {bands.map((band) => (
          <div key={band.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ background: band.color }}
            />
            <span className="text-xs text-muted-foreground truncate">
              {band.label}
            </span>
            <span className="text-xs font-semibold text-foreground ml-auto tabular-nums">
              {band.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
