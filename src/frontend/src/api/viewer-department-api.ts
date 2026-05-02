import { createActor } from "@/backend";
import type { ViewerAccountInput, ViewerInfo } from "@/backend";
import { setViewerDepartment } from "@/lib/crypto";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export type { ViewerInfo, ViewerAccountInput };

const VIEWERS_KEY = ["viewer-accounts"];

export function useListViewerAccounts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ViewerInfo[]>({
    queryKey: VIEWERS_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listViewerAccounts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpsertViewerAccount() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ViewerAccountInput) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.upsertViewerAccount(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: VIEWERS_KEY }),
  });
}

export function useDeleteViewerAccount() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (viewerId: string) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.deleteViewerAccount(viewerId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: VIEWERS_KEY }),
  });
}

export function useAssignViewerDepartment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      viewerId,
      department,
    }: { viewerId: string; department: string | null }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.assignViewerDepartment(viewerId, department);
      if (result.__kind__ === "err") throw new Error(result.err);
      // Keep localStorage in sync so viewers see their dept after login
      setViewerDepartment(viewerId, department);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: VIEWERS_KEY });
      qc.invalidateQueries({ queryKey: ["viewers-by-department"] });
    },
  });
}

export function useGetViewersByDepartment(departmentId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ViewerInfo[]>({
    queryKey: ["viewers-by-department", departmentId],
    queryFn: async () => {
      if (!actor || !departmentId) return [];
      return actor.getViewersByDepartment(departmentId);
    },
    enabled: !!actor && !isFetching && !!departmentId,
  });
}
