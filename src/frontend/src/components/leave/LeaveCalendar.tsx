import { useEmployees } from "@/api/employee-api";
import { useLeaveRequests } from "@/api/leave-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { LeaveRequest } from "@/types";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const LEAVE_TYPE_PALETTE: Record<string, string> = {
  annual: "bg-blue-500/80 text-white",
  sick: "bg-rose-500/80 text-white",
  personal: "bg-violet-500/80 text-white",
  maternity: "bg-pink-500/80 text-white",
  paternity: "bg-cyan-500/80 text-white",
  unpaid: "bg-muted text-foreground",
  emergency: "bg-orange-500/80 text-white",
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getCalendarDays(date: Date) {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  return eachDayOfInterval({ start: calStart, end: calEnd });
}

function getLeavesForDay(day: Date, requests: LeaveRequest[]): LeaveRequest[] {
  return requests.filter((req) => {
    if (req.status !== "approved") return false;
    try {
      return isWithinInterval(day, {
        start: parseISO(req.startDate),
        end: parseISO(req.endDate),
      });
    } catch {
      return false;
    }
  });
}

export function LeaveCalendar() {
  const { t } = useTranslation();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { data: requests, isLoading: leavesLoading } = useLeaveRequests();
  const { data: empData, isLoading: empLoading } = useEmployees();

  const employees = empData?.data ?? [];
  const approved = (requests ?? []).filter((r) => r.status === "approved");
  const calDays = useMemo(() => getCalendarDays(currentMonth), [currentMonth]);

  function getEmployeeName(id: string) {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName.charAt(0)}.` : id;
  }

  const isLoading = leavesLoading || empLoading;

  return (
    <div className="space-y-4" data-ocid="leave.calendar.section">
      {/* Nav */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold font-display text-foreground">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCurrentMonth((d) => addMonths(d, -1))}
            data-ocid="leave.calendar.prev_button"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs"
            onClick={() => setCurrentMonth(new Date())}
            data-ocid="leave.calendar.today_button"
          >
            {t("leave.calendar.today") || "Today"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCurrentMonth((d) => addMonths(d, 1))}
            data-ocid="leave.calendar.next_button"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(LEAVE_TYPE_PALETTE).map(([type, cls]) => (
          <span
            key={type}
            className={cn(
              "px-2 py-0.5 rounded text-xs font-medium capitalize",
              cls,
            )}
          >
            {type}
          </span>
        ))}
      </div>

      {isLoading ? (
        <LoadingSkeleton variant="card" rows={6} />
      ) : (
        <div className="glass-card rounded-xl overflow-hidden">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 border-b border-border/60">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="px-2 py-2.5 text-center text-xs font-semibold text-muted-foreground"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7">
            {calDays.map((day) => {
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isToday = isSameDay(day, new Date());
              const leavesOnDay = getLeavesForDay(day, approved);
              const dayKey = format(day, "yyyy-MM-dd");

              return (
                <div
                  key={dayKey}
                  className={cn(
                    "min-h-[80px] p-1.5 border-r border-b border-border/30 transition-colors",
                    !isCurrentMonth && "bg-muted/20",
                    isToday && "bg-primary/5",
                  )}
                >
                  <div
                    className={cn(
                      "text-xs font-medium mb-1 flex items-center justify-center w-6 h-6 rounded-full mx-auto",
                      isToday
                        ? "bg-primary text-primary-foreground font-bold"
                        : isCurrentMonth
                          ? "text-foreground"
                          : "text-muted-foreground/40",
                    )}
                  >
                    {format(day, "d")}
                  </div>

                  <div className="space-y-0.5">
                    {leavesOnDay.slice(0, 3).map((leave) => (
                      <div
                        key={leave.id}
                        title={`${getEmployeeName(leave.employeeId)} — ${leave.leaveType}`}
                        className={cn(
                          "px-1.5 py-0.5 rounded text-[10px] leading-tight truncate font-medium cursor-default",
                          LEAVE_TYPE_PALETTE[leave.leaveType] ??
                            "bg-muted text-foreground",
                        )}
                      >
                        {getEmployeeName(leave.employeeId)}
                      </div>
                    ))}
                    {leavesOnDay.length > 3 && (
                      <div className="px-1.5 py-0.5 rounded text-[10px] leading-tight bg-muted text-muted-foreground">
                        +{leavesOnDay.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Month summary */}
      {!isLoading && (
        <div className="glass-card rounded-xl p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {t("leave.calendar.month_summary") || "Approved Leaves This Month"}
          </p>
          {approved.filter(
            (r) =>
              isWithinInterval(parseISO(r.startDate), {
                start: startOfMonth(currentMonth),
                end: endOfMonth(currentMonth),
              }) ||
              isWithinInterval(parseISO(r.endDate), {
                start: startOfMonth(currentMonth),
                end: endOfMonth(currentMonth),
              }),
          ).length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No approved leaves this month.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {approved
                .filter(
                  (r) =>
                    isWithinInterval(parseISO(r.startDate), {
                      start: startOfMonth(currentMonth),
                      end: endOfMonth(currentMonth),
                    }) ||
                    isWithinInterval(parseISO(r.endDate), {
                      start: startOfMonth(currentMonth),
                      end: endOfMonth(currentMonth),
                    }),
                )
                .map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center gap-1.5 text-xs border border-border/60 rounded-lg px-2.5 py-1.5 bg-card/60"
                  >
                    <span
                      className={cn(
                        "inline-block h-2 w-2 rounded-full",
                        r.leaveType === "annual"
                          ? "bg-blue-500"
                          : r.leaveType === "sick"
                            ? "bg-rose-500"
                            : "bg-violet-500",
                      )}
                    />
                    <span className="font-medium text-foreground">
                      {getEmployeeName(r.employeeId)}
                    </span>
                    <span className="text-muted-foreground">
                      {format(parseISO(r.startDate), "MMM d")}–
                      {format(parseISO(r.endDate), "d")}
                    </span>
                    <span className="capitalize text-muted-foreground">
                      ({r.leaveType})
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
