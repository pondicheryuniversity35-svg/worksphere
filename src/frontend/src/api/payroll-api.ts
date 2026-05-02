import { createActor } from "@/backend";
import type { PayrollRecord, SalaryStructure } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendPayrollRecord = import("@/backend").PayrollRecord;
type BackendSalaryStructure = import("@/backend").SalaryStructure;

function mapPayrollRecord(r: BackendPayrollRecord): PayrollRecord {
  const parts = r.month.split("-").map(Number);
  const year = parts[0] ?? new Date().getFullYear();
  const month = parts[1] ?? new Date().getMonth() + 1;
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    month,
    year,
    basicSalary: Number(r.grossSalary),
    allowances: [],
    deductions: [{ type: "tax", amount: Number(r.totalDeductions) }],
    grossSalary: Number(r.grossSalary),
    netSalary: Number(r.netSalary),
    tax: Number(r.totalDeductions),
    status: r.status === "finalized" ? "paid" : "draft",
    processedAt: new Date(Number(r.generatedAt) / 1_000_000).toISOString(),
  };
}

function mapSalaryStructure(s: BackendSalaryStructure): SalaryStructure {
  return {
    employeeId: String(s.employeeId),
    basicSalary: Number(s.base),
    houseRentAllowance: Number(s.hra),
    transportAllowance: Number(s.da),
    medicalAllowance: Number(s.otherAllowances),
    providentFund: Number(s.insuranceDeduction),
    professionalTax: Number(s.taxDeduction),
  };
}

const EMPTY_SALARY: SalaryStructure = {
  employeeId: "",
  basicSalary: 0,
  houseRentAllowance: 0,
  transportAllowance: 0,
  medicalAllowance: 0,
  providentFund: 0,
  professionalTax: 0,
};

function toMonthText(month: number, year: number): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function usePayrollRecords(month?: number, year?: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PayrollRecord[]>({
    queryKey: ["payroll", month, year],
    queryFn: async () => {
      if (!actor) return [];
      const now = new Date();
      const monthText = toMonthText(
        month ?? now.getMonth() + 1,
        year ?? now.getFullYear(),
      );
      const raw = await actor.getPayrollByMonth(monthText);
      return raw.map(mapPayrollRecord);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useEmployeePayroll(employeeId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PayrollRecord[]>({
    queryKey: ["payroll-employee", employeeId],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getSalaryHistory(BigInt(employeeId));
      return raw.map(mapPayrollRecord);
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSalaryStructure(employeeId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SalaryStructure>({
    queryKey: ["salary-structure", employeeId],
    queryFn: async () => {
      if (!actor) return { ...EMPTY_SALARY, employeeId };
      const raw = await actor.getSalaryStructure(BigInt(employeeId));
      if (!raw) return { ...EMPTY_SALARY, employeeId };
      return mapSalaryStructure(raw);
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSaveSalaryStructure() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (s: SalaryStructure) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.saveSalaryStructure({
        employeeId: BigInt(s.employeeId),
        base: BigInt(s.basicSalary),
        hra: BigInt(s.houseRentAllowance),
        da: BigInt(s.transportAllowance),
        otherAllowances: BigInt(s.medicalAllowance),
        insuranceDeduction: BigInt(s.providentFund),
        taxDeduction: BigInt(s.professionalTax),
        loanDeduction: BigInt(0),
        otherDeductions: BigInt(0),
      });
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["salary-structure", vars.employeeId],
      });
    },
  });
}

export function useGeneratePayroll() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ month, year }: { month: number; year: number }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      return actor.generateMonthlyPayroll(toMonthText(month, year));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["payroll"] }),
  });
}

export function useFinalizePayroll() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ month, year }: { month: number; year: number }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      return actor.finalizePayrollMonth(toMonthText(month, year));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payroll"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function usePayslip(employeeId: string, month: number, year: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payslip", employeeId, month, year],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPayslip(BigInt(employeeId), toMonthText(month, year));
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 10 * 60 * 1000,
  });
}

/** @deprecated Use useGeneratePayroll + useFinalizePayroll */
export function useProcessPayroll() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ month, year }: { month: number; year: number }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.generateMonthlyPayroll(toMonthText(month, year));
      await actor.finalizePayrollMonth(toMonthText(month, year));
      return { month, year };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payroll"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}
