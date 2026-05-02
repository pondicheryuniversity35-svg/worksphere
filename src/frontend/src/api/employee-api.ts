import { createActor } from "@/backend";
import type { EmployeeFilter } from "@/backend";
import type {
  BenchedEmployee,
  Employee,
  EmployeeFilters,
  PaginatedResponse,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendEmployee = import("@/backend").Employee;

function mapEmployee(e: BackendEmployee): Employee {
  const nameParts = e.name.trim().split(" ");
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ");
  return {
    id: String(e.id),
    employeeId: String(e.id),
    firstName,
    lastName,
    email: e.email,
    phone: e.phone,
    department: e.department,
    designation: e.designation,
    employmentType: "full_time",
    status: e.status === "active" ? "active" : "inactive",
    gender: "prefer_not_to_say",
    dateOfBirth: "",
    joinDate: e.hireDate,
    salary: Number(e.salary),
    address: e.address,
    skills: [],
    createdAt: e.hireDate,
    updatedAt: e.hireDate,
  };
}

function employeeToInput(
  data: Partial<Employee>,
): import("@/backend").EmployeeInput {
  const { EmployeeStatus } = require("@/backend") as typeof import("@/backend");
  return {
    name: `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim(),
    email: data.email ?? "",
    phone: data.phone ?? "",
    department: data.department ?? "",
    designation: data.designation ?? "",
    hireDate: data.joinDate ?? new Date().toISOString().split("T")[0],
    salary: BigInt(Math.round(data.salary ?? 0)),
    bankAccount: "",
    address: data.address ?? "",
    status:
      data.status === "active"
        ? EmployeeStatus.active
        : EmployeeStatus.inactive,
  };
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useEmployees(filters?: EmployeeFilters) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PaginatedResponse<Employee>>({
    queryKey: ["employees", filters],
    queryFn: async () => {
      if (!actor)
        return {
          data: [],
          meta: { page: 1, pageSize: 20, total: 0, totalPages: 0 },
        };
      const filter: EmployeeFilter = {
        includeBenched: false,
        name: filters?.search ?? undefined,
        department: filters?.department ?? undefined,
        status:
          filters?.status === "active"
            ? ("active" as import("@/backend").EmployeeStatus)
            : filters?.status === "inactive"
              ? ("inactive" as import("@/backend").EmployeeStatus)
              : undefined,
      };
      const raw =
        filters?.search || filters?.department || filters?.status
          ? await actor.searchEmployees(filter)
          : await actor.listEmployees();
      const data = raw.map(mapEmployee);
      return {
        data,
        meta: {
          page: 1,
          pageSize: data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useEmployee(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Employee | undefined>({
    queryKey: ["employee", id],
    queryFn: async () => {
      if (!actor) return undefined;
      const raw = await actor.getEmployee(BigInt(id));
      return raw ? mapEmployee(raw) : undefined;
    },
    enabled: !!actor && !isFetching && !!id,
    staleTime: 2 * 60 * 1000,
  });
}

export function useCreateEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Employee>) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const input = employeeToInput(data);
      const id = await actor.createEmployee(input);
      return { ...data, id: String(id) } as Employee;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useUpdateEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Employee>;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.updateEmployee(BigInt(id), employeeToInput(data));
      return { ...data, id } as Employee;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useDeleteEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.deleteEmployee(BigInt(id));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useBenchedEmployees() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BenchedEmployee[]>({
    queryKey: ["employees", "benched"],
    queryFn: async () => {
      if (!actor) return [];
      const pairs = await actor.listBenchedEmployees();
      return pairs.map(([emp, bench]) => ({
        employee: mapEmployee(emp),
        bench: {
          employeeId: String(bench.employeeId),
          benchDate: new Date(
            Number(bench.benchDate) / 1_000_000,
          ).toISOString(),
          reason: bench.reason ?? null,
        },
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useBenchEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      reason,
    }: {
      id: string;
      reason: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.benchEmployee(BigInt(id), reason || null);
      if (result.__kind__ === "err")
        throw new Error((result as { __kind__: "err"; err: string }).err);
      return { id, reason };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useRestoreEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.restoreEmployee(BigInt(id));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useDepartments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<{ id: string; name: string }[]>({
    queryKey: ["departments"],
    queryFn: async () => {
      if (!actor) return [];
      const depts = await actor.listDepartments();
      return depts.map((d) => ({ id: String(d.id), name: d.name }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
