import { aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, ab as createActor } from "./index-BClJqh9G.js";
import { u as useMutation } from "./index-CQct6_0e.js";
function mapEmployee(e) {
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
    updatedAt: e.hireDate
  };
}
function employeeToInput(data) {
  const { EmployeeStatus } = require("@/backend");
  return {
    name: `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim(),
    email: data.email ?? "",
    phone: data.phone ?? "",
    department: data.department ?? "",
    designation: data.designation ?? "",
    hireDate: data.joinDate ?? (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    salary: BigInt(Math.round(data.salary ?? 0)),
    bankAccount: "",
    address: data.address ?? "",
    status: data.status === "active" ? EmployeeStatus.active : EmployeeStatus.inactive
  };
}
function useEmployees(filters) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["employees", filters],
    queryFn: async () => {
      if (!actor)
        return {
          data: [],
          meta: { page: 1, pageSize: 20, total: 0, totalPages: 0 }
        };
      const filter = {
        includeBenched: false,
        name: (filters == null ? void 0 : filters.search) ?? void 0,
        department: (filters == null ? void 0 : filters.department) ?? void 0,
        status: (filters == null ? void 0 : filters.status) === "active" ? "active" : (filters == null ? void 0 : filters.status) === "inactive" ? "inactive" : void 0
      };
      const raw = (filters == null ? void 0 : filters.search) || (filters == null ? void 0 : filters.department) || (filters == null ? void 0 : filters.status) ? await actor.searchEmployees(filter) : await actor.listEmployees();
      const data = raw.map(mapEmployee);
      return {
        data,
        meta: {
          page: 1,
          pageSize: data.length,
          total: data.length,
          totalPages: 1
        }
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3
  });
}
function useCreateEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const input = employeeToInput(data);
      const id = await actor.createEmployee(input);
      return { ...data, id: String(id) };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useUpdateEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.updateEmployee(BigInt(id), employeeToInput(data));
      return { ...data, id };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useDeleteEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.deleteEmployee(BigInt(id));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useBenchedEmployees() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["employees", "benched"],
    queryFn: async () => {
      if (!actor) return [];
      const pairs = await actor.listBenchedEmployees();
      return pairs.map(([emp, bench]) => ({
        employee: mapEmployee(emp),
        bench: {
          employeeId: String(bench.employeeId),
          benchDate: new Date(
            Number(bench.benchDate) / 1e6
          ).toISOString(),
          reason: bench.reason ?? null
        }
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3
  });
}
function useBenchEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      reason
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.benchEmployee(BigInt(id), reason || null);
      if (result.__kind__ === "err")
        throw new Error(result.err);
      return { id, reason };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useRestoreEmployee() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.restoreEmployee(BigInt(id));
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useDepartments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      if (!actor) return [];
      const depts = await actor.listDepartments();
      return depts.map((d) => ({ id: String(d.id), name: d.name }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
export {
  useCreateEmployee as a,
  useUpdateEmployee as b,
  useDepartments as c,
  useBenchedEmployees as d,
  useDeleteEmployee as e,
  useBenchEmployee as f,
  useRestoreEmployee as g,
  useEmployees as u
};
