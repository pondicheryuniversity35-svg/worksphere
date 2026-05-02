import { useAttendanceRecords } from "@/api/attendance-api";
import { useEmployees } from "@/api/employee-api";
import { AttendanceStatusBadge } from "@/components/attendance/AttendanceStatusBadge";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/hooks/use-translation";
import type { AttendanceRecord, AttendanceSummary, Employee } from "@/types";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";

type SortKey = "name" | "presentDays" | "absentDays" | "lateDays" | "pct";
type SortDir = "asc" | "desc";

interface MonthlySummaryTableProps {
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function computeSummary(
  employeeId: string,
  month: number,
  year: number,
  records: AttendanceRecord[],
): AttendanceSummary {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  const empRecs = records.filter(
    (r) => r.employeeId === employeeId && r.date.startsWith(prefix),
  );
  const presentDays = empRecs.filter((r) => r.status === "present").length;
  const lateDays = empRecs.filter((r) => r.status === "late").length;
  const absentDays = empRecs.filter((r) => r.status === "absent").length;
  const halfDays = empRecs.filter((r) => r.status === "half_day").length;
  const totalDays = getDaysInMonth(month, year);
  const workDays = totalDays - Math.floor(totalDays / 7) * 2;
  const totalWorkHours = empRecs.reduce((a, r) => a + r.workHours, 0);
  const overtimeHours = empRecs.reduce((a, r) => a + r.overtime, 0);
  return {
    employeeId,
    month,
    year,
    totalDays: workDays,
    presentDays: presentDays + lateDays,
    absentDays,
    lateDays,
    halfDays,
    holidays: 0,
    totalWorkHours,
    overtimeHours,
  };
}

interface DrillDownProps {
  employee: Employee;
  month: number;
  year: number;
  records: AttendanceRecord[];
  open: boolean;
  onClose: () => void;
}

function EmployeeDrillDown({
  employee,
  month,
  year,
  records,
  open,
  onClose,
}: DrillDownProps) {
  const { t } = useTranslation();
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  const empRecs = records.filter(
    (r) => r.employeeId === employee.id && r.date.startsWith(prefix),
  );
  const days = getDaysInMonth(month, year);
  const allDays = Array.from({ length: days }, (_, i) => {
    const d = String(i + 1).padStart(2, "0");
    const date = `${prefix}-${d}`;
    const rec = empRecs.find((r) => r.date === date);
    const dow = new Date(`${date}T00:00:00`).getDay();
    return { day: i + 1, date, rec, isWeekend: dow === 0 || dow === 6 };
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-lg glass-card border-border/50 max-h-[80vh] overflow-y-auto scrollbar-thin"
        data-ocid="employee_drill.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            {employee.firstName} {employee.lastName} — {MONTH_NAMES[month - 1]}{" "}
            {year}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-1 mt-2">
          {allDays.map(({ day, date, rec, isWeekend }) => (
            <div
              key={day}
              className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-muted/20 transition-smooth"
            >
              <span className="text-xs text-muted-foreground w-8 shrink-0">
                {new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
                  weekday: "short",
                })}{" "}
                {day}
              </span>
              {rec ? (
                <>
                  <AttendanceStatusBadge status={rec.status} size="sm" />
                  {rec.checkIn && (
                    <span className="text-xs text-muted-foreground ml-auto">
                      In: {rec.checkIn}
                      {rec.checkIn > "09:00" && (
                        <span className="text-amber-400 ml-1">⏰</span>
                      )}
                    </span>
                  )}
                </>
              ) : isWeekend ? (
                <span className="text-xs text-muted-foreground">
                  {t("weekend") || "Weekend"}
                </span>
              ) : (
                <span className="text-xs text-muted-foreground italic">
                  {t("not_marked") || "Not marked"}
                </span>
              )}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function MonthlySummaryTable({
  month,
  year,
  onMonthChange,
}: MonthlySummaryTableProps) {
  const { t } = useTranslation();
  const [drillEmployee, setDrillEmployee] = useState<Employee | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-${String(getDaysInMonth(month, year)).padStart(2, "0")}`;

  const { data: records = [], isLoading: recLoading } = useAttendanceRecords({
    startDate,
    endDate,
  });
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const employees = employeesData?.data ?? [];

  const summaries = useMemo(
    () => employees.map((emp) => computeSummary(emp.id, month, year, records)),
    [employees, month, year, records],
  );

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const sortedEmployees = useMemo(() => {
    return [...employees].sort((a, b) => {
      const sa = summaries.find((s) => s.employeeId === a.id);
      const sb = summaries.find((s) => s.employeeId === b.id);
      if (!sa || !sb) return 0;
      const pctA = sa.totalDays > 0 ? sa.presentDays / sa.totalDays : 0;
      const pctB = sb.totalDays > 0 ? sb.presentDays / sb.totalDays : 0;
      let cmp = 0;
      if (sortKey === "name")
        cmp = `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`,
        );
      else if (sortKey === "presentDays") cmp = sa.presentDays - sb.presentDays;
      else if (sortKey === "absentDays") cmp = sa.absentDays - sb.absentDays;
      else if (sortKey === "lateDays") cmp = sa.lateDays - sb.lateDays;
      else if (sortKey === "pct") cmp = pctA - pctB;
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [employees, summaries, sortKey, sortDir]);

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col)
      return <ArrowUpDown className="h-3 w-3 ml-1 opacity-40" />;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3 ml-1" />
    ) : (
      <ChevronDown className="h-3 w-3 ml-1" />
    );
  }

  function navigate(dir: -1 | 1) {
    let m = month + dir;
    let y = year;
    if (m < 1) {
      m = 12;
      y--;
    }
    if (m > 12) {
      m = 1;
      y++;
    }
    onMonthChange(m, y);
  }

  function exportCSV() {
    const headers = [
      "Employee",
      "ID",
      "Department",
      "Present",
      "Absent",
      "Late",
      "Half Day",
      "Attendance %",
      "Late Arrivals",
    ];
    const rows = employees.map((emp) => {
      const s = summaries.find((s) => s.employeeId === emp.id)!;
      const pct =
        s.totalDays > 0 ? Math.round((s.presentDays / s.totalDays) * 100) : 0;
      return [
        `${emp.firstName} ${emp.lastName}`,
        emp.employeeId,
        emp.department,
        s.presentDays,
        s.absentDays,
        s.lateDays,
        s.halfDays,
        `${pct}%`,
        s.lateDays,
      ];
    });
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${year}-${String(month).padStart(2, "0")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const isLoading = recLoading || empLoading;

  return (
    <div className="space-y-4" data-ocid="monthly_summary.section">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => navigate(-1)}
            data-ocid="monthly_summary.pagination_prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-base font-display font-semibold text-foreground min-w-[140px] text-center">
            {MONTH_NAMES[month - 1]} {year}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => navigate(1)}
            data-ocid="monthly_summary.pagination_next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={exportCSV}
          data-ocid="monthly_summary.export_button"
        >
          <Download className="h-3.5 w-3.5" />
          {t("export_csv") || "Export CSV"}
        </Button>
      </div>

      {/* Table */}
      <div
        className="glass-card rounded-xl overflow-hidden"
        data-ocid="monthly_summary.table"
      >
        <div className="overflow-x-auto scrollbar-thin">
          {isLoading ? (
            <LoadingSkeleton variant="table" rows={5} />
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-border/50 bg-muted/20">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    <button
                      type="button"
                      onClick={() => toggleSort("name")}
                      className="flex items-center hover:text-foreground transition-colors"
                    >
                      {t("employee") || "Employee"}
                      <SortIcon col="name" />
                    </button>
                  </th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-emerald-400">
                    <button
                      type="button"
                      onClick={() => toggleSort("presentDays")}
                      className="flex items-center justify-center w-full hover:text-emerald-300 transition-colors"
                    >
                      {t("present") || "Present"}
                      <SortIcon col="presentDays" />
                    </button>
                  </th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-red-400">
                    <button
                      type="button"
                      onClick={() => toggleSort("absentDays")}
                      className="flex items-center justify-center w-full hover:text-red-300 transition-colors"
                    >
                      {t("absent") || "Absent"}
                      <SortIcon col="absentDays" />
                    </button>
                  </th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-sky-400">
                    {t("half_day") || "Half Day"}
                  </th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    <button
                      type="button"
                      onClick={() => toggleSort("pct")}
                      className="flex items-center justify-center w-full hover:text-foreground transition-colors"
                    >
                      {t("attendance_pct") || "Attendance %"}
                      <SortIcon col="pct" />
                    </button>
                  </th>
                  <th className="text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-amber-400">
                    <button
                      type="button"
                      onClick={() => toggleSort("lateDays")}
                      className="flex items-center justify-center w-full hover:text-amber-300 transition-colors"
                    >
                      {t("late_arrivals") || "Late"}
                      <SortIcon col="lateDays" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedEmployees.map((emp, idx) => {
                  const s = summaries.find((s) => s.employeeId === emp.id) ?? {
                    presentDays: 0,
                    absentDays: 0,
                    lateDays: 0,
                    halfDays: 0,
                    totalDays: 22,
                  };
                  const pct =
                    s.totalDays > 0
                      ? Math.round((s.presentDays / s.totalDays) * 100)
                      : 0;
                  const isGood = pct >= 90;
                  return (
                    <tr
                      key={emp.id}
                      className="border-b border-border/30 hover:bg-muted/20 transition-smooth cursor-pointer"
                      onClick={() => setDrillEmployee(emp)}
                      onKeyUp={(e) => {
                        if (e.key === "Enter" || e.key === " ")
                          setDrillEmployee(emp);
                      }}
                      data-ocid={`monthly_summary.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                            {emp.firstName[0]}
                            {emp.lastName[0]}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {emp.firstName} {emp.lastName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {emp.department}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center text-emerald-400 font-semibold">
                        {s.presentDays}
                      </td>
                      <td className="px-3 py-3 text-center text-red-400 font-semibold">
                        {s.absentDays}
                      </td>
                      <td className="px-3 py-3 text-center text-sky-400 font-semibold">
                        {s.halfDays}
                      </td>
                      <td className="px-3 py-3 text-center">
                        <span
                          className={`flex items-center justify-center gap-1 text-sm font-bold ${pct >= 90 ? "text-emerald-400" : pct >= 75 ? "text-amber-400" : "text-red-400"}`}
                        >
                          {isGood ? (
                            <TrendingUp className="h-3.5 w-3.5" />
                          ) : (
                            <TrendingDown className="h-3.5 w-3.5" />
                          )}
                          {pct}%
                        </span>
                      </td>
                      <td className="px-3 py-3 text-center">
                        {s.lateDays > 0 ? (
                          <span className="text-amber-400 font-semibold flex items-center justify-center gap-1">
                            ⏰ {s.lateDays}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {drillEmployee && (
        <EmployeeDrillDown
          employee={drillEmployee}
          month={month}
          year={year}
          records={records}
          open={!!drillEmployee}
          onClose={() => setDrillEmployee(null)}
        />
      )}
    </div>
  );
}
