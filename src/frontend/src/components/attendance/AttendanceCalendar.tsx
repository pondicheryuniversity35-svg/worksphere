import { useAttendanceRecords } from "@/api/attendance-api";
import { useEmployees } from "@/api/employee-api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AttendanceRecord, Employee } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { StatusDot } from "./AttendanceStatusBadge";

interface AttendanceCalendarProps {
  month: number;
  year: number;
  onMonthChange: (month: number, year: number) => void;
  onDaySelect: (date: string) => void;
}

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfWeek(month: number, year: number) {
  return new Date(year, month - 1, 1).getDay();
}

function buildCalendarGrid(month: number, year: number) {
  const days = getDaysInMonth(month, year);
  const firstDay = getFirstDayOfWeek(month, year);
  const grid: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= days; d++) grid.push(d);
  while (grid.length % 7 !== 0) grid.push(null);
  return grid;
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
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface DayStats {
  present: string[];
  absent: string[];
  late: string[];
  half_day: string[];
}

export function AttendanceCalendar({
  month,
  year,
  onMonthChange,
  onDaySelect,
}: AttendanceCalendarProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-${String(getDaysInMonth(month, year)).padStart(2, "0")}`;

  const { data: records = [] } = useAttendanceRecords({ startDate, endDate });
  const { data: employeesData } = useEmployees();
  const employees = employeesData?.data ?? [];

  const statsMap = useMemo(() => {
    const map: Record<string, DayStats> = {};
    for (const r of records) {
      if (!map[r.date])
        map[r.date] = { present: [], absent: [], late: [], half_day: [] };
      if (r.status === "present") map[r.date].present.push(r.employeeId);
      else if (r.status === "absent") map[r.date].absent.push(r.employeeId);
      else if (r.status === "late") map[r.date].late.push(r.employeeId);
      else if (r.status === "half_day") map[r.date].half_day.push(r.employeeId);
    }
    return map;
  }, [records]);

  const employeeMap = useMemo(() => {
    const m: Record<string, Employee> = {};
    for (const e of employees) {
      m[e.id] = e;
    }
    return m;
  }, [employees]);

  const grid = buildCalendarGrid(month, year);
  const today = new Date();
  const isCurrentMonth =
    today.getMonth() + 1 === month && today.getFullYear() === year;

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
    setSelectedDay(null);
  }

  function handleDayClick(day: number) {
    setSelectedDay(day);
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    onDaySelect(dateStr);
  }

  const selectedDate = selectedDay
    ? `${year}-${String(month).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`
    : null;
  const selectedStats = selectedDate ? statsMap[selectedDate] : null;
  const allEmpIds: string[] = selectedStats
    ? [
        ...new Set([
          ...selectedStats.present,
          ...selectedStats.absent,
          ...selectedStats.late,
          ...selectedStats.half_day,
        ]),
      ]
    : [];

  return (
    <div className="space-y-4" data-ocid="attendance_calendar.section">
      {/* Month nav */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-display font-semibold text-foreground">
          {MONTH_NAMES[month - 1]} {year}
        </h2>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => navigate(-1)}
            data-ocid="attendance_calendar.pagination_prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs px-2"
            onClick={() => {
              onMonthChange(today.getMonth() + 1, today.getFullYear());
              setSelectedDay(null);
            }}
            data-ocid="attendance_calendar.today_button"
          >
            Today
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => navigate(1)}
            data-ocid="attendance_calendar.pagination_next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-border/50">
          {DAY_NAMES.map((d) => (
            <div
              key={d}
              className="py-2 text-center text-xs font-medium text-muted-foreground"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7">
          {grid.map((day, idx) => {
            const cellKey =
              day != null
                ? `day-${day}`
                : `empty-col${idx % 7}-row${Math.floor(idx / 7)}`;
            if (!day)
              return (
                <div
                  key={cellKey}
                  className="min-h-[80px] border-b border-r border-border/20 bg-muted/10"
                />
              );

            const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const stats = statsMap[dateStr];
            const isToday = isCurrentMonth && day === today.getDate();
            const isSelected = selectedDay === day;
            const isWeekend = new Date(year, month - 1, day).getDay() % 6 === 0;

            return (
              <button
                type="button"
                key={cellKey}
                onClick={() => handleDayClick(day)}
                data-ocid={`attendance_calendar.day.${day}`}
                className={cn(
                  "min-h-[80px] p-1.5 text-left border-b border-r border-border/20 transition-smooth",
                  "hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isSelected &&
                    "bg-primary/10 ring-1 ring-inset ring-primary/30",
                  isWeekend && !isSelected && "bg-muted/20",
                )}
              >
                <div className="flex flex-col h-full gap-1">
                  <span
                    className={cn(
                      "text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full",
                      isToday
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground",
                      isWeekend && !isToday && "text-muted-foreground",
                    )}
                  >
                    {day}
                  </span>
                  {stats && (
                    <div className="flex flex-wrap gap-0.5 mt-0.5">
                      {stats.present.slice(0, 3).map((id) => (
                        <StatusDot key={`p-${id}`} status="present" />
                      ))}
                      {stats.late.slice(0, 2).map((id) => (
                        <StatusDot key={`l-${id}`} status="late" />
                      ))}
                      {stats.absent.slice(0, 2).map((id) => (
                        <StatusDot key={`a-${id}`} status="absent" />
                      ))}
                      {stats.half_day.slice(0, 1).map((id) => (
                        <StatusDot key={`h-${id}`} status="half_day" />
                      ))}
                    </div>
                  )}
                  {stats && (
                    <div className="mt-auto text-[10px] text-muted-foreground leading-none">
                      {`${stats.present.length + stats.late.length}/${stats.present.length + stats.late.length + stats.absent.length + stats.half_day.length}`}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 px-1 text-xs text-muted-foreground">
        {[
          { status: "present" as const, label: "Present" },
          { status: "late" as const, label: "Late" },
          { status: "absent" as const, label: "Absent" },
          { status: "half_day" as const, label: "Half Day" },
        ].map(({ status, label }) => (
          <span key={status} className="flex items-center gap-1.5">
            <StatusDot status={status} />
            {label}
          </span>
        ))}
      </div>

      {/* Day drill-down panel */}
      {selectedDate && (
        <div
          className="glass-card rounded-xl p-4 space-y-3 border-border/50"
          data-ocid="attendance_calendar.day_panel"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                "en-IN",
                { weekday: "long", day: "numeric", month: "long" },
              )}
            </h3>
            <div className="flex gap-2 text-xs">
              <span className="text-emerald-400">
                {(selectedStats?.present.length ?? 0) +
                  (selectedStats?.late.length ?? 0)}{" "}
                present
              </span>
              <span className="text-red-400">
                {selectedStats?.absent.length ?? 0} absent
              </span>
            </div>
          </div>
          {allEmpIds.length === 0 ? (
            <p className="text-xs text-muted-foreground py-2">
              No records for this day.
            </p>
          ) : (
            <div className="space-y-1.5 max-h-48 overflow-y-auto scrollbar-thin">
              {allEmpIds.map((empId) => {
                const emp = employeeMap[empId];
                const rec = records.find(
                  (r: AttendanceRecord) =>
                    r.employeeId === empId && r.date === selectedDate,
                );
                if (!rec) return null;
                return (
                  <div
                    key={empId}
                    className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-muted/30 transition-smooth"
                  >
                    <StatusDot status={rec.status} />
                    <span className="text-sm font-medium text-foreground min-w-0 truncate">
                      {emp ? `${emp.firstName} ${emp.lastName}` : empId}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto shrink-0">
                      {emp?.department}
                    </span>
                    {rec.checkIn && (
                      <span className="text-xs text-muted-foreground shrink-0">
                        {rec.checkIn}
                        {rec.checkIn > "09:00" && (
                          <span className="text-amber-400 ml-1">⏰</span>
                        )}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
