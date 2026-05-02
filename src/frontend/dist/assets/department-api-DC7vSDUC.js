import { aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, ab as createActor } from "./index-BClJqh9G.js";
import { u as useMutation } from "./index-CQct6_0e.js";
function useListDepartments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDepartments();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateDepartment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.createDepartment(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useUpdateDepartment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.updateDepartment(id, input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["departments"] })
  });
}
function useDeleteDepartment() {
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
      const result = await actor.deleteDepartment(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
export {
  useDeleteDepartment as a,
  useCreateDepartment as b,
  useUpdateDepartment as c,
  useListDepartments as u
};
