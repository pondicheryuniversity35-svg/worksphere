import { aa as useActor, a9 as useQuery, ab as createActor, aF as AttendanceStatus } from "./index-BClJqh9G.js";
function useDashboardStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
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
          expiringDocumentsCount: 0
        };
      }
      const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      const thisMonth = today.slice(0, 7);
      const [raw, pendingLeaves, expiring, todayAttendance] = await Promise.all(
        [
          actor.getDashboardStats(today, thisMonth),
          actor.getPendingLeaveRequests().catch(() => []),
          actor.getExpiringSoonDocuments(today, BigInt(30)).catch(() => []),
          actor.getAttendanceByDate(today).catch(() => [])
        ]
      );
      const presentToday = todayAttendance.filter(
        (r) => r.status === AttendanceStatus.present
      ).length;
      const onLeaveToday = todayAttendance.filter(
        (r) => r.status === AttendanceStatus.leave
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
        expiringDocumentsCount: expiring.length
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useDepartmentHeadcount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["department-headcount"],
    queryFn: async () => {
      if (!actor) return [];
      const [employees, departments] = await Promise.all([
        actor.listEmployees(),
        actor.listDepartments()
      ]);
      const PALETTE = [
        "oklch(0.65 0.18 250)",
        "oklch(0.65 0.18 160)",
        "oklch(0.65 0.18 30)",
        "oklch(0.65 0.18 310)",
        "oklch(0.65 0.18 70)",
        "oklch(0.65 0.18 200)",
        "oklch(0.65 0.18 0)",
        "oklch(0.65 0.18 130)"
      ];
      return departments.map((dept, idx) => ({
        department: dept.name,
        count: employees.filter((e) => e.department === dept.name).length,
        color: PALETTE[idx % PALETTE.length]
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useAttendanceTrend() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["attendance-trend"],
    queryFn: async () => {
      if (!actor) return [];
      const today = /* @__PURE__ */ new Date();
      const days = [];
      for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        days.push(d.toISOString().split("T")[0]);
      }
      const results = await Promise.all(
        days.map((date) => actor.getAttendanceByDate(date).catch(() => []))
      );
      return days.map((date, idx) => {
        const records = results[idx];
        return {
          date: date.slice(5),
          present: records.filter((r) => r.status === AttendanceStatus.present).length,
          absent: records.filter((r) => r.status === AttendanceStatus.absent).length,
          late: records.filter((r) => r.isLate).length
        };
      });
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useActivityLog() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["activity-log"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.queryActivityLog({});
      return raw.map((e) => ({
        id: String(e.id),
        userId: e.actorPrincipal.toString(),
        userName: `${e.actorPrincipal.toString().slice(0, 8)}…`,
        action: e.actionType.__kind__,
        module: e.actionType.__kind__,
        entityId: e.objectId,
        entityName: e.description,
        timestamp: new Date(Number(e.timestamp) / 1e6).toISOString()
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3
  });
}
export {
  useDepartmentHeadcount as a,
  useActivityLog as b,
  useDashboardStats as c,
  useAttendanceTrend as u
};
