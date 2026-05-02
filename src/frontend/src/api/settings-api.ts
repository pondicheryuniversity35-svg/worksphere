import { createActor } from "@/backend";
import type { AppSettings } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const DEFAULT_SETTINGS: AppSettings = {
  language: "en",
  theme: "dark",
  sessionTimeoutMinutes: 30,
  maxLoginAttempts: 5,
  companyName: "WorkSphere Inc.",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
  currency: "INR",
  fiscalYearStart: 4,
};

export function useSettings() {
  useActor(createActor);
  return useQuery<AppSettings>({
    queryKey: ["settings"],
    queryFn: async () => DEFAULT_SETTINGS,
  });
}

export function useUpdateSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: Partial<AppSettings>) => ({
      ...DEFAULT_SETTINGS,
      ...settings,
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["settings"] }),
  });
}
