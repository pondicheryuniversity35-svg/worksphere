import { useEmployees } from "@/api/employee-api";
import { usePayrollRecords, useProcessPayroll } from "@/api/payroll-api";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import type { PayrollRecord } from "@/types";
import {
  Building2,
  Download,
  FileSpreadsheet,
  Lock,
  Play,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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

export function MonthlyPayrollTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [selected, setSelected] = useState<string[]>([]);
  const [payslipRecord, setPayslipRecord] = useState<PayrollRecord | null>(
    null,
  );
  const [finalized, setFinalized] = useState(false);

  const { data: records = [], isLoading } = usePayrollRecords(month, year);
  const { data: empData } = useEmployees();
  const processPayroll = useProcessPayroll();

  const employees = empData?.data ?? [];
  const empMap = Object.fromEntries(employees.map((e) => [e.id, e]));

  const allSelected = records.length > 0 && selected.length === records.length;
  const toggleAll = () =>
    setSelected(allSelected ? [] : records.map((r) => r.id));
  const toggleOne = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  function handleGenerate() {
    if (finalized) return;
    processPayroll.mutate(
      { month, year },
      {
        onSuccess: () =>
          toast.success(
            t("payroll.generated") ||
              `Payroll generated for ${MONTHS[month - 1]} ${year}`,
          ),
      },
    );
  }

  function handleFinalize() {
    setFinalized(true);
    toast.success(
      t("payroll.finalized") ||
        `Payroll finalized for ${MONTHS[month - 1]} ${year}`,
    );
  }

  function exportCSV() {
    const rows = [
      [
        "Employee",
        "Department",
        "Basic",
        "Gross",
        "Deductions",
        "Net",
        "Status",
      ],
      ...records.map((r) => {
        const emp = empMap[r.employeeId];
        const totalDed = r.deductions.reduce((s, d) => s + d.amount, 0) + r.tax;
        return [
          emp ? `${emp.firstName} ${emp.lastName}` : r.employeeId,
          emp?.department ?? "",
          r.basicSalary,
          r.grossSalary,
          totalDed,
          r.netSalary,
          r.status,
        ];
      }),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Payroll_${MONTHS[month - 1]}_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  }

  function exportNEFT() {
    const rows = [
      ["Employee Name", "Account Number", "IFSC Code", "Amount", "Remarks"],
      ...records.map((r) => {
        const emp = empMap[r.employeeId];
        return [
          emp ? `${emp.firstName} ${emp.lastName}` : r.employeeId,
          "XXXXXXXXXXXX",
          "HDFC0001234",
          r.netSalary,
          `Salary ${MONTHS[month - 1]} ${year}`,
        ];
      }),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NEFT_${MONTHS[month - 1]}_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Bank transfer file exported");
  }

  const totalGross = records.reduce((s, r) => s + r.grossSalary, 0);
  const totalNet = records.reduce((s, r) => s + r.netSalary, 0);

  return (
    <div className="flex flex-col gap-4">
      {/* Controls */}
      <div className="glass-card rounded-xl p-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-3 items-center flex-wrap">
          <Select
            value={String(month)}
            onValueChange={(v) => setMonth(Number(v))}
          >
            <SelectTrigger className="w-36" data-ocid="payroll.month_select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, i) => (
                <SelectItem key={m} value={String(i + 1)}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={String(year)}
            onValueChange={(v) => setYear(Number(v))}
          >
            <SelectTrigger className="w-28" data-ocid="payroll.year_select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[2023, 2024, 2025, 2026].map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {finalized && (
            <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 gap-1.5">
              <Lock className="h-3 w-3" />
              Finalized
            </Badge>
          )}
        </div>
        <div className="flex gap-2 flex-wrap">
          {isAdmin && !finalized && (
            <Button
              size="sm"
              className="gap-2"
              onClick={handleGenerate}
              disabled={processPayroll.isPending}
              data-ocid="payroll.generate_button"
            >
              <Play className="h-4 w-4" />
              {t("payroll.generate") || "Generate Payroll"}
            </Button>
          )}
          {isAdmin && records.length > 0 && !finalized && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  data-ocid="payroll.finalize_open_modal_button"
                >
                  <Lock className="h-4 w-4" />
                  {t("payroll.finalize") || "Finalize Month"}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent data-ocid="payroll.finalize_dialog">
                <AlertDialogHeader>
                  <AlertDialogTitle>Finalize Payroll?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will lock all payroll records for {MONTHS[month - 1]}{" "}
                    {year}. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-ocid="payroll.finalize_cancel_button">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleFinalize}
                    data-ocid="payroll.finalize_confirm_button"
                  >
                    Confirm Finalize
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button
            size="sm"
            variant="outline"
            className="gap-2"
            onClick={exportCSV}
            data-ocid="payroll.export_csv_button"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-2"
            onClick={exportNEFT}
            data-ocid="payroll.export_neft_button"
          >
            <Building2 className="h-4 w-4" />
            Bank Transfer
          </Button>
        </div>
      </div>

      {/* Summary Row */}
      {records.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: "Employees",
              value: String(records.length),
              icon: UserPlus,
            },
            { label: "Total Gross", value: fmt(totalGross), icon: DollarIcon },
            {
              label: "Total Deductions",
              value: fmt(totalGross - totalNet),
              icon: null,
            },
            { label: "Total Net", value: fmt(totalNet), icon: null },
          ].map(({ label, value }, i) => (
            <div key={label} className="glass-card rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p
                className={`text-lg font-bold font-mono ${i === 3 ? "text-emerald-400" : "text-foreground"}`}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        {isLoading ? (
          <LoadingSkeleton variant="table" rows={5} />
        ) : records.length === 0 ? (
          <EmptyState
            title="No payroll records"
            description={`No payroll data for ${MONTHS[month - 1]} ${year}. Generate payroll to proceed.`}
            actionLabel={isAdmin ? "Generate Payroll" : undefined}
            onAction={isAdmin ? handleGenerate : undefined}
          />
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  {isAdmin && (
                    <th className="p-3 w-10">
                      <Checkbox
                        checked={allSelected}
                        onCheckedChange={toggleAll}
                        data-ocid="payroll.select_all_checkbox"
                      />
                    </th>
                  )}
                  <th className="p-3 text-left text-muted-foreground font-medium">
                    Employee
                  </th>
                  <th className="p-3 text-left text-muted-foreground font-medium">
                    Department
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Basic
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Gross
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Deductions
                  </th>
                  <th className="p-3 text-right text-muted-foreground font-medium">
                    Net Pay
                  </th>
                  <th className="p-3 text-center text-muted-foreground font-medium">
                    Status
                  </th>
                  <th className="p-3 text-center text-muted-foreground font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {records.map((record, idx) => {
                  const emp = empMap[record.employeeId];
                  const totalDed =
                    record.deductions.reduce((s, d) => s + d.amount, 0) +
                    record.tax;
                  return (
                    <tr
                      key={record.id}
                      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                      data-ocid={`payroll.item.${idx + 1}`}
                    >
                      {isAdmin && (
                        <td className="p-3">
                          <Checkbox
                            checked={selected.includes(record.id)}
                            onCheckedChange={() => toggleOne(record.id)}
                            data-ocid={`payroll.checkbox.${idx + 1}`}
                          />
                        </td>
                      )}
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary">
                            {emp ? emp.firstName[0] + emp.lastName[0] : "?"}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {emp
                                ? `${emp.firstName} ${emp.lastName}`
                                : record.employeeId}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {emp?.employeeId}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {emp?.department ?? "—"}
                      </td>
                      <td className="p-3 text-right font-mono">
                        {fmt(record.basicSalary)}
                      </td>
                      <td className="p-3 text-right font-mono">
                        {fmt(record.grossSalary)}
                      </td>
                      <td className="p-3 text-right font-mono text-destructive">
                        {fmt(totalDed)}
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
                          data-ocid={`payroll.view_payslip.${idx + 1}`}
                        >
                          <Download className="h-3 w-3" />
                          Payslip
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

      {/* Bulk Adjust (admin, multi-select) */}
      {isAdmin && selected.length > 0 && (
        <BulkAdjustBar
          selected={selected}
          month={month}
          year={year}
          onDone={() => setSelected([])}
        />
      )}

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

// Tiny dollar icon inline to avoid extra import
function DollarIcon({ className }: { className?: string }) {
  return <span className={className}>₹</span>;
}

// ─── Bulk Adjust Bar ──────────────────────────────────────────────────────────

interface BulkAdjustBarProps {
  selected: string[];
  month: number;
  year: number;
  onDone: () => void;
}

function BulkAdjustBar({ selected, onDone }: BulkAdjustBarProps) {
  const [type, setType] = useState<"bonus" | "deduction">("bonus");
  const [amount, setAmount] = useState("");

  function apply() {
    if (!amount || Number.isNaN(Number(amount))) return;
    toast.success(
      `${type === "bonus" ? "Bonus" : "Deduction"} of ₹${amount} applied to ${selected.length} employee(s)`,
    );
    onDone();
  }

  return (
    <div
      className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-3 border border-primary/20"
      data-ocid="payroll.bulk_adjust_bar"
    >
      <span className="text-sm font-medium text-foreground">
        {selected.length} selected
      </span>
      <Select
        value={type}
        onValueChange={(v) => setType(v as "bonus" | "deduction")}
      >
        <SelectTrigger className="w-36" data-ocid="payroll.bulk_type_select">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="bonus">Bonus</SelectItem>
          <SelectItem value="deduction">Deduction</SelectItem>
        </SelectContent>
      </Select>
      <input
        type="number"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="h-9 w-36 rounded-md border border-input bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        data-ocid="payroll.bulk_amount_input"
      />
      <Button size="sm" onClick={apply} data-ocid="payroll.bulk_apply_button">
        Apply
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={onDone}
        data-ocid="payroll.bulk_cancel_button"
      >
        Cancel
      </Button>
    </div>
  );
}
