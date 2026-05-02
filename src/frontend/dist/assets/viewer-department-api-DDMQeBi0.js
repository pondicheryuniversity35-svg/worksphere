import { j as jsxRuntimeExports, b as cn, aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, ab as createActor } from "./index-BClJqh9G.js";
import { s as setViewerDepartment } from "./crypto-D89GZ4SA.js";
import { u as useMutation } from "./index-CQct6_0e.js";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
const VIEWERS_KEY = ["viewer-accounts"];
function useListViewerAccounts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: VIEWERS_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listViewerAccounts();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpsertViewerAccount() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.upsertViewerAccount(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: VIEWERS_KEY })
  });
}
function useAssignViewerDepartment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      viewerId,
      department
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const result = await actor.assignViewerDepartment(viewerId, department);
      if (result.__kind__ === "err") throw new Error(result.err);
      setViewerDepartment(viewerId, department);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: VIEWERS_KEY });
      qc.invalidateQueries({ queryKey: ["viewers-by-department"] });
    }
  });
}
export {
  Card as C,
  CardHeader as a,
  CardTitle as b,
  CardDescription as c,
  CardContent as d,
  useAssignViewerDepartment as e,
  useListViewerAccounts as f,
  useUpsertViewerAccount as u
};
