import { useAttendanceTrend } from "@/api/dashboard-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { useTranslation } from "@/hooks/use-translation";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function AttendanceChart() {
  const { t } = useTranslation();
  const { data, isLoading } = useAttendanceTrend();

  if (isLoading)
    return <LoadingSkeleton variant="card" rows={1} className="h-64" />;

  if (!data || data.length === 0) {
    return (
      <div
        data-ocid="dashboard.attendance_chart.empty_state"
        className="flex flex-col items-center justify-center h-64 text-center gap-2"
      >
        <span className="text-3xl">📅</span>
        <p className="text-sm font-medium text-muted-foreground">
          No attendance data yet
        </p>
        <p className="text-xs text-muted-foreground/70">
          Mark attendance daily to see the trend here.
        </p>
      </div>
    );
  }

  return (
    <div data-ocid="dashboard.attendance_chart" className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="oklch(0.4 0.01 255 / 0.3)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "oklch(0.58 0.01 255)" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "oklch(0.58 0.01 255)" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "oklch(0.15 0.01 255 / 0.9)",
              border: "1px solid oklch(0.3 0.02 255)",
              borderRadius: "10px",
              fontSize: 12,
              backdropFilter: "blur(12px)",
            }}
            labelStyle={{ color: "oklch(0.92 0.01 255)", fontWeight: 600 }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          />
          <Line
            type="monotone"
            dataKey="present"
            stroke="#10b981"
            strokeWidth={2.5}
            dot={{ fill: "#10b981", r: 3 }}
            activeDot={{ r: 5 }}
            name={t("attendance.present") || "Present"}
          />
          <Line
            type="monotone"
            dataKey="absent"
            stroke="#ef4444"
            strokeWidth={2.5}
            dot={{ fill: "#ef4444", r: 3 }}
            activeDot={{ r: 5 }}
            name={t("attendance.absent") || "Absent"}
          />
          <Line
            type="monotone"
            dataKey="late"
            stroke="#f59e0b"
            strokeWidth={2.5}
            dot={{ fill: "#f59e0b", r: 3 }}
            activeDot={{ r: 5 }}
            name={t("attendance.late") || "Late"}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
