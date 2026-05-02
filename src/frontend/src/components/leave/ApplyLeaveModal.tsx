import { useListDepartments } from "@/api/department-api";
import { useEmployees } from "@/api/employee-api";
import { useApplyLeave, useLeaveBalance } from "@/api/leave-api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { LeaveType } from "@/types";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { AlertTriangle, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const LEAVE_TYPES: { value: LeaveType; label: string }[] = [
  { value: "annual", label: "Annual Leave" },
  { value: "sick", label: "Sick Leave" },
  { value: "personal", label: "Personal Leave" },
  { value: "maternity", label: "Maternity Leave" },
  { value: "paternity", label: "Paternity Leave" },
  { value: "unpaid", label: "Unpaid Leave" },
  { value: "emergency", label: "Emergency Leave" },
];

interface ApplyLeaveModalProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}

export function ApplyLeaveModal({ open, onOpenChange }: ApplyLeaveModalProps) {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const { data: empData } = useEmployees();
  const allEmployees = empData?.data ?? [];
  const { data: deptData = [], isLoading: deptsLoading } = useListDepartments();

  // For viewers, pre-fill their department (locked); for admins it starts empty
  const viewerDeptName =
    !isAdmin && currentUser?.department ? currentUser.department : "";

  const [selectedDept, setSelectedDept] = useState<string>(viewerDeptName);
  const [employeeId, setEmployeeId] = useState<string>("");
  const [leaveType, setLeaveType] = useState<LeaveType>("annual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [overrideBalance, setOverrideBalance] = useState(false);

  // Departments from the centralized department store (NOT derived from employees)
  const departments = (deptData as { id: bigint | string; name: string }[]).map(
    (d) => d.name,
  );

  // Employees filtered by selected department
  const filteredEmployees = selectedDept
    ? allEmployees.filter(
        (e) =>
          e.department?.trim().toLowerCase() ===
          selectedDept.trim().toLowerCase(),
      )
    : allEmployees;

  const { data: balance } = useLeaveBalance(
    employeeId || currentUser?.id || "",
  );
  const applyMutation = useApplyLeave();

  // Auto-set employee for viewer
  useEffect(() => {
    if (!isAdmin && currentUser) {
      setEmployeeId(currentUser.id);
    }
  }, [isAdmin, currentUser]);

  // Reset on close
  useEffect(() => {
    if (!open) {
      setLeaveType("annual");
      setStartDate("");
      setEndDate("");
      setReason("");
      setOverrideBalance(false);
      if (isAdmin) {
        setSelectedDept("");
        setEmployeeId("");
      } else {
        setSelectedDept(viewerDeptName);
      }
    }
  }, [open, isAdmin, viewerDeptName]);

  const days =
    startDate && endDate && endDate >= startDate
      ? differenceInCalendarDays(parseISO(endDate), parseISO(startDate)) + 1
      : 0;

  const quota = balance
    ? leaveType === "annual"
      ? balance.annual
      : leaveType === "sick"
        ? balance.sick
        : leaveType === "personal"
          ? balance.personal
          : 0
    : 0;
  const used = balance?.used?.[leaveType] ?? 0;
  const remaining = quota - used;
  const remainingAfter = remaining - days;
  const isOverBalance = days > 0 && remaining < days && leaveType !== "unpaid";

  const canSubmit =
    !!employeeId &&
    !!startDate &&
    !!endDate &&
    endDate >= startDate &&
    days > 0 &&
    !!reason.trim() &&
    (!isOverBalance || isAdmin || overrideBalance);

  async function handleSubmit() {
    if (!canSubmit) return;
    try {
      await applyMutation.mutateAsync({
        employeeId: employeeId,
        leaveTypeId: BigInt(1),
        startDate,
        endDate,
        days,
        reason,
      });
      toast.success(
        t("leave.apply.success") || "Leave request submitted successfully",
      );
      onOpenChange(false);
    } catch {
      toast.error(t("leave.apply.error") || "Failed to submit leave request");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[520px]"
        data-ocid="leave.apply.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            {t("leave.apply.title") || "Apply for Leave"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Step 1 — Department */}
          <div className="space-y-1.5">
            <Label>
              Department <span className="text-destructive">*</span>
            </Label>
            {isAdmin ? (
              <Select
                value={selectedDept}
                onValueChange={(v) => {
                  setSelectedDept(v);
                  setEmployeeId(""); // clear employee when dept changes
                }}
                disabled={deptsLoading}
              >
                <SelectTrigger data-ocid="leave.apply.department_select">
                  <SelectValue
                    placeholder={
                      deptsLoading
                        ? "Loading departments..."
                        : departments.length === 0
                          ? "No departments yet"
                          : "Select department"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {deptsLoading ? (
                    <div className="py-2 px-3 text-xs text-muted-foreground flex items-center gap-2">
                      <svg
                        className="animate-spin h-3 w-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-label="Loading"
                        role="img"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Loading...
                    </div>
                  ) : departments.length === 0 ? (
                    <div className="py-2 px-3 text-xs text-muted-foreground">
                      No departments created yet. Add departments in Settings
                      first.
                    </div>
                  ) : (
                    departments.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            ) : (
              <div
                data-ocid="leave.apply.department_locked"
                className="flex h-9 w-full items-center rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground cursor-not-allowed opacity-70"
              >
                {selectedDept || "Not assigned"}
              </div>
            )}
          </div>

          {/* Step 2 — Employee (admin: filtered dropdown; viewer: locked) */}
          {isAdmin ? (
            <div className="space-y-1.5">
              <Label>
                {t("leave.apply.employee") || "Employee"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Select
                value={employeeId}
                onValueChange={setEmployeeId}
                disabled={!selectedDept}
              >
                <SelectTrigger data-ocid="leave.apply.employee_select">
                  <SelectValue
                    placeholder={
                      selectedDept
                        ? t("leave.apply.select_employee") || "Select employee"
                        : "Select a department first"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {filteredEmployees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      {emp.firstName} {emp.lastName}
                    </SelectItem>
                  ))}
                  {filteredEmployees.length === 0 && selectedDept && (
                    <div className="py-2 px-3 text-xs text-muted-foreground">
                      No employees in this department
                    </div>
                  )}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <div className="space-y-1.5">
              <Label>{t("leave.apply.employee") || "Employee"}</Label>
              <div
                data-ocid="leave.apply.employee_locked"
                className="flex h-9 w-full items-center rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground cursor-not-allowed opacity-70"
              >
                {currentUser?.name ?? "—"}
              </div>
            </div>
          )}

          {/* Step 3 — Leave type */}
          <div className="space-y-1.5">
            <Label>
              {t("leave.apply.type") || "Leave Type"}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Select
              value={leaveType}
              onValueChange={(v) => setLeaveType(v as LeaveType)}
            >
              <SelectTrigger data-ocid="leave.apply.type_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEAVE_TYPES.map((lt) => (
                  <SelectItem key={lt.value} value={lt.value}>
                    {lt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Step 4 — Date range */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>
                {t("leave.apply.start_date") || "Start Date"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (endDate && endDate < e.target.value)
                    setEndDate(e.target.value);
                }}
                min={new Date().toISOString().split("T")[0]}
                data-ocid="leave.apply.start_date_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                {t("leave.apply.end_date") || "End Date"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate || new Date().toISOString().split("T")[0]}
                data-ocid="leave.apply.end_date_input"
              />
            </div>
          </div>

          {/* Days calculated */}
          {days > 0 && (
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">{days}</span>{" "}
              {days === 1 ? "day" : "days"} selected
            </p>
          )}

          {/* Balance preview */}
          {balance && employeeId && leaveType !== "unpaid" && quota > 0 && (
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1.5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5" />
                {t("leave.apply.balance_preview") || "Balance Preview"}
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  {
                    id: "quota",
                    label: "Quota",
                    value: quota,
                    highlight: false,
                  },
                  {
                    id: "used",
                    label: "Used",
                    value: used + (days > 0 ? days : 0),
                    highlight: false,
                  },
                  {
                    id: "remaining",
                    label: "Remaining",
                    value: remainingAfter,
                    highlight: remainingAfter < 2,
                  },
                ].map((item) => (
                  <div key={item.id} className="space-y-0.5">
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <p
                      className={cn(
                        "text-base font-bold font-display",
                        item.highlight ? "text-rose-400" : "text-foreground",
                      )}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Over-balance warning */}
          {isOverBalance && (
            <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-400">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-medium">
                  {t("leave.apply.over_balance") || "Exceeds available balance"}
                </p>
                <p className="text-xs opacity-80">
                  Only {remaining} day{remaining !== 1 ? "s" : ""} remaining.
                  Requesting {days} day{days !== 1 ? "s" : ""}.
                </p>
                {isAdmin && (
                  <label className="flex items-center gap-2 mt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={overrideBalance}
                      onChange={(e) => setOverrideBalance(e.target.checked)}
                      className="accent-primary"
                      data-ocid="leave.apply.override_checkbox"
                    />
                    <span className="text-xs font-medium">
                      {t("leave.apply.override") || "Override balance (admin)"}
                    </span>
                  </label>
                )}
              </div>
            </div>
          )}

          {/* Step 5 — Reason */}
          <div className="space-y-1.5">
            <Label>
              {t("leave.apply.reason") || "Reason"}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Textarea
              placeholder={
                t("leave.apply.reason_placeholder") ||
                "Briefly describe the reason for leave..."
              }
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              className="resize-none"
              data-ocid="leave.apply.reason_textarea"
            />
          </div>

          {/* Attendance sync note */}
          <p className="text-xs text-muted-foreground flex items-center gap-1.5 border-t border-border/40 pt-3">
            <Info className="h-3.5 w-3.5 shrink-0" />
            {t("leave.apply.sync_note") ||
              "Approved leaves will automatically sync with attendance records."}
          </p>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-ocid="leave.apply.cancel_button"
          >
            {t("common.cancel") || "Cancel"}
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit || applyMutation.isPending}
            data-ocid="leave.apply.submit_button"
          >
            {applyMutation.isPending
              ? t("common.submitting") || "Submitting..."
              : t("leave.apply.submit") || "Submit Request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
