import { useEmployees } from "@/api/employee-api";
import { usePayrollRecords } from "@/api/payroll-api";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import { useAuthStore } from "@/store/auth-store";
import type { PayrollRecord } from "@/types";
import { Download } from "lucide-react";
import { useState } from "react";
import { PayslipModal } from "./PayslipModal";

const MONTHS = [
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

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function statusBadge(status: PayrollRecord["status"]) {
  if (status === "paid")
    return (
      <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs">
        Paid
      </Badge>
    );
  if (status === "processed")
    return (
      <Badge className="bg-blue-500/15 text-blue-400 border border-blue-500/20 text-xs">
        Processed
      </Badge>
    );
  return (
    <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/20 text-xs">
      Draft
    </Badge>
  );
}

export function PayslipHistory() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useAuthStore((s) => s.currentUser);
  const [filterEmployee, setFilterEmployee] = useState("all");
  const [filterYear, setFilterYear] = useState("all");
  const [payslipRecord, setPayslipRecord] = useState<PayrollRecord | null>(
    null,
  );

  const { data: records = [], isLoading } = usePayrollRecords();
  const { data: empData } = useEmployees();
  const employees = empData?.data ?? [];
  const empMap = Object.fromEntries(employees.map((e) => [e.id, e]));

  // Viewer: show only own payslips
  const visibleRecords = isAdmin
    ? records
    : records.filter((r) => {
        const emp = employees.find((e) => e.email === currentUser?.email);
        return emp ? r.employeeId === emp.id : false;
      });

  const filtered = visibleRecords.filter((r) => {
    if (filterEmployee !== "all" && r.employeeId !== filterEmployee)
      return false;
    if (filterYear !== "all" && String(r.year) !== filterYear) return false;
    return true;
  });

  const years = [...new Set(records.map((r) => r.year))].sort((a, b) => b - a);

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="glass-card rounded-xl p-4 flex flex-wrap gap-3 items-center">
        {isAdmin && (
          <Select value={filterEmployee} onValueChange={setFilterEmployee}>
            <SelectTrigger
              className="w-52"
              data-ocid="payslip_history.employee_filter"
            >
              <SelectValue placeholder="All Employees" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Employees</SelectItem>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.firstName} {e.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Select value={filterYear} onValueChange={setFilterYear}>
          <SelectTrigger
            className="w-32"
            data-ocid="payslip_history.year_filter"
          >
            <SelectValue placeholder="All Years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map((y) => (
              <SelectItem key={y} value={String(y)}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-muted-foreground ml-auto">
          {filtered.length} record(s)
        </span>
      </div>

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        {isLoading ? (
          <LoadingSkeleton variant="table" rows={5} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No payslips found"
            description="No payslip records match the selected filters."
          />
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  {isAdmin && (
                    <th className="p-3 text-left text-muted-foreground font-medium">
                      Employee
                    </th>
                  )}
                  <th className="p-3 text-left text-muted-foreground font-medium">
                    Month
                  </th>
                  <th className="p-3 text-left text-muted-foreground font-medium">
                    Year
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Gross
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Net Pay
                  </th>
                  <th className="p-3 text-center text-muted-foreground font-medium">
                    Status
                  </th>
                  <th className="p-3 text-center text-muted-foreground font-medium">
                    Download
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((record, idx) => {
                  const emp = empMap[record.employeeId];
                  return (
                    <tr
                      key={record.id}
                      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                      data-ocid={`payslip_history.item.${idx + 1}`}
                    >
                      {isAdmin && (
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="h-7 w-7 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">
                              {emp ? emp.firstName[0] + emp.lastName[0] : "?"}
                            </div>
                            <span className="font-medium text-foreground">
                              {emp
                                ? `${emp.firstName} ${emp.lastName}`
                                : record.employeeId}
                            </span>
                          </div>
                        </td>
                      )}
                      <td className="p-3 text-foreground">
                        {MONTHS[record.month - 1]}
                      </td>
                      <td className="p-3 text-foreground">{record.year}</td>
                      <td className="p-3 text-right font-mono">
                        {fmt(record.grossSalary)}
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-emerald-400">
                        {fmt(record.netSalary)}
                      </td>
                      <td className="p-3 text-center">
                        {statusBadge(record.status)}
                      </td>
                      <td className="p-3 text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="gap-1 text-xs"
                          onClick={() => setPayslipRecord(record)}
                          data-ocid={`payslip_history.download.${idx + 1}`}
                        >
                          <Download className="h-3 w-3" />
                          {t("payroll.download") || "Download"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payslip Modal */}
      {payslipRecord && (
        <PayslipModal
          record={payslipRecord}
          employee={empMap[payslipRecord.employeeId]}
          open={!!payslipRecord}
          onClose={() => setPayslipRecord(null)}
        />
      )}
    </div>
  );
}
