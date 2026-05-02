const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BClJqh9G.js","assets/index-DaKyFHP8.css"])))=>i.map(i=>d[i]);
import { c as createLucideIcon, aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, af as __vitePreload, ab as createActor, r as reactExports, j as jsxRuntimeExports, b as cn, u as useTranslation, m as motion, a2 as User, G as Badge, a7 as ChevronDown, ag as AnimatePresence, T as TrendingUp, z as useIsAdmin, B as Button, C as Clock, U as Users, ad as ChevronRight, X, y as useCurrentUser, F as FileText, a4 as Search, a5 as Input, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle } from "./index-BClJqh9G.js";
import { u as useEmployees } from "./employee-api-CixhsZeK.js";
import { u as useMutation } from "./index-CQct6_0e.js";
import { S as Separator } from "./separator-D9MF7RRU.js";
import { S as Star } from "./star-Dmp4bdvy.js";
import { C as ChevronUp, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CM-6Zl2I.js";
import { R as ResponsiveContainer, z as LineChart, B as CartesianGrid, X as XAxis, Y as YAxis, E as Tooltip, K as ReferenceLine, H as Line, P as Printer } from "./LineChart-Djf5_xMz.js";
import { E as EmptyState, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Bv-O7TGZ.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-C1_NNYt6.js";
import { P as Plus } from "./plus-N-8mnTv9.js";
import { C as Calendar } from "./calendar-DcNWfnpo.js";
import { C as CircleCheck } from "./circle-check-DVMKwC_s.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { L as LoaderCircle } from "./loader-circle-DORNKaXo.js";
import { S as Save } from "./save-BPNZw6Yo.js";
import { C as ChartColumn } from "./chart-column-D5k2hqxj.js";
import { F as Funnel } from "./funnel-BxzBNB6n.js";
import "./circle-alert-baOm4jbc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
function mapReview(r) {
  const raw = Number(r.overallScore);
  const overallRating = Math.min(5, Math.max(1, Math.round(raw / 20))) || 3;
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    reviewerId: r.reviewerId.toString(),
    reviewCycle: String(r.cycleId),
    period: "",
    overallRating,
    categories: r.competencyScores.map((c) => ({
      name: c.name,
      rating: Math.min(5, Math.max(1, Number(c.score))) || 3
    })),
    strengths: [],
    improvements: [],
    goals: [],
    status: r.status === "completed" ? "completed" : "in_progress",
    comments: r.feedback,
    createdAt: new Date(Number(r.createdAt) / 1e6).toISOString(),
    completedAt: r.status === "completed" ? new Date(Number(r.updatedAt) / 1e6).toISOString() : void 0
  };
}
function usePerformanceReviews(employeeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["performance-reviews", employeeId],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.exportPerformanceReviews();
      return raw.map(mapReview);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useCreatePerformanceReview() {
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
      const { ReviewStatus } = await __vitePreload(async () => {
        const { ReviewStatus: ReviewStatus2 } = await import("./index-BClJqh9G.js").then((n) => n.aX);
        return { ReviewStatus: ReviewStatus2 };
      }, true ? __vite__mapDeps([0,1]) : void 0);
      const id = await actor.createPerformanceReview({
        employeeId: BigInt(data.employeeId),
        cycleId: data.cycleId,
        overallScore: BigInt(data.overallScore),
        feedback: data.feedback,
        status: ReviewStatus.draft,
        competencyScores: (data.competencyScores ?? []).map((c) => ({
          name: c.name,
          score: BigInt(c.score)
        }))
      });
      return String(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["performance-reviews"] })
  });
}
function useCreateReview() {
  return useCreatePerformanceReview();
}
const LABELS = {
  1: "Poor",
  2: "Below Average",
  3: "Average",
  4: "Good",
  5: "Excellent"
};
function StarRating({
  value,
  onChange,
  readonly = false,
  size = "md",
  showLabel = true,
  className,
  "data-ocid": dataOcid
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  const sizeMap = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-7 w-7"
  };
  const labelColorMap = {
    1: "text-destructive",
    2: "text-orange-400",
    3: "text-accent",
    4: "text-primary",
    5: "text-emerald-400"
  };
  const effective = hovered || value;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("flex items-center gap-2", className),
      "data-ocid": dataOcid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: readonly,
            "aria-label": `Rate ${star} — ${LABELS[star]}`,
            onClick: () => !readonly && (onChange == null ? void 0 : onChange(star)),
            onMouseEnter: () => !readonly && setHovered(star),
            onMouseLeave: () => !readonly && setHovered(0),
            className: cn(
              "transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
              readonly ? "cursor-default" : "cursor-pointer"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: cn(
                  sizeMap[size],
                  "transition-smooth",
                  star <= effective ? effective >= 4 ? "fill-amber-400 stroke-amber-400" : effective >= 3 ? "fill-amber-300 stroke-amber-300" : "fill-amber-500 stroke-amber-500" : "fill-transparent stroke-muted-foreground/40"
                )
              }
            )
          },
          star
        )) }),
        showLabel && effective > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "text-xs font-medium tabular-nums",
              labelColorMap[effective] ?? "text-muted-foreground"
            ),
            children: LABELS[effective]
          }
        )
      ]
    }
  );
}
function scoreToLabel(score) {
  if (score >= 4.5) return "Excellent";
  if (score >= 3.5) return "Good";
  if (score >= 2.5) return "Average";
  if (score >= 1.5) return "Below Average";
  return "Poor";
}
function scoreColor(score) {
  if (score >= 4.5)
    return "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
  if (score >= 3.5) return "text-primary border-primary/30 bg-primary/10";
  if (score >= 2.5) return "text-accent border-accent/30 bg-accent/10";
  return "text-destructive border-destructive/30 bg-destructive/10";
}
function TimelineCard({
  entry,
  index
}) {
  const { review, employee } = entry;
  const [expanded, setExpanded] = reactExports.useState(false);
  const { t } = useTranslation();
  const avg = review.categories.length > 0 ? review.categories.reduce((s, c) => s + c.rating, 0) / review.categories.length : review.overallRating;
  const colorClass = scoreColor(avg);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -20 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.08, duration: 0.4 },
      className: "relative pl-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-4 h-3 w-3 rounded-full bg-primary border-2 border-background shadow-sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1.5 top-7 bottom-0 w-px bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl border border-border/60 p-4 mb-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
                  employee.firstName,
                  " ",
                  employee.lastName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "— ",
                  employee.designation
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                review.reviewCycle,
                " · ",
                review.period
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: cn("font-bold text-xs border", colorClass),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3 mr-1 fill-current" }),
                    avg.toFixed(1),
                    " — ",
                    scoreToLabel(avg)
                  ]
                }
              ),
              review.status === "completed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs bg-muted text-muted-foreground border-border",
                  children: t("Completed")
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs bg-primary/10 text-primary border-primary/20",
                  children: t("In Progress")
                }
              )
            ] })
          ] }),
          review.categories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: review.categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-muted/50 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground truncate mr-2", children: t(cat.name) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StarRating,
                  {
                    value: cat.rating,
                    readonly: true,
                    size: "sm",
                    showLabel: false
                  }
                )
              ]
            },
            cat.name
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setExpanded((v) => !v),
              "data-ocid": `performance.timeline.expand.${index + 1}`,
              className: "flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-smooth",
              children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" }),
                t("Hide Details")
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5" }),
                t("Show Details")
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.25 },
              className: "overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  review.categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: t(cat.name) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        StarRating,
                        {
                          value: cat.rating,
                          readonly: true,
                          size: "sm",
                          showLabel: true
                        }
                      )
                    ] }),
                    cat.comments && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground pl-1 italic", children: [
                      '"',
                      cat.comments,
                      '"'
                    ] })
                  ] }, cat.name)),
                  review.comments && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider", children: t("Overall Comments") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: review.comments })
                    ] })
                  ] }),
                  review.goals.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider", children: t("Goals") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: review.goals.map((goal) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-3 p-2 rounded-lg bg-muted/40",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5 text-primary shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: goal.title }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    className: "h-full bg-primary rounded-full",
                                    style: { width: `${goal.progress}%` }
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
                                  goal.progress,
                                  "%"
                                ] })
                              ] })
                            ] })
                          ]
                        },
                        goal.id
                      )) })
                    ] })
                  ] })
                ] })
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function PerformanceTimeline({
  entries,
  className
}) {
  const { t } = useTranslation();
  if (entries.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t("No review history yet.") }) });
  }
  const sorted = [...entries].sort(
    (a, b) => new Date(b.review.createdAt).getTime() - new Date(a.review.createdAt).getTime()
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("relative space-y-0", className), children: sorted.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineCard, { entry, index: i }, entry.review.id)) });
}
function CustomTooltip({
  active,
  payload,
  label
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  const score = item.payload.score;
  const label2 = score >= 4.5 ? "Excellent" : score >= 3.5 ? "Good" : score >= 2.5 ? "Average" : "Below Average";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl border border-border/60 px-4 py-3 shadow-lg text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base", children: score.toFixed(1) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary text-xs mt-0.5", children: label2 })
  ] });
}
function PerformanceTrendChart({
  reviews,
  employeeName
}) {
  const { t } = useTranslation();
  const data = reviews.slice().sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  ).map((r) => {
    const avg = r.categories.length > 0 ? r.categories.reduce((s, c) => s + c.rating, 0) / r.categories.length : r.overallRating;
    return { cycle: r.reviewCycle, score: Number.parseFloat(avg.toFixed(2)) };
  });
  if (data.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-40 text-muted-foreground text-sm", children: t("No trend data available") });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    employeeName && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
      t("Performance trend for"),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: employeeName })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      LineChart,
      {
        data,
        margin: { top: 10, right: 12, left: -16, bottom: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "trendGradient", x1: "0", y1: "0", x2: "1", y2: "0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.62 0.18 250)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.58 0.2 180)" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CartesianGrid,
            {
              strokeDasharray: "3 3",
              vertical: false,
              stroke: "oklch(var(--border))",
              opacity: 0.5
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            XAxis,
            {
              dataKey: "cycle",
              tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
              axisLine: false,
              tickLine: false
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YAxis,
            {
              domain: [0, 5],
              ticks: [1, 2, 3, 4, 5],
              tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
              axisLine: false,
              tickLine: false
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, {}), cursor: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReferenceLine,
            {
              y: 3,
              stroke: "oklch(var(--muted-foreground))",
              strokeDasharray: "4 4",
              opacity: 0.4
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Line,
            {
              type: "monotone",
              dataKey: "score",
              stroke: "url(#trendGradient)",
              strokeWidth: 2.5,
              dot: {
                fill: "oklch(0.62 0.18 250)",
                r: 5,
                strokeWidth: 2,
                stroke: "oklch(var(--background))"
              },
              activeDot: {
                r: 7,
                fill: "oklch(0.62 0.18 250)",
                stroke: "oklch(var(--background))",
                strokeWidth: 2
              }
            }
          )
        ]
      }
    ) })
  ] });
}
const TYPE_LABELS = {
  self: "Self Review",
  manager: "Manager Review",
  "360": "360° Review"
};
const STATUS_CONFIG = {
  active: {
    label: "Active",
    icon: Clock,
    class: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
  },
  completed: {
    label: "Completed",
    icon: CircleCheck,
    class: "bg-muted text-muted-foreground border-border"
  },
  scheduled: {
    label: "Scheduled",
    icon: Calendar,
    class: "bg-primary/15 text-primary border-primary/20"
  }
};
function CycleCard({
  cycle,
  isSelected,
  onClick
}) {
  const status = STATUS_CONFIG[cycle.status];
  const StatusIcon = status.icon;
  const progress = cycle.reviewCount > 0 ? Math.round(cycle.completedCount / cycle.reviewCount * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": "performance.cycle.item",
      className: cn(
        "w-full text-left p-4 rounded-xl border transition-smooth group",
        "hover:border-primary/40 hover:bg-primary/5",
        isSelected ? "border-primary/40 bg-primary/10 glass-card" : "border-border bg-card/60"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground truncate", children: cycle.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: cn("shrink-0 text-xs border py-0", status.class),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { className: "h-3 w-3 mr-1" }),
                  status.label
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-3", children: [
            TYPE_LABELS[cycle.type],
            " ·",
            " ",
            new Date(cycle.startDate).toLocaleDateString(),
            " –",
            " ",
            new Date(cycle.endDate).toLocaleDateString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3 w-3" }),
                cycle.completedCount,
                "/",
                cycle.reviewCount,
                " reviews"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                progress,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full bg-primary transition-smooth",
                style: { width: `${progress}%` }
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ChevronRight,
          {
            className: cn(
              "h-4 w-4 shrink-0 mt-1 transition-smooth text-muted-foreground",
              "group-hover:text-primary group-hover:translate-x-0.5",
              isSelected && "text-primary"
            )
          }
        )
      ] })
    }
  );
}
function ReviewCyclesList({
  cycles,
  isLoading,
  onSelectCycle,
  onCreateCycle,
  selectedCycleId
}) {
  const isAdmin = useIsAdmin();
  const { t } = useTranslation();
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", rows: 3 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider", children: t("Review Cycles") }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "outline",
          onClick: onCreateCycle,
          "data-ocid": "performance.cycle.create_button",
          className: "h-7 gap-1 text-xs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
            t("New Cycle")
          ]
        }
      )
    ] }),
    cycles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "default",
        title: t("No review cycles"),
        description: t("Create your first review cycle to get started."),
        actionLabel: isAdmin ? t("Create Cycle") : void 0,
        onAction: isAdmin ? onCreateCycle : void 0
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cycles.map((cycle) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      CycleCard,
      {
        cycle,
        isSelected: selectedCycleId === cycle.id,
        onClick: () => onSelectCycle(cycle)
      },
      cycle.id
    )) })
  ] });
}
const COMPETENCIES = [
  "Communication",
  "Leadership",
  "Technical Skills",
  "Teamwork",
  "Accountability"
];
function CompetencyRow({
  competency,
  rating,
  comments,
  onRatingChange,
  onCommentsChange,
  index
}) {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-xl border border-border bg-card/40 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: t(competency) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StarRating,
        {
          value: rating,
          onChange: onRatingChange,
          size: "md",
          showLabel: true,
          "data-ocid": `performance.review.competency_rating.${index + 1}`
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Textarea,
      {
        placeholder: t("Add feedback for this competency..."),
        value: comments,
        onChange: (e) => onCommentsChange(e.target.value),
        rows: 2,
        className: "text-sm resize-none bg-background/60",
        "data-ocid": `performance.review.competency_feedback.${index + 1}`
      }
    )
  ] });
}
function ReviewForm({
  cycles,
  employees,
  onSubmit,
  onCancel,
  isSubmitting = false,
  initialReview
}) {
  const { t } = useTranslation();
  const buildCategories = (review) => COMPETENCIES.map((name) => {
    const existing = review == null ? void 0 : review.categories.find((c) => c.name === name);
    return {
      name,
      rating: (existing == null ? void 0 : existing.rating) ?? 3,
      comments: (existing == null ? void 0 : existing.comments) ?? ""
    };
  });
  const [cycleId, setCycleId] = reactExports.useState((initialReview == null ? void 0 : initialReview.reviewCycle) ?? "");
  const [employeeId, setEmployeeId] = reactExports.useState((initialReview == null ? void 0 : initialReview.employeeId) ?? "");
  const [categories, setCategories] = reactExports.useState(
    buildCategories(initialReview)
  );
  const [overallComments, setOverallComments] = reactExports.useState(
    (initialReview == null ? void 0 : initialReview.comments) ?? ""
  );
  const avgScore2 = categories.reduce((sum, c) => sum + c.rating, 0) / categories.length;
  const updateCategory = (index, field, value) => {
    setCategories(
      (prev) => prev.map((cat, i) => i === index ? { ...cat, [field]: value } : cat)
    );
  };
  const handleSubmit = (e) => {
    var _a;
    e.preventDefault();
    if (!cycleId || !employeeId) return;
    onSubmit({
      id: (initialReview == null ? void 0 : initialReview.id) ?? `pr-${Date.now()}`,
      employeeId,
      reviewCycle: cycleId,
      categories,
      overallRating: Math.round(avgScore2),
      comments: overallComments,
      status: "in_progress",
      strengths: [],
      improvements: [],
      goals: [],
      reviewerId: "admin",
      period: ((_a = cycles.find((c) => c.id === cycleId)) == null ? void 0 : _a.name) ?? "",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const scoreColor2 = avgScore2 >= 4 ? "text-emerald-400" : avgScore2 >= 3 ? "text-primary" : avgScore2 >= 2 ? "text-accent" : "text-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "cycle",
            className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
            children: t("Review Cycle")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: cycleId, onValueChange: setCycleId, required: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "cycle",
              "data-ocid": "performance.review.cycle_select",
              className: "bg-background/60",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Select cycle...") })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: cycles.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.id, children: c.name }, c.id)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "employee",
            className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
            children: t("Employee")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: employeeId, onValueChange: setEmployeeId, required: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "employee",
              "data-ocid": "performance.review.employee_select",
              className: "bg-background/60",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("Select employee...") })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: employees.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: e.id, children: [
            e.firstName,
            " ",
            e.lastName
          ] }, e.id)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground", children: t("Competency Ratings") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            t("Overall Score"),
            ":"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: cn("font-bold border", scoreColor2),
              children: [
                avgScore2.toFixed(1),
                " / 5.0"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: categories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        CompetencyRow,
        {
          competency: cat.name,
          rating: cat.rating,
          comments: cat.comments ?? "",
          onRatingChange: (val) => updateCategory(i, "rating", val),
          onCommentsChange: (val) => updateCategory(i, "comments", val),
          index: i
        },
        cat.name
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Label,
        {
          htmlFor: "overall-comments",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
          children: t("Overall Comments")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "overall-comments",
          placeholder: t(
            "Summarize performance, highlights, and areas for improvement..."
          ),
          value: overallComments,
          onChange: (e) => setOverallComments(e.target.value),
          rows: 4,
          className: "resize-none bg-background/60",
          "data-ocid": "performance.review.overall_comments"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "submit",
          disabled: isSubmitting || !cycleId || !employeeId,
          "data-ocid": "performance.review.submit_button",
          className: "gap-2",
          children: [
            isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
            t("Save Review")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "performance.review.cancel_button",
          className: "gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
            t("Cancel")
          ]
        }
      )
    ] })
  ] });
}
const STUB_CYCLES = [];
function avgScore(review) {
  if (review.categories.length === 0) return review.overallRating;
  return review.categories.reduce((s, c) => s + c.rating, 0) / review.categories.length;
}
function scoreClass(score) {
  if (score >= 4.5)
    return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
  if (score >= 3.5) return "bg-primary/15 text-primary border-primary/20";
  if (score >= 2.5) return "bg-accent/15 text-accent border-accent/20";
  return "bg-destructive/15 text-destructive border-destructive/20";
}
function scoreLabel(score) {
  if (score >= 4.5) return "Excellent";
  if (score >= 3.5) return "Good";
  if (score >= 2.5) return "Average";
  if (score >= 1.5) return "Below Avg";
  return "Poor";
}
function CreateCycleDialog({
  open,
  onClose,
  onSave
}) {
  const { t } = useTranslation();
  const [name, setName] = reactExports.useState("");
  const [type, setType] = reactExports.useState("manager");
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const handleSave = (e) => {
    e.preventDefault();
    if (!name || !startDate || !endDate) return;
    onSave({
      id: `cy-${Date.now()}`,
      name,
      type,
      startDate,
      endDate,
      status: "scheduled",
      reviewCount: 0,
      completedCount: 0
    });
    setName("");
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "glass-card sm:max-w-md",
      "data-ocid": "performance.create_cycle.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("Create Review Cycle") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-4 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
                htmlFor: "cycle-name",
                children: t("Cycle Name")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cycle-name",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "e.g. Q3 2025",
                required: true,
                "data-ocid": "performance.create_cycle.name_input",
                className: "bg-background/60"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
                htmlFor: "cycle-type",
                children: t("Review Type")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: type,
                onValueChange: (v) => setType(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "cycle-type",
                      "data-ocid": "performance.create_cycle.type_select",
                      className: "bg-background/60",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "self", children: t("Self Review") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "manager", children: t("Manager Review") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "360", children: t("360° Review") })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
                  htmlFor: "cycle-start",
                  children: t("Start Date")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cycle-start",
                  type: "date",
                  value: startDate,
                  onChange: (e) => setStartDate(e.target.value),
                  required: true,
                  "data-ocid": "performance.create_cycle.start_date",
                  className: "bg-background/60"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
                  htmlFor: "cycle-end",
                  children: t("End Date")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cycle-end",
                  type: "date",
                  value: endDate,
                  onChange: (e) => setEndDate(e.target.value),
                  required: true,
                  "data-ocid": "performance.create_cycle.end_date",
                  className: "bg-background/60"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                "data-ocid": "performance.create_cycle.confirm_button",
                children: t("Create Cycle")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                "data-ocid": "performance.create_cycle.cancel_button",
                children: t("Cancel")
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function ReviewsTable({
  reviews,
  employeeMap,
  onViewDetails
}) {
  const { t } = useTranslation();
  if (reviews.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "default",
        title: t("No reviews found"),
        description: t("No reviews match your current filters.")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-xl border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("Employee") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("Cycle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("Score") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("Status") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("Action") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: reviews.map((review, i) => {
      const score = avgScore(review);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `performance.reviews.item.${i + 1}`,
          className: "border-b border-border/50 hover:bg-muted/20 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: employeeMap[review.employeeId] ?? review.employeeId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: review.reviewCycle }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StarRating,
                {
                  value: Math.round(score),
                  readonly: true,
                  size: "sm",
                  showLabel: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: cn(
                    "text-xs border font-semibold",
                    scoreClass(score)
                  ),
                  children: [
                    score.toFixed(1),
                    " — ",
                    t(scoreLabel(score))
                  ]
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: review.status === "completed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs bg-muted text-muted-foreground border-border",
                children: t("Completed")
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs bg-primary/10 text-primary border-primary/20",
                children: t("In Progress")
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "ghost",
                className: "h-7 text-xs gap-1",
                onClick: () => onViewDetails(review),
                "data-ocid": `performance.reviews.view_button.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
                  t("View")
                ]
              }
            ) })
          ]
        },
        review.id
      );
    }) })
  ] }) });
}
function ReviewDetailModal({
  review,
  employeeName,
  onClose
}) {
  const { t } = useTranslation();
  if (!review) return null;
  const score = avgScore(review);
  const handlePrint = () => window.print();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!review, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "glass-card sm:max-w-xl max-h-[90vh] overflow-y-auto scrollbar-thin",
      "data-ocid": "performance.review_detail.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "mb-1", children: [
              t("Performance Review"),
              " — ",
              employeeName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              review.reviewCycle,
              " · ",
              review.period
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handlePrint,
              "data-ocid": "performance.review_detail.print_button",
              className: "shrink-0 gap-1.5 text-xs h-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
                t("Print")
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-2 print:space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 p-4 rounded-xl bg-muted/40 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-lg bg-primary/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: t("Overall Score") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-foreground font-display", children: score.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "/ 5.0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "border text-xs font-semibold",
                      scoreClass(score)
                    ),
                    children: t(scoreLabel(score))
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: t("Competency Breakdown") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: review.categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "p-3 rounded-lg bg-card/60 border border-border/60",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: t(cat.name) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StarRating,
                      {
                        value: cat.rating,
                        readonly: true,
                        size: "sm",
                        showLabel: true
                      }
                    )
                  ] }),
                  cat.comments && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground italic", children: [
                    '"',
                    cat.comments,
                    '"'
                  ] })
                ]
              },
              cat.name
            )) })
          ] }),
          review.comments && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: t("Overall Comments") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: review.comments })
            ] })
          ] }),
          review.strengths.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: t("Strengths") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: review.strengths.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "text-sm text-foreground flex items-start gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-400 mt-0.5", children: "✓" }),
                    s
                  ]
                },
                s
              )) })
            ] })
          ] }),
          review.improvements.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: t("Areas for Improvement") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: review.improvements.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "text-sm text-foreground flex items-start gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent mt-0.5", children: "→" }),
                    s
                  ]
                },
                s
              )) })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
function StatsBar({ reviews }) {
  const { t } = useTranslation();
  const completed = reviews.filter((r) => r.status === "completed").length;
  const avgAll = reviews.length > 0 ? reviews.reduce((s, r) => s + avgScore(r), 0) / reviews.length : 0;
  const topPerformers = reviews.filter((r) => avgScore(r) >= 4).length;
  const stats = [
    {
      icon: FileText,
      label: t("Total Reviews"),
      value: reviews.length,
      color: "text-primary"
    },
    {
      icon: Star,
      label: t("Avg Score"),
      value: avgAll.toFixed(1),
      color: "text-amber-400"
    },
    {
      icon: Users,
      label: t("Completed"),
      value: completed,
      color: "text-emerald-400"
    },
    {
      icon: TrendingUp,
      label: t("Top Performers"),
      value: topPerformers,
      color: "text-secondary"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6", children: stats.map((stat, i) => {
    const Icon = stat.icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.08 },
        className: "glass-card rounded-xl p-4 flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("p-2 rounded-lg bg-muted/50", stat.color), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: cn("text-xl font-bold font-display", stat.color), children: stat.value })
          ] })
        ]
      },
      stat.label
    );
  }) });
}
function MyPerformanceTab({
  reviews,
  employeeName,
  isLoading
}) {
  const { t } = useTranslation();
  const { data: employeesData } = useEmployees();
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  const currentUser = useCurrentUser();
  const myReviews = reviews.filter((r) => {
    const me = employees.find(
      (e) => e.email === (currentUser == null ? void 0 : currentUser.email) || e.id === (currentUser == null ? void 0 : currentUser.id)
    );
    return me ? r.employeeId === me.id : false;
  });
  const entries = myReviews.map((r) => {
    const emp = employees.find((e) => e.id === r.employeeId);
    return {
      review: r,
      employee: emp ?? {
        id: r.employeeId,
        firstName: employeeName,
        lastName: "",
        employeeId: r.employeeId,
        email: "",
        phone: "",
        department: "",
        designation: "",
        employmentType: "full_time",
        status: "active",
        gender: "other",
        dateOfBirth: "",
        joinDate: "",
        salary: 0,
        skills: [],
        createdAt: "",
        updatedAt: ""
      }
    };
  });
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "list", rows: 3 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    myReviews.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4 text-primary" }),
        t("Performance Trend")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PerformanceTrendChart,
        {
          reviews: myReviews,
          employeeName
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
        t("Review History")
      ] }),
      entries.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(PerformanceTimeline, { entries }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          variant: "default",
          title: t("No reviews yet"),
          description: t(
            "Your performance reviews will appear here once completed."
          )
        }
      )
    ] })
  ] });
}
function PerformancePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const { data: reviewsData, isLoading: reviewsLoading } = usePerformanceReviews();
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const createReview = useCreateReview();
  const reviews = reviewsData ?? [];
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  const [cycles, setCycles] = reactExports.useState(STUB_CYCLES);
  const [selectedCycle, setSelectedCycle] = reactExports.useState(null);
  const [showCreateCycle, setShowCreateCycle] = reactExports.useState(false);
  const [showReviewForm, setShowReviewForm] = reactExports.useState(false);
  const [detailReview, setDetailReview] = reactExports.useState(
    null
  );
  const [cycleFilter, setCycleFilter] = reactExports.useState("all");
  const [empFilter, setEmpFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const employeeMap = reactExports.useMemo(
    () => Object.fromEntries(
      employees.map((e) => [e.id, `${e.firstName} ${e.lastName}`])
    ),
    [employees]
  );
  const filteredReviews = reactExports.useMemo(
    () => reviews.filter((r) => {
      var _a;
      if (cycleFilter !== "all" && r.reviewCycle !== cycleFilter)
        return false;
      if (empFilter !== "all" && r.employeeId !== empFilter) return false;
      if (search) {
        const name = ((_a = employeeMap[r.employeeId]) == null ? void 0 : _a.toLowerCase()) ?? "";
        if (!name.includes(search.toLowerCase()) && !r.reviewCycle.toLowerCase().includes(search.toLowerCase())) {
          return false;
        }
      }
      return true;
    }),
    [reviews, cycleFilter, empFilter, search, employeeMap]
  );
  const handleCreateReview = async (data) => {
    var _a;
    if (!data.employeeId) return;
    await createReview.mutateAsync({
      employeeId: data.employeeId,
      cycleId: BigInt(1),
      feedback: data.comments ?? "",
      overallScore: (data.overallRating ?? 3) * 20,
      competencyScores: (_a = data.categories) == null ? void 0 : _a.map((c) => ({
        name: c.name,
        score: c.rating * 20
      }))
    });
    ue.success(t("Review saved successfully."));
    setShowReviewForm(false);
  };
  const detailEmployee = detailReview ? employeeMap[detailReview.employeeId] ?? detailReview.employeeId : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 p-6 max-w-7xl mx-auto",
      "data-ocid": "performance.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-bold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "p-1.5 rounded-lg accent-performance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5" }) }),
              t("Performance Management")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: t(
              "Review cycles, competency ratings, and employee performance history."
            ) })
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setShowReviewForm(true),
              "data-ocid": "performance.create_review_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4" }),
                t("New Review")
              ]
            }
          )
        ] }),
        reviewsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "stat" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(StatsBar, { reviews }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "cycles", "data-ocid": "performance.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "glass-card border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "cycles",
                "data-ocid": "performance.tab.cycles",
                className: "gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5" }),
                  t("Review Cycles")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "reviews",
                "data-ocid": "performance.tab.reviews",
                className: "gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
                  t("Reviews")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "my-performance",
                "data-ocid": "performance.tab.my_performance",
                className: "gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-3.5 w-3.5" }),
                  t("My Performance")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "cycles", className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ReviewCyclesList,
              {
                cycles,
                isLoading: false,
                onSelectCycle: setSelectedCycle,
                onCreateCycle: () => setShowCreateCycle(true),
                selectedCycleId: selectedCycle == null ? void 0 : selectedCycle.id
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl border border-border p-5", children: selectedCycle ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: selectedCycle.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                    new Date(selectedCycle.startDate).toLocaleDateString(),
                    " ",
                    "– ",
                    new Date(selectedCycle.endDate).toLocaleDateString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "border text-xs capitalize",
                      selectedCycle.status === "active" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" : "bg-muted text-muted-foreground border-border"
                    ),
                    children: t(selectedCycle.status)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              (() => {
                const cycleReviews = reviews.filter(
                  (r) => r.reviewCycle === selectedCycle.name
                );
                return cycleReviews.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: t("Score Distribution") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cycleReviews.map((r) => {
                    const score = avgScore(r);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-3",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-32 truncate shrink-0", children: employeeMap[r.employeeId] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "h-full rounded-full bg-primary transition-smooth",
                              style: { width: `${score / 5 * 100}%` }
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground w-8 text-right", children: score.toFixed(1) })
                        ]
                      },
                      r.id
                    );
                  }) })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    variant: "default",
                    title: t("No reviews in this cycle"),
                    description: t(
                      "Create a review for this cycle to see results here."
                    ),
                    actionLabel: isAdmin ? t("Create Review") : void 0,
                    onAction: isAdmin ? () => setShowReviewForm(true) : void 0
                  }
                );
              })()
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-48 text-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-8 w-8 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t("Select a review cycle to view details.") })
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "reviews", className: "mt-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px] max-w-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    placeholder: t("Search employee or cycle..."),
                    className: "pl-9 bg-background/60 h-9 text-sm",
                    "data-ocid": "performance.reviews.search_input"
                  }
                ),
                search && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSearch(""),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: cycleFilter, onValueChange: setCycleFilter, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9 w-36 bg-background/60 text-sm",
                      "data-ocid": "performance.reviews.cycle_filter",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("All Cycles") })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: t("All Cycles") }),
                    cycles.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.name, children: c.name }, c.id))
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: empFilter, onValueChange: setEmpFilter, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-9 w-40 bg-background/60 text-sm",
                      "data-ocid": "performance.reviews.emp_filter",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("All Employees") })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: t("All Employees") }),
                    employees.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: e.id, children: [
                      e.firstName,
                      " ",
                      e.lastName
                    ] }, e.id))
                  ] })
                ] })
              ] })
            ] }),
            reviewsLoading || empLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              ReviewsTable,
              {
                reviews: filteredReviews,
                employeeMap,
                onViewDetails: setDetailReview
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "my-performance", className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MyPerformanceTab,
            {
              reviews,
              employeeName: (currentUser == null ? void 0 : currentUser.name) ?? "You",
              isLoading: reviewsLoading || empLoading
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateCycleDialog,
          {
            open: showCreateCycle,
            onClose: () => setShowCreateCycle(false),
            onSave: (cycle) => {
              setCycles((prev) => [cycle, ...prev]);
              ue.success(t("Review cycle created."));
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: showReviewForm,
            onOpenChange: (v) => !v && setShowReviewForm(false),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              DialogContent,
              {
                className: "glass-card sm:max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin",
                "data-ocid": "performance.review_form.dialog",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("Create Performance Review") }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: empLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "form", rows: 3 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ReviewForm,
                    {
                      cycles,
                      employees,
                      onSubmit: handleCreateReview,
                      onCancel: () => setShowReviewForm(false),
                      isSubmitting: createReview.isPending
                    }
                  ) })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReviewDetailModal,
          {
            review: detailReview,
            employeeName: detailEmployee,
            onClose: () => setDetailReview(null)
          }
        )
      ]
    }
  );
}
export {
  PerformancePage
};
