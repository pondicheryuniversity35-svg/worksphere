import { createActor } from "@/backend";
import type { LeaveBalance, LeaveRequest } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendLeaveRequest = import("@/backend").LeaveRequest;

function mapLeaveRequest(r: BackendLeaveRequest): LeaveRequest {
  const statusMap: Record<string, LeaveRequest["status"]> = {
    pending: "pending",
    approved: "approved",
    rejected: "rejected",
  };
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    leaveType: "annual",
    startDate: r.startDate,
    endDate: r.endDate,
    days: Number(r.days),
    reason: r.reason,
    status: statusMap[r.status] ?? "pending",
    approvedBy: undefined,
    approvedAt: undefined,
    rejectionReason: r.approvalNote ?? undefined,
    createdAt: new Date(Number(r.appliedAt) / 1_000_000).toISOString(),
  };
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useLeaveRequests(employeeId?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaveRequest[]>({
    queryKey: ["leave-requests", employeeId],
    queryFn: async () => {
      if (!actor) return [];
      let raw: BackendLeaveRequest[];
      if (employeeId) {
        raw = await actor.getLeaveRequestsByEmployee(BigInt(employeeId));
      } else {
        raw = await actor.getPendingLeaveRequests();
      }
      return raw.map(mapLeaveRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useAllLeaveRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaveRequest[]>({
    queryKey: ["leave-requests-all"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.exportLeaveRequests();
      return raw.map(mapLeaveRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useLeaveBalance(employeeId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LeaveBalance>({
    queryKey: ["leave-balance", employeeId],
    queryFn: async () => {
      const empty: LeaveBalance = {
        employeeId,
        year: new Date().getFullYear(),
        annual: 0,
        sick: 0,
        personal: 0,
        used: {
          annual: 0,
          sick: 0,
          personal: 0,
          maternity: 0,
          paternity: 0,
          unpaid: 0,
          emergency: 0,
        },
      };
      if (!actor) return empty;
      const balances = await actor.getLeaveBalance(BigInt(employeeId));
      const used = { ...empty.used };
      let annual = 0;
      let sick = 0;
      let personal = 0;
      for (const b of balances) {
        const name = b.leaveTypeName.toLowerCase();
        const usedDays = Number(b.usedDays);
        const quota = Number(b.annualQuota);
        if (name.includes("annual") || name.includes("casual")) {
          annual += quota;
          used.annual += usedDays;
        } else if (name.includes("sick") || name.includes("medical")) {
          sick += quota;
          used.sick += usedDays;
        } else if (name.includes("personal")) {
          personal += quota;
          used.personal += usedDays;
        } else if (name.includes("maternity")) {
          used.maternity += usedDays;
        } else if (name.includes("paternity")) {
          used.paternity += usedDays;
        } else if (name.includes("unpaid")) {
          used.unpaid += usedDays;
        } else if (name.includes("emergency")) {
          used.emergency += usedDays;
        }
      }
      return { ...empty, annual, sick, personal, used };
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useLeaveTypes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leave-types"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeaveTypes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}

export function useApplyLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: {
      employeeId: string;
      leaveTypeId: bigint;
      startDate: string;
      endDate: string;
      days: number;
      reason: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const id = await actor.submitLeaveRequest({
        employeeId: BigInt(request.employeeId),
        leaveTypeId: request.leaveTypeId,
        startDate: request.startDate,
        endDate: request.endDate,
        days: BigInt(request.days),
        reason: request.reason,
      });
      return String(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useApproveLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      note,
    }: {
      id: string;
      approverId?: string;
      note?: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.approveLeaveRequest(BigInt(id), note ?? null);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useRejectLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.rejectLeaveRequest(BigInt(id), reason || null);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useCreateLeaveType() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      annualQuota,
    }: {
      name: string;
      annualQuota: number;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      return actor.createLeaveType(name, BigInt(annualQuota));
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["leave-types"] }),
  });
}
