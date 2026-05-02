import { useEmployees } from "@/api/employee-api";
import { useLeaveBalance } from "@/api/leave-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { LeaveType } from "@/types";
import { TrendingDown } from "lucide-react";

const LEAVE_COLS: { key: LeaveType; label: string; quota: number }[] = [
  { key: "annual", label: "Annual", quota: 21 },
  { key: "sick", label: "Sick", quota: 12 },
  { key: "personal", label: "Personal", quota: 6 },
  { key: "unpaid", label: "Unpaid", quota: 0 },
];

interface BalanceCellProps {
  quota: number;
  used: number;
  leaveKey: LeaveType;
}

function BalanceCell({ quota, used, leaveKey }: BalanceCellProps) {
  if (leaveKey === "unpaid") {
    return (
      <td className="px-4 py-3 text-center">
        <span className="text-xs text-muted-foreground">
          {used > 0 ? `${used}d` : "—"}
        </span>
      </td>
    );
  }
  const remaining = quota - used;
  const pct =
    quota > 0 ? Math.max(0, Math.min(100, (remaining / quota) * 100)) : 100;
  const isLow = remaining < 2;
  const isCritical = remaining <= 0;

  return (
    <td className="px-4 py-3">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span
            className={cn(
              "font-semibold",
              isCritical
                ? "text-rose-400"
                : isLow
                  ? "text-amber-400"
                  : "text-foreground",
            )}
          >
            {remaining}
            {isLow && !isCritical && (
              <TrendingDown className="inline h-3 w-3 ml-1" />
            )}
            {isCritical && (
              <TrendingDown className="inline h-3 w-3 ml-1 text-rose-400" />
            )}
          </span>
          <span className="text-muted-foreground">
            {used}/{quota}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isCritical
                ? "bg-rose-500"
                : isLow
                  ? "bg-amber-500"
                  : "bg-primary",
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </td>
  );
}

function EmployeeBalanceRow({
  empId,
  name,
  idx,
}: { empId: string; name: string; idx: number }) {
  const { data: balance, isLoading } = useLeaveBalance(empId);

  if (isLoading) {
    return (
      <tr className="border-b border-border/30">
        <td className="px-4 py-3 text-muted-foreground">{name}</td>
        {LEAVE_COLS.map((c) => (
          <td key={c.key} className="px-4 py-3">
            <div className="h-4 bg-muted rounded animate-pulse" />
          </td>
        ))}
      </tr>
    );
  }

  const used = balance?.used ?? ({} as Record<LeaveType, number>);

  return (
    <tr
      key={empId}
      data-ocid={`leave.balance.item.${idx + 1}`}
      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
    >
      <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
        {name}
      </td>
      {LEAVE_COLS.map((col) => (
        <BalanceCell
          key={col.key}
          quota={col.quota}
          used={used[col.key] ?? 0}
          leaveKey={col.key}
        />
      ))}
    </tr>
  );
}

export function LeaveBalanceTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const { data: empData, isLoading } = useEmployees();

  const employees = isAdmin
    ? (empData?.data ?? [])
    : (empData?.data ?? []).filter((e) => e.id === currentUser?.id);

  return (
    <div className="space-y-4" data-ocid="leave.balance.section">
      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-primary" />{" "}
          Healthy
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-amber-500" /> Low
          (&lt; 2 days)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-rose-500" />{" "}
          Exhausted
        </span>
        <span className="ml-auto text-xs">
          {t("leave.balance.format") || "Format: remaining (used / quota)"}
        </span>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        {isLoading ? (
          <LoadingSkeleton variant="table" rows={5} />
        ) : employees.length === 0 ? (
          <div
            data-ocid="leave.balance.empty_state"
            className="flex flex-col items-center justify-center py-12 gap-2 text-center"
          >
            <span className="text-3xl">⚖️</span>
            <p className="text-sm font-medium text-muted-foreground">
              No employees found
            </p>
            <p className="text-xs text-muted-foreground/70">
              Add employees to track their leave balances.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {t("leave.col.employee") || "Employee"}
                  </th>
                  {LEAVE_COLS.map((col) => (
                    <th
                      key={col.key}
                      className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {col.label}
                      {col.quota > 0 && (
                        <span className="ml-1 text-muted-foreground/50 font-normal">
                          /{col.quota}d
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, idx) => (
                  <EmployeeBalanceRow
                    key={emp.id}
                    empId={emp.id}
                    name={`${emp.firstName} ${emp.lastName}`}
                    idx={idx}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
