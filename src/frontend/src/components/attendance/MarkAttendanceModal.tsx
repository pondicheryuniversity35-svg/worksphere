import { useMarkAttendance } from "@/api/attendance-api";
import { useEmployees } from "@/api/employee-api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import type { AttendanceRecord, AttendanceStatus } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface MarkAttendanceModalProps {
  open: boolean;
  onClose: () => void;
  prefillDate?: string;
  prefillEmployeeId?: string;
  existing?: AttendanceRecord;
}

const STATUSES: { value: AttendanceStatus; label: string }[] = [
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "late", label: "Late" },
  { value: "half_day", label: "Half Day" },
  { value: "holiday", label: "Holiday" },
];

export function MarkAttendanceModal({
  open,
  onClose,
  prefillDate,
  prefillEmployeeId,
  existing,
}: MarkAttendanceModalProps) {
  const { t } = useTranslation();
  const { data: employeesData } = useEmployees();
  const markMutation = useMarkAttendance();

  const [employeeId, setEmployeeId] = useState(prefillEmployeeId ?? "");
  const [date, setDate] = useState(
    prefillDate ?? new Date().toISOString().split("T")[0],
  );
  const [status, setStatus] = useState<AttendanceStatus>("present");
  const [checkIn, setCheckIn] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (existing) {
      setEmployeeId(existing.employeeId);
      setDate(existing.date);
      setStatus(existing.status);
      setCheckIn(existing.checkIn ?? "");
      setNotes(existing.notes ?? "");
    } else {
      setEmployeeId(prefillEmployeeId ?? "");
      setDate(prefillDate ?? new Date().toISOString().split("T")[0]);
      setStatus("present");
      setCheckIn("");
      setNotes("");
    }
  }, [existing, prefillDate, prefillEmployeeId]);

  const isLate = checkIn && checkIn > "09:00";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!employeeId || !date || !status) return;
    await markMutation.mutateAsync({
      id: existing?.id ?? `att-${Date.now()}`,
      employeeId,
      date,
      status,
      checkIn: checkIn || undefined,
      notes: notes || undefined,
      workHours: 8,
      overtime: 0,
    });
    toast.success(
      existing
        ? t("attendance.updated") || "Attendance updated"
        : t("attendance.marked") || "Attendance marked",
    );
    onClose();
  }

  const employees = employeesData?.data ?? [];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-md glass-card border-border/50"
        data-ocid="mark_attendance.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {existing
              ? t("attendance.edit") || "Edit Attendance"
              : t("attendance.mark") || "Mark Attendance"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="att-employee">{t("employee") || "Employee"}</Label>
            <Select
              value={employeeId}
              onValueChange={setEmployeeId}
              disabled={!!prefillEmployeeId && !existing}
            >
              <SelectTrigger
                id="att-employee"
                className="bg-input/50"
                data-ocid="mark_attendance.select"
              >
                <SelectValue
                  placeholder={t("select_employee") || "Select employee"}
                />
              </SelectTrigger>
              <SelectContent>
                {employees.map((emp) => (
                  <SelectItem key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName} — {emp.department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="att-date">{t("date") || "Date"}</Label>
              <Input
                id="att-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-input/50"
                data-ocid="mark_attendance.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="att-status">{t("status") || "Status"}</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as AttendanceStatus)}
              >
                <SelectTrigger
                  id="att-status"
                  className="bg-input/50"
                  data-ocid="mark_attendance.status_select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="att-checkin" className="flex items-center gap-2">
              {t("arrival_time") || "Arrival Time"}
              {isLate && (
                <span className="text-xs text-amber-400 font-normal flex items-center gap-1">
                  ⏰ {t("late") || "Late arrival"}
                </span>
              )}
            </Label>
            <Input
              id="att-checkin"
              type="time"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-input/50"
              data-ocid="mark_attendance.checkin_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="att-notes">
              {t("notes") || "Notes"}{" "}
              <span className="text-muted-foreground text-xs">
                {t("optional") || "(optional)"}
              </span>
            </Label>
            <Textarea
              id="att-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-input/50 resize-none"
              rows={2}
              placeholder={
                t("attendance.notes_placeholder") || "Any remarks..."
              }
              data-ocid="mark_attendance.notes_textarea"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <Button
              type="submit"
              disabled={!employeeId || !date || markMutation.isPending}
              className="flex-1"
              data-ocid="mark_attendance.submit_button"
            >
              {markMutation.isPending
                ? t("saving") || "Saving…"
                : t("save") || "Save"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="mark_attendance.cancel_button"
            >
              {t("cancel") || "Cancel"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
