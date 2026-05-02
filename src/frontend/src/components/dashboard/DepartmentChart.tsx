import { useDepartmentHeadcount } from "@/api/dashboard-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { useTranslation } from "@/hooks/use-translation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function DepartmentChart() {
  const { t } = useTranslation();
  const { data, isLoading } = useDepartmentHeadcount();

  if (isLoading)
    return <LoadingSkeleton variant="card" rows={1} className="h-56" />;

  if (!data || data.length === 0) {
    return (
      <div
        data-ocid="dashboard.department_chart.empty_state"
        className="flex flex-col items-center justify-center h-56 text-center gap-2"
      >
        <span className="text-3xl">🏢</span>
        <p className="text-sm font-medium text-muted-foreground">
          No department data yet
        </p>
        <p className="text-xs text-muted-foreground/70">
          Create departments and add employees to see the distribution here.
        </p>
      </div>
    );
  }

  return (
    <div data-ocid="dashboard.department_chart" className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 4, right: 8, left: -24, bottom: 0 }}
          barCategoryGap="30%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="oklch(0.4 0.01 255 / 0.3)"
            vertical={false}
          />
          <XAxis
            dataKey="department"
            tick={{ fontSize: 10, fill: "oklch(0.58 0.01 255)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "oklch(0.58 0.01 255)" }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              background: "oklch(0.15 0.01 255 / 0.9)",
              border: "1px solid oklch(0.3 0.02 255)",
              borderRadius: "10px",
              fontSize: 12,
              backdropFilter: "blur(12px)",
            }}
            cursor={{ fill: "oklch(0.5 0.01 255 / 0.1)" }}
            formatter={(val: number) => [
              val,
              t("employees.employees") || "Employees",
            ]}
            labelStyle={{ color: "oklch(0.92 0.01 255)", fontWeight: 600 }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {data?.map((entry) => (
              <Cell
                key={entry.department}
                fill={entry.color}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
