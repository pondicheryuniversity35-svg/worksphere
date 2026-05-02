import { useEmployees } from "@/api/employee-api";
import {
  useAllLeaveRequests,
  useApproveLeave,
  useLeaveRequests,
  useRejectLeave,
} from "@/api/leave-api";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { LeaveRequest, LeaveStatus } from "@/types";
import { format } from "date-fns";
import { Calendar, CheckCircle2, Filter, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_COLORS: Record<LeaveStatus, string> = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  rejected: "bg-rose-500/15 text-rose-400 border-rose-500/25",
  cancelled: "bg-muted text-muted-foreground border-border",
};

const LEAVE_TYPE_COLORS: Record<string, string> = {
  annual: "bg-blue-500/10 text-blue-400",
  sick: "bg-rose-500/10 text-rose-400",
  personal: "bg-violet-500/10 text-violet-400",
  maternity: "bg-pink-500/10 text-pink-400",
  paternity: "bg-cyan-500/10 text-cyan-400",
  unpaid: "bg-muted text-muted-foreground",
  emergency: "bg-orange-500/10 text-orange-400",
};

type FilterStatus = "all" | LeaveStatus;

export function LeaveRequestsTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Admins need ALL requests (not just pending); viewers get their own only
  const empId = isAdmin ? undefined : currentUser?.id;
  const allReqResult = useAllLeaveRequests();
  const myReqResult = useLeaveRequests(empId);
  const { data: requests, isLoading } = isAdmin ? allReqResult : myReqResult;
  const { data: empData } = useEmployees();
  const approveMutation = useApproveLeave();
  const rejectMutation = useRejectLeave();

  const employees = empData?.data ?? [];

  const filtered = (requests ?? []).filter(
    (r) => statusFilter === "all" || r.status === statusFilter,
  );

  function getEmployeeName(id: string) {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : id;
  }

  async function handleApprove(req: LeaveRequest) {
    if (!currentUser) return;
    await approveMutation.mutateAsync({
      id: req.id,
      approverId: currentUser.id,
    });
    toast.success(`Leave approved for ${getEmployeeName(req.employeeId)}`);
  }

  async function handleReject() {
    if (!rejectId || !rejectReason.trim()) return;
    await rejectMutation.mutateAsync({ id: rejectId, reason: rejectReason });
    toast.success("Leave request rejected");
    setRejectId(null);
    setRejectReason("");
  }

  const FILTERS: { key: FilterStatus; label: string }[] = [
    { key: "all", label: t("leave.filter.all") || "All" },
    { key: "pending", label: t("leave.filter.pending") || "Pending" },
    { key: "approved", label: t("leave.filter.approved") || "Approved" },
    { key: "rejected", label: t("leave.filter.rejected") || "Rejected" },
  ];

  return (
    <div className="space-y-4" data-ocid="leave.requests.section">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setStatusFilter(f.key)}
            data-ocid={`leave.filter.${f.key}`}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-smooth border",
              statusFilter === f.key
                ? "bg-primary/15 text-primary border-primary/30"
                : "border-border text-muted-foreground hover:text-foreground hover:border-border/80",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        {isLoading ? (
          <LoadingSkeleton variant="table" rows={5} />
        ) : filtered.length === 0 ? (
          <EmptyState
            variant="default"
            title={t("leave.empty.title") || "No leave requests"}
            description={
              t("leave.empty.desc") || "No requests match the selected filter."
            }
          />
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[700px]">
              <thead>
                <tr className="border-b border-border/60">
                  {[
                    {
                      id: "employee",
                      label: t("leave.col.employee") || "Employee",
                    },
                    { id: "type", label: t("leave.col.type") || "Type" },
                    {
                      id: "daterange",
                      label: t("leave.col.daterange") || "Date Range",
                    },
                    { id: "days", label: t("leave.col.days") || "Days" },
                    { id: "reason", label: t("leave.col.reason") || "Reason" },
                    { id: "status", label: t("leave.col.status") || "Status" },
                    {
                      id: "applied",
                      label: t("leave.col.applied") || "Applied",
                    },
                    ...(isAdmin
                      ? [
                          {
                            id: "actions",
                            label: t("leave.col.actions") || "Actions",
                          },
                        ]
                      : []),
                  ].map((col) => (
                    <th
                      key={col.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((req, idx) => (
                  <tr
                    key={req.id}
                    data-ocid={`leave.request.item.${idx + 1}`}
                    className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className="font-medium text-foreground">
                        {getEmployeeName(req.employeeId)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-xs font-medium capitalize",
                          LEAVE_TYPE_COLORS[req.leaveType] ??
                            "bg-muted text-muted-foreground",
                        )}
                      >
                        {req.leaveType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {format(new Date(req.startDate), "dd MMM")}
                          {req.startDate !== req.endDate && (
                            <>
                              {" "}
                              → {format(new Date(req.endDate), "dd MMM yyyy")}
                            </>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-semibold text-foreground">
                      {req.days}
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <p
                        className="truncate text-muted-foreground"
                        title={req.reason}
                      >
                        {req.reason}
                      </p>
                      {req.rejectionReason && (
                        <p
                          className="text-xs text-rose-400 truncate mt-0.5"
                          title={req.rejectionReason}
                        >
                          ↳ {req.rejectionReason}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize",
                          STATUS_COLORS[req.status],
                        )}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(req.createdAt), "dd MMM yyyy")}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        {req.status === "pending" ? (
                          <div className="flex items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
                              onClick={() => handleApprove(req)}
                              disabled={approveMutation.isPending}
                              data-ocid={`leave.approve_button.${idx + 1}`}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                              onClick={() => setRejectId(req.id)}
                              data-ocid={`leave.reject_button.${idx + 1}`}
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reject modal */}
      <Dialog
        open={!!rejectId}
        onOpenChange={(o) => {
          if (!o) {
            setRejectId(null);
            setRejectReason("");
          }
        }}
      >
        <DialogContent data-ocid="leave.reject.dialog">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {t("leave.reject.title") || "Reject Leave Request"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <Label htmlFor="reject-reason">
              {t("leave.reject.reason_label") || "Rejection Reason"}{" "}
              <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="reject-reason"
              placeholder={
                t("leave.reject.reason_placeholder") ||
                "Provide a reason for rejection..."
              }
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={3}
              className="resize-none"
              data-ocid="leave.reject.reason_input"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setRejectId(null);
                setRejectReason("");
              }}
              data-ocid="leave.reject.cancel_button"
            >
              {t("common.cancel") || "Cancel"}
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={!rejectReason.trim() || rejectMutation.isPending}
              data-ocid="leave.reject.confirm_button"
            >
              {t("leave.reject.confirm") || "Reject Leave"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
