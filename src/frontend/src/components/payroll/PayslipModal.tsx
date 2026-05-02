import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import type { Employee, PayrollRecord } from "@/types";
import { Printer, X } from "lucide-react";
import { PrintablePayslip } from "./PrintablePayslip";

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

interface PayslipModalProps {
  record: PayrollRecord;
  employee?: Employee;
  open: boolean;
  onClose: () => void;
}

export function PayslipModal({
  record,
  employee,
  open,
  onClose,
}: PayslipModalProps) {
  const { t } = useTranslation();
  const monthName = MONTHS[record.month - 1];
  const totalDeductions =
    record.deductions.reduce((s, d) => s + d.amount, 0) + record.tax;

  function handlePrint() {
    // Build a self-contained printable HTML blob and open it in a new tab
    const printable = document.getElementById("payslip-print-content");
    if (!printable) {
      window.print();
      return;
    }
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Payslip ${employee ? `${employee.firstName} ${employee.lastName}` : record.employeeId} - ${monthName} ${record.year}</title><style>*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#fff;color:#1a1a1a}</style></head><body>${printable.innerHTML}</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (win) {
      win.addEventListener("load", () => {
        win.print();
        URL.revokeObjectURL(url);
      });
    } else {
      URL.revokeObjectURL(url);
      window.print();
    }
  }

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(v) => {
          if (!v) onClose();
        }}
      >
        <DialogContent
          className="glass-surface max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin"
          data-ocid="payroll.payslip_dialog"
        >
          <DialogHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-lg font-display font-bold">
                  {t("payroll.payslip") || "Payslip"}
                </DialogTitle>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {monthName} {record.year}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={handlePrint}
                  data-ocid="payroll.print_payslip_button"
                >
                  <Printer className="h-4 w-4" />
                  {t("payroll.download") || "Download PDF"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onClose}
                  data-ocid="payroll.payslip_close_button"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Employee Info */}
          <div className="glass-card rounded-xl p-4 flex flex-wrap gap-4 items-center">
            <div className="h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center text-base font-bold text-primary shrink-0">
              {employee ? employee.firstName[0] + employee.lastName[0] : "?"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground">
                {employee
                  ? `${employee.firstName} ${employee.lastName}`
                  : record.employeeId}
              </p>
              <p className="text-sm text-muted-foreground">
                {employee?.designation} · {employee?.department}
              </p>
              <p className="text-xs text-muted-foreground">{employee?.email}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-muted-foreground">
                {t("payroll.employeeId") || "Employee ID"}
              </p>
              <p className="font-mono text-sm font-medium">
                {employee?.employeeId ?? "—"}
              </p>
              <Badge className="mt-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs">
                {record.status.toUpperCase()}
              </Badge>
            </div>
          </div>

          {/* Earnings */}
          <div className="glass-card rounded-xl p-4">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              {t("payroll.earnings") || "Earnings"}
            </h4>
            <div className="space-y-2">
              <LineItem label="Basic Salary" amount={record.basicSalary} />
              {record.allowances.map((a) => (
                <LineItem
                  key={`allowance-${a.type}`}
                  label={a.type}
                  amount={a.amount}
                />
              ))}
            </div>
            <Separator className="my-3" />
            <LineItem label="Gross Salary" amount={record.grossSalary} bold />
          </div>

          {/* Deductions */}
          <div className="glass-card rounded-xl p-4">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              {t("payroll.deductions") || "Deductions"}
            </h4>
            <div className="space-y-2">
              {record.deductions.map((d) => (
                <LineItem
                  key={`deduction-${d.type}`}
                  label={d.type}
                  amount={d.amount}
                  negative
                />
              ))}
              {record.tax > 0 && (
                <LineItem
                  label="Income Tax (TDS)"
                  amount={record.tax}
                  negative
                />
              )}
            </div>
            <Separator className="my-3" />
            <LineItem
              label="Total Deductions"
              amount={totalDeductions}
              negative
              bold
            />
          </div>

          {/* Net Pay */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {t("payroll.netPay") || "Net Pay"}
                </p>
                <p className="text-2xl font-display font-bold text-emerald-400 font-mono">
                  {fmt(record.netSalary)}
                </p>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <p>Gross: {fmt(record.grossSalary)}</p>
                <p>Deductions: {fmt(totalDeductions)}</p>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="glass-card rounded-xl p-4">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              {t("payroll.bankDetails") || "Bank Details"}
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Account Number
                </p>
                <p className="font-mono">XXXX XXXX XXXX 1234</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  IFSC Code
                </p>
                <p className="font-mono">HDFC0001234</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Bank Name
                </p>
                <p>HDFC Bank</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Payment Mode
                </p>
                <p>NEFT</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hidden container used to generate PDF/print HTML */}
      <div id="payslip-print-content" className="hidden">
        <PrintablePayslip record={record} employee={employee} />
      </div>
    </>
  );
}

function LineItem({
  label,
  amount,
  negative,
  bold,
}: {
  label: string;
  amount: number;
  negative?: boolean;
  bold?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between ${bold ? "font-semibold" : ""}`}
    >
      <span
        className={`text-sm ${bold ? "text-foreground" : "text-muted-foreground"}`}
      >
        {label}
      </span>
      <span
        className={`text-sm font-mono ${negative ? "text-red-600" : "text-foreground"}`}
      >
        {negative ? `- ${fmt(amount)}` : fmt(amount)}
      </span>
    </div>
  );
}
