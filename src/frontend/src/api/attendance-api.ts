import { createActor } from "@/backend";
import type {
  AttendanceFilters,
  AttendanceRecord,
  AttendanceSummary,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const STUB_ATTENDANCE: AttendanceRecord[] = [];

export function useAttendanceRecords(filters?: AttendanceFilters) {
  useActor(createActor);
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", filters],
    queryFn: async () => {
      let data = [...STUB_ATTENDANCE];
      if (filters?.employeeId)
        data = data.filter((r) => r.employeeId === filters.employeeId);
      if (filters?.status)
        data = data.filter((r) => r.status === filters.status);
      if (filters?.startDate)
        data = data.filter((r) => r.date >= filters.startDate!);
      if (filters?.endDate)
        data = data.filter((r) => r.date <= filters.endDate!);
      return data;
    },
    enabled: true,
  });
}

export function useAttendanceSummary(
  employeeId: string,
  month: number,
  year: number,
) {
  return useQuery<AttendanceSummary>({
    queryKey: ["attendance-summary", employeeId, month, year],
    queryFn: async () => ({
      employeeId,
      month,
      year,
      totalDays: 0,
      presentDays: 0,
      absentDays: 0,
      lateDays: 0,
      halfDays: 0,
      holidays: 0,
      totalWorkHours: 0,
      overtimeHours: 0,
    }),
    enabled: !!employeeId,
  });
}

export function useMarkAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (record: Partial<AttendanceRecord>) =>
      record as AttendanceRecord,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["attendance"] }),
  });
}

export function useTodayAttendanceStats() {
  return useQuery({
    queryKey: ["attendance-today-stats"],
    queryFn: async () => ({
      present: 0,
      absent: 0,
      late: 0,
      onLeave: 0,
      total: 0,
    }),
  });
}
