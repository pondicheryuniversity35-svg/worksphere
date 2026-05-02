import { AttendanceStatus, createActor } from "@/backend";
import type {
  ActivityLogEntry,
  AttendanceTrend,
  DashboardStats,
  DepartmentHeadcount,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useDashboardStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalEmployees: 0,
          activeEmployees: 0,
          inactiveEmployees: 0,
          totalDepartments: 0,
          presentToday: 0,
          onLeaveToday: 0,
          pendingLeaveRequests: 0,
          openTasks: 0,
          payrollProcessed: 0,
          expiringDocumentsCount: 0,
        };
      }

      const today = new Date().toISOString().split("T")[0];
      const thisMonth = today.slice(0, 7);

      // All calls run in parallel — no sequential awaits
      const [raw, pendingLeaves, expiring, todayAttendance] = await Promise.all(
        [
          actor.getDashboardStats(today, thisMonth),
          actor.getPendingLeaveRequests().catch(() => []),
          actor.getExpiringSoonDocuments(today, BigInt(30)).catch(() => []),
          actor.getAttendanceByDate(today).catch(() => []),
        ],
      );

      // presentToday = head-count of employees with 'present' status today
      // NOT the attendanceRateToday percentage from the backend stats object
      const presentToday = todayAttendance.filter(
        (r) => r.status === AttendanceStatus.present,
      ).length;

      // onLeaveToday = head-count with 'leave' status today
      const onLeaveToday = todayAttendance.filter(
        (r) => r.status === AttendanceStatus.leave,
      ).length;

      return {
        totalEmployees: Number(raw.totalEmployees),
        activeEmployees: Number(raw.activeEmployees),
        inactiveEmployees: Number(raw.inactiveEmployees),
        totalDepartments: Number(raw.totalDepartments),
        presentToday,
        onLeaveToday,
        pendingLeaveRequests: pendingLeaves.length,
        openTasks: Number(raw.overdueTasksCount),
        payrollProcessed: Number(raw.pendingPayrollCount),
        expiringDocumentsCount: expiring.length,
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Returns the attendance rate for today as a percentage (0–100).
 * This is separate from presentToday count.
 */
export function useAttendanceRateToday() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<number>({
    queryKey: ["attendance-rate-today"],
    queryFn: async () => {
      if (!actor) return 0;
      const today = new Date().toISOString().split("T")[0];
      const thisMonth = today.slice(0, 7);
      const raw = await actor.getDashboardStats(today, thisMonth);
      return Number(raw.attendanceRateToday);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useDepartmentHeadcount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DepartmentHeadcount[]>({
    queryKey: ["department-headcount"],
    queryFn: async () => {
      if (!actor) return [];
      const [employees, departments] = await Promise.all([
        actor.listEmployees(),
        actor.listDepartments(),
      ]);
      const PALETTE = [
        "oklch(0.65 0.18 250)",
        "oklch(0.65 0.18 160)",
        "oklch(0.65 0.18 30)",
        "oklch(0.65 0.18 310)",
        "oklch(0.65 0.18 70)",
        "oklch(0.65 0.18 200)",
        "oklch(0.65 0.18 0)",
        "oklch(0.65 0.18 130)",
      ];
      return departments.map((dept, idx) => ({
        department: dept.name,
        count: employees.filter((e) => e.department === dept.name).length,
        color: PALETTE[idx % PALETTE.length],
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAttendanceTrend() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AttendanceTrend[]>({
    queryKey: ["attendance-trend"],
    queryFn: async () => {
      if (!actor) return [];
      const today = new Date();
      const days: string[] = [];
      for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        days.push(d.toISOString().split("T")[0]);
      }
      const results = await Promise.all(
        days.map((date) => actor.getAttendanceByDate(date).catch(() => [])),
      );
      return days.map((date, idx) => {
        const records = results[idx];
        return {
          date: date.slice(5),
          present: records.filter((r) => r.status === AttendanceStatus.present)
            .length,
          absent: records.filter((r) => r.status === AttendanceStatus.absent)
            .length,
          late: records.filter((r) => r.isLate).length,
        };
      });
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useActivityLog() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ActivityLogEntry[]>({
    queryKey: ["activity-log"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.queryActivityLog({});
      return raw.map((e) => ({
        id: String(e.id),
        userId: e.actorPrincipal.toString(),
        userName: `${e.actorPrincipal.toString().slice(0, 8)}\u2026`,
        action: e.actionType.__kind__,
        module: e.actionType.__kind__,
        entityId: e.objectId,
        entityName: e.description,
        timestamp: new Date(Number(e.timestamp) / 1_000_000).toISOString(),
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}
