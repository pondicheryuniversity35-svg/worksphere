import { j as jsxRuntimeExports, b as cn } from "./index-BClJqh9G.js";
import { S as Skeleton } from "./index-CQct6_0e.js";
const SKELETON_IDS = {
  stat: ["s1", "s2", "s3", "s4"],
  tableHeader: ["th1", "th2", "th3", "th4", "th5"],
  table3: ["tr1", "tr2", "tr3"],
  table5: ["tr1", "tr2", "tr3", "tr4", "tr5"],
  list3: ["li1", "li2", "li3"],
  list5: ["li1", "li2", "li3", "li4", "li5"],
  form3: ["f1", "f2", "f3"],
  form5: ["f1", "f2", "f3", "f4", "f5"],
  card3: ["c1", "c2", "c3"],
  card6: ["c1", "c2", "c3", "c4", "c5", "c6"]
};
function LoadingSkeleton({
  variant = "card",
  rows = 3,
  className
}) {
  if (variant === "stat") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("grid grid-cols-2 gap-4 sm:grid-cols-4", className), children: SKELETON_IDS.stat.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
    ] }, id)) });
  }
  if (variant === "table") {
    const ids = rows <= 3 ? SKELETON_IDS.table3 : SKELETON_IDS.table5;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-2", className), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 px-4 py-3", children: SKELETON_IDS.tableHeader.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 flex-1" }, id)) }),
      ids.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-4 px-4 py-3 border-b border-border/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9 rounded-full shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 flex-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-8" })
          ]
        },
        id
      ))
    ] });
  }
  if (variant === "list") {
    const ids = rows <= 3 ? SKELETON_IDS.list3 : SKELETON_IDS.list5;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("space-y-3", className), children: ids.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" })
    ] }, id)) });
  }
  if (variant === "form") {
    const ids = rows <= 3 ? SKELETON_IDS.form3 : SKELETON_IDS.form5;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-6 max-w-xl", className), children: [
      ids.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" })
      ] }, id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-24 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-20 rounded-lg" })
      ] })
    ] });
  }
  const cardIds = rows <= 3 ? SKELETON_IDS.card3 : SKELETON_IDS.card6;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "grid gap-4",
        rows === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        className
      ),
      children: cardIds.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-4/5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
        ] })
      ] }, id))
    }
  );
}
export {
  LoadingSkeleton as L
};
