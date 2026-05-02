import { useAttendanceRecords } from "@/api/attendance-api";
import { useMarkAttendance } from "@/api/attendance-api";
import { useEmployees } from "@/api/employee-api";
import { AttendanceStatusBadge } from "@/components/attendance/AttendanceStatusBadge";
import { MarkAttendanceModal } from "@/components/attendance/MarkAttendanceModal";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import type { AttendanceRecord, AttendanceStatus, Employee } from "@/types";
import { CheckCheck, Clock, Edit2, Plus, UserX } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

interface DailyAttendanceViewProps {
  initialDate?: string;
}

export function DailyAttendanceView({ initialDate }: DailyAttendanceViewProps) {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [date, setDate] = useState(
    initialDate ?? new Date().toISOString().split("T")[0],
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<AttendanceRecord | undefined>();
  const [prefillEmpId, setPrefillEmpId] = useState<string | undefined>();

  const { data: records = [], isLoading: recLoading } = useAttendanceRecords({
    startDate: date,
    endDate: date,
  });
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const markMutation = useMarkAttendance();
  const employees = employeesData?.data ?? [];

  const recordMap = useMemo(() => {
    const m: Record<string, AttendanceRecord> = {};
    for (const r of records) {
      m[r.employeeId] = r;
    }
    return m;
  }, [records]);

  const stats = useMemo(() => {
    const present = records.filter(
      (r: AttendanceRecord) => r.status === "present" || r.status === "late",
    ).length;
    const absent = records.filter(
      (r: AttendanceRecord) => r.status === "absent",
    ).length;
    const late = records.filter(
      (r: AttendanceRecord) => r.status === "late",
    ).length;
    const halfDay = records.filter(
      (r: AttendanceRecord) => r.status === "half_day",
    ).length;
    return { present, absent, late, halfDay, total: employees.length };
  }, [records, employees]);

  function openMarkModal(emp?: Employee) {
    setEditRecord(undefined);
    setPrefillEmpId(emp?.id);
    setModalOpen(true);
  }

  function openEditModal(rec: AttendanceRecord) {
    setEditRecord(rec);
    setPrefillEmpId(undefined);
    setModalOpen(true);
  }

  async function handleBulkMark(status: AttendanceStatus) {
    const unmarkedIds = employees
      .filter((e) => !recordMap[e.id])
      .map((e) => e.id);
    if (unmarkedIds.length === 0) {
      toast.info("All employees already marked");
      return;
    }
    await Promise.all(
      unmarkedIds.map((id) =>
        markMutation.mutateAsync({
          id: `att-${id}-${date}`,
          employeeId: id,
          date,
          status,
          workHours: status === "present" ? 8 : 0,
          overtime: 0,
        }),
      ),
    );
    toast.success(`Marked ${unmarkedIds.length} employees as ${status}`);
  }

  const isLoading = recLoading || empLoading;
  const displayDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-4" data-ocid="daily_attendance.section">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-3">
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-auto bg-input/50"
          data-ocid="daily_attendance.date_input"
        />
        <span className="text-sm text-muted-foreground hidden sm:block">
          {displayDate}
        </span>
        {isAdmin && (
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10"
              onClick={() => handleBulkMark("present")}
              disabled={markMutation.isPending}
              data-ocid="daily_attendance.bulk_present_button"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              {t("bulk_present") || "All Present"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-red-400 border-red-500/30 hover:bg-red-500/10"
              onClick={() => handleBulkMark("absent")}
              disabled={markMutation.isPending}
              data-ocid="daily_attendance.bulk_absent_button"
            >
              <UserX className="h-3.5 w-3.5" />
              {t("bulk_absent") || "All Absent"}
            </Button>
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => openMarkModal()}
              data-ocid="daily_attendance.open_modal_button"
            >
              <Plus className="h-3.5 w-3.5" />
              {t("attendance.mark") || "Mark Attendance"}
            </Button>
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: t("present") || "Present",
            value: stats.present,
            color: "text-emerald-400",
          },
          {
            label: t("absent") || "Absent",
            value: stats.absent,
            color: "text-red-400",
          },
          {
            label: t("late") || "Late",
            value: stats.late,
            color: "text-amber-400",
          },
          {
            label: t("half_day") || "Half Day",
            value: stats.halfDay,
            color: "text-sky-400",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="glass-card rounded-xl px-4 py-3 flex items-center justify-between"
          >
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className={`text-xl font-display font-bold ${color}`}>
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div
        className="glass-card rounded-xl overflow-hidden"
        data-ocid="daily_attendance.table"
      >
        <div className="overflow-x-auto">
          {isLoading ? (
            <LoadingSkeleton variant="table" rows={5} />
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b border-border/50 bg-muted/20">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {t("employee") || "Employee"}
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {t("department") || "Dept"}
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {t("status") || "Status"}
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {t("arrival_time") || "Arrival"}
                  </th>
                  {isAdmin && (
                    <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {t("actions") || "Actions"}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, idx) => {
                  const rec = recordMap[emp.id];
                  const isLate = rec?.checkIn && rec.checkIn > "09:00";
                  return (
                    <tr
                      key={emp.id}
                      className="border-b border-border/30 hover:bg-muted/20 transition-smooth"
                      data-ocid={`daily_attendance.item.${idx + 1}`}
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
                              {emp.employeeId}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">
                        {emp.department}
                      </td>
                      <td className="px-4 py-3">
                        {rec ? (
                          <AttendanceStatusBadge
                            status={rec.status}
                            size="sm"
                          />
                        ) : (
                          <span className="text-xs text-muted-foreground italic">
                            {t("not_marked") || "Not marked"}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {rec?.checkIn ? (
                          <span className="flex items-center gap-1 text-xs">
                            {rec.checkIn}
                            {isLate && (
                              <Clock className="h-3 w-3 text-amber-400" />
                            )}
                          </span>
                        ) : (
                          <span className="text-muted-foreground text-xs">
                            —
                          </span>
                        )}
                      </td>
                      {isAdmin && (
                        <td className="px-4 py-3 text-right">
                          {rec ? (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() => openEditModal(rec)}
                              data-ocid={`daily_attendance.edit_button.${idx + 1}`}
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs gap-1 text-primary"
                              onClick={() => openMarkModal(emp)}
                              data-ocid={`daily_attendance.mark_button.${idx + 1}`}
                            >
                              <Plus className="h-3 w-3" />
                              {t("mark") || "Mark"}
                            </Button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <MarkAttendanceModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditRecord(undefined);
          setPrefillEmpId(undefined);
        }}
        prefillDate={date}
        prefillEmployeeId={prefillEmpId}
        existing={editRecord}
      />
    </div>
  );
}
