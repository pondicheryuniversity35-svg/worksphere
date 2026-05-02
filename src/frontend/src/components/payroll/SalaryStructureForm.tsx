import { useEmployees } from "@/api/employee-api";
import { useSalaryStructure, useSaveSalaryStructure } from "@/api/payroll-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import { Calculator, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

interface StructureForm {
  basicSalary: number;
  hra: number;
  da: number;
  transport: number;
  medical: number;
  otherAllowance: number;
  providentFund: number;
  professionalTax: number;
  incomeTax: number;
  insurance: number;
  loan: number;
  otherDeduction: number;
}

const DEFAULT_FORM: StructureForm = {
  basicSalary: 0,
  hra: 0,
  da: 0,
  transport: 0,
  medical: 0,
  otherAllowance: 0,
  providentFund: 0,
  professionalTax: 200,
  incomeTax: 0,
  insurance: 0,
  loan: 0,
  otherDeduction: 0,
};

export function SalaryStructureForm() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [form, setForm] = useState<StructureForm>(DEFAULT_FORM);

  const { data: empData } = useEmployees();
  const { data: structure, isLoading } = useSalaryStructure(selectedEmployee);
  const saveStructure = useSaveSalaryStructure();

  const employees = empData?.data ?? [];

  // Seed form when structure loads
  useEffect(() => {
    if (!structure) return;
    setForm({
      basicSalary: structure.basicSalary,
      hra: structure.houseRentAllowance,
      da: 0,
      transport: structure.transportAllowance,
      medical: structure.medicalAllowance,
      otherAllowance: 0,
      providentFund: structure.providentFund,
      professionalTax: structure.professionalTax,
      incomeTax: 0,
      insurance: 0,
      loan: 0,
      otherDeduction: 0,
    });
  }, [structure]);

  const grossSalary =
    form.basicSalary +
    form.hra +
    form.da +
    form.transport +
    form.medical +
    form.otherAllowance;
  const totalDeductions =
    form.providentFund +
    form.professionalTax +
    form.incomeTax +
    form.insurance +
    form.loan +
    form.otherDeduction;
  const netSalary = grossSalary - totalDeductions;

  function set(field: keyof StructureForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: Number(value) || 0 }));
  }

  function handleSave() {
    if (!selectedEmployee) {
      toast.error("Please select an employee first");
      return;
    }
    const empName =
      employees.find((e) => e.id === selectedEmployee)?.firstName ??
      selectedEmployee;
    saveStructure.mutate(
      {
        employeeId: selectedEmployee,
        basicSalary: form.basicSalary,
        houseRentAllowance: form.hra,
        transportAllowance: form.transport,
        medicalAllowance: form.medical,
        providentFund: form.providentFund,
        professionalTax: form.professionalTax,
      },
      {
        onSuccess: () => toast.success(`Salary structure saved for ${empName}`),
        onError: () => toast.error("Failed to save salary structure"),
      },
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Employee Selector */}
      <div className="glass-card rounded-xl p-4 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-48">
          <Label className="mb-1.5 text-xs text-muted-foreground">
            {t("payroll.selectEmployee") || "Select Employee"}
          </Label>
          <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
            <SelectTrigger data-ocid="salary_structure.employee_select">
              <SelectValue placeholder="Choose employee…" />
            </SelectTrigger>
            <SelectContent>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.firstName} {e.lastName} — {e.employeeId}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {selectedEmployee && isAdmin && (
          <Button
            className="gap-2"
            onClick={handleSave}
            disabled={saveStructure.isPending}
            data-ocid="salary_structure.save_button"
          >
            <Save className="h-4 w-4" />
            {saveStructure.isPending
              ? "Saving…"
              : t("payroll.saveStructure") || "Save Structure"}
          </Button>
        )}
      </div>

      {selectedEmployee && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Earnings */}
          <div className="glass-card rounded-xl p-4 space-y-4 lg:col-span-1">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
              {t("payroll.earnings") || "Earnings"}
            </h4>
            <FormField
              label="Basic Salary"
              value={form.basicSalary}
              onChange={(v) => set("basicSalary", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.basic_input"
            />
            <FormField
              label="HRA"
              value={form.hra}
              onChange={(v) => set("hra", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.hra_input"
            />
            <FormField
              label="Dearness Allowance (DA)"
              value={form.da}
              onChange={(v) => set("da", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.da_input"
            />
            <FormField
              label="Transport Allowance"
              value={form.transport}
              onChange={(v) => set("transport", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.transport_input"
            />
            <FormField
              label="Medical Allowance"
              value={form.medical}
              onChange={(v) => set("medical", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.medical_input"
            />
            <FormField
              label="Other Allowances"
              value={form.otherAllowance}
              onChange={(v) => set("otherAllowance", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.other_allowance_input"
            />
          </div>

          {/* Deductions */}
          <div className="glass-card rounded-xl p-4 space-y-4 lg:col-span-1">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-400 inline-block" />
              {t("payroll.deductions") || "Deductions"}
            </h4>
            <FormField
              label="Provident Fund (PF)"
              value={form.providentFund}
              onChange={(v) => set("providentFund", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.pf_input"
            />
            <FormField
              label="Professional Tax"
              value={form.professionalTax}
              onChange={(v) => set("professionalTax", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.pt_input"
            />
            <FormField
              label="Income Tax (TDS)"
              value={form.incomeTax}
              onChange={(v) => set("incomeTax", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.tax_input"
            />
            <FormField
              label="Insurance"
              value={form.insurance}
              onChange={(v) => set("insurance", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.insurance_input"
            />
            <FormField
              label="Loan EMI"
              value={form.loan}
              onChange={(v) => set("loan", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.loan_input"
            />
            <FormField
              label="Other Deductions"
              value={form.otherDeduction}
              onChange={(v) => set("otherDeduction", v)}
              disabled={!isAdmin || isLoading}
              ocid="salary_structure.other_deduction_input"
            />
          </div>

          {/* Live Preview */}
          <div className="glass-card rounded-xl p-4 space-y-4 lg:col-span-1">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Calculator className="h-4 w-4 text-primary" />
              {t("payroll.preview") || "Calculation Preview"}
            </h4>
            <div className="space-y-3">
              <PreviewLine label="Basic Salary" value={fmt(form.basicSalary)} />
              <PreviewLine
                label="Total Allowances"
                value={fmt(
                  form.hra +
                    form.da +
                    form.transport +
                    form.medical +
                    form.otherAllowance,
                )}
                color="text-emerald-400"
              />
              <Separator />
              <PreviewLine label="Gross Salary" value={fmt(grossSalary)} bold />
              <Separator />
              <PreviewLine
                label="Total Deductions"
                value={fmt(totalDeductions)}
                color="text-red-400"
              />
              <Separator />
              <PreviewLine
                label="Net Salary"
                value={fmt(netSalary)}
                bold
                color="text-emerald-400"
                large
              />
            </div>
            {!isAdmin && (
              <p className="text-xs text-muted-foreground text-center mt-4">
                {t("payroll.viewOnly") ||
                  "View only — contact admin to make changes"}
              </p>
            )}
          </div>
        </div>
      )}

      {!selectedEmployee && (
        <div
          className="glass-card rounded-xl py-16 flex flex-col items-center justify-center gap-3 text-center"
          data-ocid="salary_structure.empty_state"
        >
          <div className="h-14 w-14 rounded-2xl bg-amber-500/10 flex items-center justify-center">
            <Calculator className="h-7 w-7 text-amber-400" />
          </div>
          <p className="font-medium text-foreground">
            {t("payroll.selectToView") ||
              "Select an employee to view or edit salary structure"}
          </p>
          <p className="text-sm text-muted-foreground max-w-xs">
            {t("payroll.structureHelp") ||
              "Configure base salary, allowances, and deductions. Net pay preview updates in real-time."}
          </p>
        </div>
      )}
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  disabled,
  ocid,
}: {
  label: string;
  value: number;
  onChange: (v: string) => void;
  disabled?: boolean;
  ocid: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          ₹
        </span>
        <Input
          type="number"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="pl-7 font-mono text-sm"
          placeholder="0"
          data-ocid={ocid}
        />
      </div>
    </div>
  );
}

function PreviewLine({
  label,
  value,
  bold,
  color,
  large,
}: {
  label: string;
  value: string;
  bold?: boolean;
  color?: string;
  large?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`text-sm ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}
      >
        {label}
      </span>
      <span
        className={`font-mono ${large ? "text-lg font-bold" : "text-sm"} ${color ?? (bold ? "text-foreground" : "text-foreground")}`}
      >
        {value}
      </span>
    </div>
  );
}
