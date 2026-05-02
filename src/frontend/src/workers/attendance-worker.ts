// ─── Attendance Trend Web Worker ─────────────────────────────────────────────

interface AttendanceRecord {
  employeeId: string;
  date: string;
  status: string;
}

interface TrendDay {
  date: string;
  present: number;
  absent: number;
  late: number;
}

interface CalcTrendMessage {
  type: "CALC_TREND";
  records: AttendanceRecord[];
  days: number;
}

self.onmessage = (e: MessageEvent<CalcTrendMessage>) => {
  if (e.data.type !== "CALC_TREND") return;

  const { records, days } = e.data;
  const result: TrendDay[] = [];

  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];

    const dayRecords = records.filter((r) => r.date === dateStr);
    result.push({
      date: dateStr,
      present: dayRecords.filter(
        (r) => r.status === "present" || r.status === "late",
      ).length,
      absent: dayRecords.filter((r) => r.status === "absent").length,
      late: dayRecords.filter((r) => r.status === "late").length,
    });
  }

  self.postMessage({ type: "TREND_RESULT", data: result });
};
