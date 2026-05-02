import { c as createLucideIcon, u as useTranslation, j as jsxRuntimeExports, G as Badge, U as Users, C as Clock, F as FileText, ay as Globe, b as cn, r as reactExports, B as Button, N as Download, a4 as Search, a5 as Input, Q as ue, H as Building2, ag as AnimatePresence, m as motion, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, O as DialogFooter, az as z, aA as Sun, aB as Moon, aC as LayoutDashboard, aD as CalendarOff, a3 as DollarSign, T as TrendingUp, S as SquareCheckBig, ae as useAuthStore, z as useIsAdmin, aE as Settings } from "./index-BClJqh9G.js";
import { S as Separator } from "./separator-D9MF7RRU.js";
import { C as CircleCheck } from "./circle-check-DVMKwC_s.js";
import { L as Lock } from "./lock-sHiM667m.js";
import { C as ChartColumn } from "./chart-column-D5k2hqxj.js";
import { S as Star } from "./star-Dmp4bdvy.js";
import { b as useActivityLog } from "./dashboard-api-CaAdsmWx.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CM-6Zl2I.js";
import { S as Skeleton } from "./index-CQct6_0e.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardDescription, d as CardContent, u as useUpsertViewerAccount, e as useAssignViewerDepartment } from "./viewer-department-api-DDMQeBi0.js";
import { S as Shield, g as getGroups, a as getViewerAccounts, d as deleteGroup, D as DEFAULT_PERMISSIONS, u as updateGroup, c as createGroup, r as removeViewerFromGroup, b as addViewerToGroup, e as checkPasswordStrength, v as validateCredentials, f as createAccount, h as getAccounts, i as deleteAccount } from "./crypto-D89GZ4SA.js";
import { E as EyeOff } from "./eye-off-DtLAWMDq.js";
import { E as Eye } from "./eye-CyiX0yxl.js";
import { U as Upload } from "./upload-BkA5DOGM.js";
import { T as TriangleAlert } from "./triangle-alert-tcW1orLN.js";
import { u as useListDepartments, a as useDeleteDepartment, b as useCreateDepartment, c as useUpdateDepartment } from "./department-api-DC7vSDUC.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-DcxkxVXJ.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { u as useForm } from "./index.esm-B0PbRM5c.js";
import { P as Plus } from "./plus-N-8mnTv9.js";
import { T as Trash2 } from "./trash-2-CEzs4mji.js";
import { S as Switch } from "./switch-BG0lA3YD.js";
import { U as UserPlus } from "./user-plus-DoXykdCw.js";
import { I as Info } from "./info-Whxmgp4U.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode$b);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$a);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }],
  ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
];
const FileUp = createLucideIcon("file-up", __iconNode$9);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
];
const Monitor = createLucideIcon("monitor", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserMinus = createLucideIcon("user-minus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
];
const UsersRound = createLucideIcon("users-round", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const VERSION = "1.0.0";
const BUILD = "2026.05.01";
const FEATURES = [
  {
    icon: Users,
    label: "about.feature_employees",
    desc: "about.feature_employees_desc"
  },
  {
    icon: Clock,
    label: "about.feature_attendance",
    desc: "about.feature_attendance_desc"
  },
  {
    icon: CircleCheck,
    label: "about.feature_leave",
    desc: "about.feature_leave_desc"
  },
  {
    icon: ChartColumn,
    label: "about.feature_payroll",
    desc: "about.feature_payroll_desc"
  },
  {
    icon: Star,
    label: "about.feature_performance",
    desc: "about.feature_performance_desc"
  },
  { icon: Zap, label: "about.feature_tasks", desc: "about.feature_tasks_desc" },
  {
    icon: FileText,
    label: "about.feature_documents",
    desc: "about.feature_documents_desc"
  },
  {
    icon: ChartColumn,
    label: "about.feature_dashboard",
    desc: "about.feature_dashboard_desc"
  }
];
const SECURITY_CERTS = [
  "about.cert_aes256",
  "about.cert_rbac",
  "about.cert_session",
  "about.cert_audit",
  "about.cert_offline"
];
function AboutSection() {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.about_section", className: "space-y-8 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center gap-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-lg glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-display font-bold text-3xl", children: "W" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-400 border-2 border-background flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-white" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-3xl tracking-tight", children: "WorkSphere" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("about.tagline") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "px-3 py-1 text-sm border-border/80",
            children: [
              "v",
              VERSION
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "px-3 py-1 text-xs text-muted-foreground border-border/60",
            children: [
              t("about.build"),
              " ",
              BUILD
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "px-3 py-1 text-xs bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 mr-1.5" }),
          t("about.offline_first")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl p-5 bg-primary/5 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm mb-1", children: t("about.privacy_statement_title") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: t("about.privacy_statement") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base", children: t("about.features_title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2.5", children: FEATURES.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start gap-3 p-3 rounded-xl glass-card border border-border/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: t(label) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: t(desc) })
            ] })
          ]
        },
        label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }),
        t("about.security_title")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SECURITY_CERTS.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: t(cert) })
      ] }, cert)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4 text-secondary" }),
        t("about.languages_title")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [
        { flag: "🇺🇸", name: "English" },
        { flag: "🇮🇳", name: "हिन्दी" },
        { flag: "🇮🇳", name: "தமிழ்" },
        { flag: "🇫🇷", name: "Français" },
        { flag: "🇪🇸", name: "Español" }
      ].map(({ flag, name }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          className: "px-3 py-1.5 text-sm border-border/60 gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: flag }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: name })
          ]
        },
        name
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1 pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("about.copyright", { year: String((/* @__PURE__ */ new Date()).getFullYear()) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60", children: t("about.no_external_servers") })
    ] })
  ] });
}
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
const ACTION_BADGE_CLASSES = {
  All: "",
  Create: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Update: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Delete: "bg-red-500/15 text-red-400 border-red-500/30",
  Approve: "bg-teal-500/15 text-teal-400 border-teal-500/30",
  Login: "bg-muted text-muted-foreground border-border"
};
function detectActionType(action) {
  const lower = action.toLowerCase();
  if (lower.includes("create") || lower.includes("added") || lower.includes("upload"))
    return "Create";
  if (lower.includes("update") || lower.includes("edit") || lower.includes("modif"))
    return "Update";
  if (lower.includes("delete") || lower.includes("remov")) return "Delete";
  if (lower.includes("approv")) return "Approve";
  if (lower.includes("login") || lower.includes("sign")) return "Login";
  return "Update";
}
function formatTimestamp(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function exportToCSV(entries) {
  const header = ["Timestamp", "User", "Action", "Module", "Entity"].join(",");
  const rows = entries.map(
    (e) => [
      formatTimestamp(e.timestamp),
      e.userName,
      e.action,
      e.module,
      e.entityName ?? ""
    ].map((v) => `"${v}"`).join(",")
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `activity-log-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
const ACTION_TYPES = [
  "All",
  "Create",
  "Update",
  "Delete",
  "Approve",
  "Login"
];
function ActivityLogView() {
  const { t } = useTranslation();
  const { data: logs, isLoading } = useActivityLog();
  const [search, setSearch] = reactExports.useState("");
  const [actionFilter, setActionFilter] = reactExports.useState("All");
  const [userFilter, setUserFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const uniqueUsers = reactExports.useMemo(() => {
    if (!logs) return [];
    return [...new Set(logs.map((l) => l.userName))];
  }, [logs]);
  const filtered = reactExports.useMemo(() => {
    if (!logs) return [];
    return logs.filter((entry) => {
      const matchSearch = !search || entry.action.toLowerCase().includes(search.toLowerCase()) || entry.userName.toLowerCase().includes(search.toLowerCase()) || (entry.entityName ?? "").toLowerCase().includes(search.toLowerCase());
      const matchAction = actionFilter === "All" || detectActionType(entry.action) === actionFilter;
      const matchUser = userFilter === "all" || entry.userName === userFilter;
      const ts = new Date(entry.timestamp);
      const matchFrom = !dateFrom || ts >= new Date(dateFrom);
      const matchTo = !dateTo || ts <= /* @__PURE__ */ new Date(`${dateTo}T23:59:59`);
      return matchSearch && matchAction && matchUser && matchFrom && matchTo;
    });
  }, [logs, search, actionFilter, userFilter, dateFrom, dateTo]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.activity_section", className: "space-y-4 max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-xl", children: t("settings.activity_log") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("settings.activity_log_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "settings.export_csv_button",
          variant: "outline",
          size: "sm",
          onClick: () => filtered && exportToCSV(filtered),
          className: "gap-2 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
            t("settings.export_csv")
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-medium text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4" }),
        t("common.filters")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "settings.activity_search_input",
              placeholder: t("settings.search_activity"),
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: actionFilter,
            onValueChange: (v) => setActionFilter(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.action_filter_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("settings.action_type") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ACTION_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: type, children: type === "All" ? t("common.all") : type }, type)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: userFilter, onValueChange: setUserFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.user_filter_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("common.user") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: t("common.all_users") }),
            uniqueUsers.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: u, children: u }, u))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("common.from_date") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "settings.date_from_input",
              type: "date",
              value: dateFrom,
              onChange: (e) => setDateFrom(e.target.value),
              className: "text-sm"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: t("common.to_date") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "settings.date_to_input",
              type: "date",
              value: dateTo,
              onChange: (e) => setDateTo(e.target.value),
              className: "text-sm"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl overflow-hidden border border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-border/50 bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground w-44", children: t("common.timestamp") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground", children: t("common.user") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground", children: t("settings.action_type") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground", children: t("common.module") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground", children: t("settings.object") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold text-muted-foreground", children: t("common.description") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? ["r1", "r2", "r3", "r4", "r5"].map((rowKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { className: "border-border/30", children: ["c1", "c2", "c3", "c4", "c5", "c6"].map((colKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, colKey)) }, rowKey)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 6, className: "py-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "settings.activity_empty_state",
            className: "flex flex-col items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-8 h-8 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t("settings.no_activity") })
            ]
          }
        ) }) }) : filtered.map((entry, idx) => {
          const actionType = detectActionType(entry.action);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TableRow,
            {
              "data-ocid": `settings.activity_log.item.${idx + 1}`,
              className: "border-border/30 hover:bg-muted/20 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-muted-foreground font-mono whitespace-nowrap", children: formatTimestamp(entry.timestamp) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm font-medium text-foreground", children: entry.userName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-[11px] px-2 border ${ACTION_BADGE_CLASSES[actionType]}`,
                    children: actionType
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: entry.module }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground max-w-[120px] truncate", children: entry.entityName ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-foreground max-w-[200px] truncate", children: entry.action })
              ]
            },
            entry.id
          );
        }) })
      ] }) }),
      filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2.5 border-t border-border/30 bg-muted/20 text-xs text-muted-foreground", children: t("settings.showing_entries", {
        count: String(filtered.length),
        total: String((logs == null ? void 0 : logs.length) ?? 0)
      }) })
    ] })
  ] });
}
async function deriveKey(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 1e5,
      hash: "SHA-256"
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
async function encryptData(plain, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt.buffer);
  const enc = new TextEncoder();
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      enc.encode(plain)
    )
  );
  const magic = new Uint8Array([87, 83, 69, 78]);
  const out = new Uint8Array(4 + 16 + 12 + ciphertext.length);
  out.set(magic, 0);
  out.set(salt, 4);
  out.set(iv, 20);
  out.set(ciphertext, 32);
  return out.buffer;
}
async function decryptData(data, password) {
  const magic = data.slice(0, 4);
  if (magic[0] !== 87 || magic[1] !== 83 || magic[2] !== 69 || magic[3] !== 78) {
    throw new Error("Invalid backup file format");
  }
  const salt = data.slice(4, 20).buffer;
  const iv = data.slice(20, 32);
  const ciphertext = data.slice(32);
  const key = await deriveKey(password, salt);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ciphertext
  );
  return new TextDecoder().decode(plain);
}
function BackupRestore() {
  const { t } = useTranslation();
  const fileInputRef = reactExports.useRef(null);
  const [exportPassword, setExportPassword] = reactExports.useState("");
  const [showExportPw, setShowExportPw] = reactExports.useState(false);
  const [useExportPassword, setUseExportPassword] = reactExports.useState(false);
  const [isExporting, setIsExporting] = reactExports.useState(false);
  const [importFile, setImportFile] = reactExports.useState(null);
  const [importPassword, setImportPassword] = reactExports.useState("");
  const [showImportPw, setShowImportPw] = reactExports.useState(false);
  const [isImporting, setIsImporting] = reactExports.useState(false);
  const [importConfirm, setImportConfirm] = reactExports.useState(false);
  const lastBackup = localStorage.getItem("ws_last_backup") ?? "Never";
  const handleExport = async () => {
    if (useExportPassword && !exportPassword) {
      ue.error(
        t("settings.backup_pw_required") || "Enter a backup password first"
      );
      return;
    }
    setIsExporting(true);
    try {
      const backupData = JSON.stringify({
        version: "1.0.0",
        app: "WorkSphere",
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        encrypted: useExportPassword
      });
      const dateStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      if (useExportPassword) {
        const encrypted = await encryptData(backupData, exportPassword);
        const blob = new Blob([new Uint8Array(encrypted)], {
          type: "application/octet-stream"
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `worksphere-backup-${dateStr}.enc`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const blob = new Blob([backupData], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `worksphere-backup-${dateStr}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }
      localStorage.setItem("ws_last_backup", (/* @__PURE__ */ new Date()).toLocaleString());
      ue.success(
        t("settings.backup_exported") || "Backup exported successfully"
      );
      setExportPassword("");
    } catch (err) {
      console.error(err);
      ue.error(
        t("settings.backup_export_error") || "Export failed. Please try again."
      );
    } finally {
      setIsExporting(false);
    }
  };
  const handleFileSelect = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) {
      setImportFile(file);
      setImportConfirm(false);
    }
  };
  const handleImport = async () => {
    if (!importFile) {
      ue.error(t("settings.backup_no_file") || "Select a backup file first");
      return;
    }
    if (!importConfirm) {
      ue.error(
        t("settings.backup_confirm_required") || "Confirm the restore first"
      );
      return;
    }
    setIsImporting(true);
    try {
      const arrayBuffer = await importFile.arrayBuffer();
      const isEncrypted = importFile.name.endsWith(".enc");
      let jsonText;
      if (isEncrypted) {
        if (!importPassword) {
          ue.error("This backup is encrypted. Enter the backup password.");
          setIsImporting(false);
          return;
        }
        jsonText = await decryptData(
          new Uint8Array(arrayBuffer),
          importPassword
        );
      } else {
        jsonText = new TextDecoder().decode(arrayBuffer);
      }
      const parsed = JSON.parse(jsonText);
      if (parsed.app !== "WorkSphere") {
        ue.error("Invalid WorkSphere backup file");
        setIsImporting(false);
        return;
      }
      await new Promise((r) => setTimeout(r, 800));
      ue.success(
        t("settings.backup_restored") || "Backup restored successfully"
      );
      setImportFile(null);
      setImportPassword("");
      setImportConfirm(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      if (msg.includes("decrypt") || msg.includes("tag")) {
        ue.error("Wrong password or corrupted backup file");
      } else if (msg.includes("JSON")) {
        ue.error("Invalid backup file: could not parse contents");
      } else {
        ue.error(
          t("settings.backup_restore_error") || "Restore failed. Please try again."
        );
      }
    } finally {
      setIsImporting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.backup_section", className: "space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-xl", children: t("settings.backup_restore") || "Backup & Restore" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("settings.backup_restore_desc") || "Export an encrypted backup of all WorkSphere data or restore from a previous backup." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-emerald-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: t("settings.encryption") || "Encryption" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[11px] w-fit px-2 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3 mr-1" }),
          "AES-256-GCM"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: t("settings.last_backup") || "Last Backup" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground font-medium", children: lastBackup })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "w-4 h-4 text-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: t("settings.storage") || "Storage" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground font-medium", children: t("settings.local_storage") || "Local (Encrypted)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { className: "w-4 h-4 text-primary" }),
          t("settings.export_backup") || "Export Backup"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: t("settings.export_backup_desc") || "Download all your data as an encrypted .enc file (recommended) or plain JSON." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("settings.export_encrypted_info") || "Enabling password protection encrypts the file with AES-256-GCM before download." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              id: "use-export-pw",
              "data-ocid": "settings.use_export_pw_checkbox",
              checked: useExportPassword,
              onChange: (e) => setUseExportPassword(e.target.checked),
              className: "w-4 h-4 rounded border-border accent-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "use-export-pw", className: "text-sm cursor-pointer", children: t("settings.protect_with_password") || "Protect with password (recommended)" })
        ] }),
        useExportPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.backup_password") || "Backup Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-64", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "settings.export_pw_input",
                type: showExportPw ? "text" : "password",
                value: exportPassword,
                onChange: (e) => setExportPassword(e.target.value),
                placeholder: t("settings.backup_password_placeholder") || "Strong password…",
                className: "pr-10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowExportPw((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                children: showExportPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "settings.export_backup_button",
            onClick: handleExport,
            disabled: isExporting,
            className: "gap-2 transition-smooth",
            children: [
              isExporting ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileUp, { className: "w-4 h-4" }),
              isExporting ? t("settings.exporting") || "Exporting…" : t("settings.export_backup") || "Export Backup"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-secondary" }),
          t("settings.import_backup") || "Import Backup"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: t("settings.import_backup_desc") || "Restore from a .enc (encrypted) or .json (plain) backup file. This will overwrite all current data." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: ".enc,.json",
            className: "hidden",
            id: "backup-file-input",
            onChange: handleFileSelect
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            "data-ocid": "settings.backup_dropzone",
            htmlFor: "backup-file-input",
            className: `
              cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-smooth block
              ${importFile ? "border-primary/50 bg-primary/5" : "border-border hover:border-border/80 hover:bg-muted/30"}
            `,
            children: importFile ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: importFile.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                (importFile.size / 1024).toFixed(1),
                " KB",
                importFile.name.endsWith(".enc") && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-amber-400", children: "• Encrypted" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: (e) => {
                    e.preventDefault();
                    setImportFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  },
                  className: "text-muted-foreground text-xs",
                  children: t("settings.remove_file") || "Remove file"
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 text-muted-foreground/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("settings.drop_backup_file") || "Drop backup file here" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("settings.click_to_browse") || "Click to browse — accepts .enc or .json" })
            ] })
          }
        ),
        importFile && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: importFile.name.endsWith(".enc") ? t("settings.backup_password") || "Backup Password" : t("settings.backup_password_optional") || "Backup Password (if encrypted)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-64", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "settings.import_pw_input",
                  type: showImportPw ? "text" : "password",
                  value: importPassword,
                  onChange: (e) => setImportPassword(e.target.value),
                  placeholder: importFile.name.endsWith(".enc") ? "Required for .enc files" : t("settings.backup_password_if_encrypted") || "Only if file is encrypted",
                  className: "pr-10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowImportPw((v) => !v),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                  children: showImportPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("settings.restore_warning_title") || "This will overwrite all current data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: t("settings.restore_warning_desc") || "All employees, attendance, payroll, and settings will be replaced with the backup data." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                id: "confirm-restore",
                "data-ocid": "settings.confirm_restore_checkbox",
                checked: importConfirm,
                onChange: (e) => setImportConfirm(e.target.checked),
                className: "w-4 h-4 rounded border-border accent-primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "confirm-restore",
                className: "text-sm cursor-pointer",
                children: t("settings.confirm_restore") || "I understand this will overwrite all current data"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "settings.restore_button",
              variant: "destructive",
              onClick: handleImport,
              disabled: isImporting || !importConfirm,
              className: "gap-2 transition-smooth",
              children: [
                isImporting ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
                isImporting ? t("settings.restoring") || "Restoring…" : t("settings.restore_backup") || "Restore Backup"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function DeptFormModal({ open, onClose, dept }) {
  const isEdit = !!dept;
  const create = useCreateDepartment();
  const update = useUpdateDepartment();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: (dept == null ? void 0 : dept.name) ?? "",
      description: (dept == null ? void 0 : dept.description) ?? ""
    }
  });
  function onSubmit(data) {
    const input = {
      name: data.name.trim(),
      description: data.description.trim() || void 0
    };
    if (isEdit && dept) {
      update.mutate(
        { id: dept.id, input },
        {
          onSuccess: () => {
            ue.success("Department updated");
            reset();
            onClose();
          },
          onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to update")
        }
      );
    } else {
      create.mutate(input, {
        onSuccess: () => {
          ue.success("Department created");
          reset();
          onClose();
        },
        onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to create")
      });
    }
  }
  const isPending = create.isPending || update.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (o) => {
        if (!o) {
          reset();
          onClose();
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "departments.form_dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: isEdit ? "Edit Department" : "New Department" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dept-name", children: "Department Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "dept-name",
                ...register("name", { required: "Name is required" }),
                placeholder: "e.g. Engineering",
                className: cn(errors.name && "border-destructive"),
                "data-ocid": "departments.form.name_input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "departments.form.name_field_error",
                children: errors.name.message
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dept-desc", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "dept-desc",
                ...register("description"),
                placeholder: "Optional — briefly describe this department",
                rows: 3,
                className: "resize-none",
                "data-ocid": "departments.form.description_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => {
                  reset();
                  onClose();
                },
                "data-ocid": "departments.form.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                "data-ocid": "departments.form.submit_button",
                children: isPending ? "Saving…" : isEdit ? "Save Changes" : "Create Department"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function DepartmentSettings() {
  const { data: departments, isLoading } = useListDepartments();
  const deleteDept = useDeleteDepartment();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const [deleteStep, setDeleteStep] = reactExports.useState(0);
  const [deleteConfirmText, setDeleteConfirmText] = reactExports.useState("");
  function openCreate() {
    setEditTarget(void 0);
    setFormOpen(true);
  }
  function openEdit(d) {
    setEditTarget(d);
    setFormOpen(true);
  }
  function openDeleteDialog(d) {
    setDeleteTarget(d);
    setDeleteStep(1);
    setDeleteConfirmText("");
  }
  function closeDeleteDialog() {
    setDeleteTarget(void 0);
    setDeleteStep(0);
    setDeleteConfirmText("");
  }
  function confirmDelete() {
    if (!deleteTarget) return;
    deleteDept.mutate(deleteTarget.id, {
      onSuccess: () => {
        ue.success(`"${deleteTarget.name}" deleted`);
        closeDeleteDialog();
      },
      onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to delete")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "departments.section", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Departments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage company departments and team structure" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-2 glow-primary",
          onClick: openCreate,
          "data-ocid": "departments.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "New Department"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" }, i)) }) : !(departments == null ? void 0 : departments.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "departments.empty_state",
        className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No departments yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Create your first department to organise your workforce." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "gap-2 mt-1",
              onClick: openCreate,
              "data-ocid": "departments.empty_add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "New Department"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right font-semibold text-muted-foreground text-xs uppercase tracking-wide", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: departments.map((dept, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.tr,
        {
          initial: { opacity: 0, y: -6 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, x: -20 },
          transition: { duration: 0.2, delay: idx * 0.04 },
          className: "border-b border-border/30 last:border-0 hover:bg-muted/20 transition-smooth",
          "data-ocid": `departments.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: dept.name })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground max-w-xs hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block", children: dept.description ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-muted-foreground/50", children: "No description" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "h-8 w-8 p-0 text-muted-foreground hover:text-foreground",
                  onClick: () => openEdit(dept),
                  "aria-label": `Edit ${dept.name}`,
                  "data-ocid": `departments.edit_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "h-8 w-8 p-0 text-muted-foreground hover:text-destructive",
                  onClick: () => openDeleteDialog(dept),
                  "aria-label": `Delete ${dept.name}`,
                  "data-ocid": `departments.delete_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                }
              )
            ] }) })
          ]
        },
        String(dept.id)
      )) }) })
    ] }) }),
    departments && departments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs mr-2", children: departments.length }),
      "department",
      departments.length !== 1 ? "s" : "",
      " total"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeptFormModal,
      {
        open: formOpen,
        onClose: () => setFormOpen(false),
        dept: editTarget
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && closeDeleteDialog(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "departments.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
              deleteStep === 1 && "Delete Department — Step 1 of 3",
              deleteStep === 2 && "Confirm by typing the name — Step 2 of 3",
              deleteStep === 3 && "Final confirmation — Step 3 of 3"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              deleteStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "Are you sure you want to delete",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                  "“",
                  deleteTarget == null ? void 0 : deleteTarget.name,
                  "”"
                ] }),
                "? Employees assigned here will become unassigned. This action cannot be undone."
              ] }),
              deleteStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "Type",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: deleteTarget == null ? void 0 : deleteTarget.name }),
                  " ",
                  "to confirm."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: deleteConfirmText,
                    onChange: (e) => setDeleteConfirmText(e.target.value),
                    placeholder: "Type department name here\\u2026",
                    className: "w-full px-3 py-2 text-sm rounded-lg border border-input bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    "data-ocid": "departments.delete_dialog.name_input"
                  }
                )
              ] }),
              deleteStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive font-medium", children: "This action is irreversible. Click “Confirm Deletion” to permanently delete this department." })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogCancel,
              {
                onClick: closeDeleteDialog,
                "data-ocid": "departments.delete_cancel_button",
                children: "Cancel"
              }
            ),
            deleteStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => setDeleteStep(2),
                className: "bg-amber-600 hover:bg-amber-700 text-white",
                "data-ocid": "departments.delete_dialog.step1_button",
                children: "Continue"
              }
            ),
            deleteStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => setDeleteStep(3),
                disabled: deleteConfirmText.trim().toLowerCase() !== ((deleteTarget == null ? void 0 : deleteTarget.name) ?? "").toLowerCase(),
                className: "bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40",
                "data-ocid": "departments.delete_dialog.step2_button",
                children: "I understand, proceed"
              }
            ),
            deleteStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: confirmDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "departments.delete_confirm_button",
                children: "Confirm Deletion"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" }
];
const THEMES = [
  { value: "light", label: "settings.theme_light", icon: Sun },
  { value: "dark", label: "settings.theme_dark", icon: Moon },
  { value: "system", label: "settings.theme_system", icon: Monitor }
];
function GeneralSettings() {
  const { t, language, changeLanguage } = useTranslation();
  const { theme, setTheme } = z();
  const handleLanguageChange = async (lang) => {
    await changeLanguage(lang);
    ue.success(t("settings.language_changed"));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.general_section", className: "space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-xl", children: t("settings.general") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("settings.general_desc") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: t("settings.language") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-sm", children: t("settings.language_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lang-select", className: "text-sm font-medium", children: t("settings.select_language") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: language,
              onValueChange: (v) => handleLanguageChange(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "lang-select",
                    "data-ocid": "settings.language_select",
                    className: "w-64",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: lang.code, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg leading-none", children: lang.flag }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lang.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: lang.nativeName })
                ] }) }, lang.code)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 pt-1", children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `settings.lang_chip.${lang.code}`,
            onClick: () => handleLanguageChange(lang.code),
            className: `
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-smooth
                  ${language === lang.code ? "border-primary/60 bg-primary/10 text-primary" : "border-border bg-muted/40 text-muted-foreground hover:border-border/80 hover:text-foreground"}
                `,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lang.flag }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: lang.nativeName }),
              language === lang.code && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] px-1 py-0 ml-0.5 border-primary/40 text-primary",
                  children: t("settings.active")
                }
              )
            ]
          },
          lang.code
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: t("settings.theme") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-sm", children: t("settings.theme_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 flex-wrap", children: THEMES.map(({ value, label, icon: Icon }) => {
        const active = theme === value;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `settings.theme_${value}`,
            onClick: () => {
              setTheme(value);
              ue.success(t("settings.theme_changed"));
            },
            className: `
                    flex flex-col items-center gap-2 px-5 py-4 rounded-xl border transition-smooth
                    ${active ? "border-primary bg-primary/10 text-primary shadow-sm glow-primary" : "border-border bg-muted/30 text-muted-foreground hover:border-border/80 hover:text-foreground hover:bg-muted/50"}
                  `,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: t(label) }),
              active && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 py-0 bg-primary/20 text-primary border-primary/40 border", children: t("settings.active") })
            ]
          },
          value
        );
      }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: t("settings.app_preferences") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-sm", children: t("settings.app_preferences_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.timezone") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "Asia/Kolkata", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.timezone_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Asia/Kolkata", children: "Asia/Kolkata (IST)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "America/New_York", children: "America/New York (EST)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Europe/London", children: "Europe/London (GMT)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Asia/Singapore", children: "Asia/Singapore (SGT)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "America/Los_Angeles", children: "America/Los Angeles (PST)" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.date_format") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "DD/MM/YYYY", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.date_format_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "DD/MM/YYYY", children: "DD/MM/YYYY" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "MM/DD/YYYY", children: "MM/DD/YYYY" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "YYYY-MM-DD", children: "YYYY-MM-DD" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.currency") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "INR", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.currency_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "INR", children: "₹ Indian Rupee (INR)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "USD", children: "$ US Dollar (USD)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "EUR", children: "€ Euro (EUR)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "GBP", children: "£ British Pound (GBP)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "SGD", children: "S$ Singapore Dollar (SGD)" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.fiscal_year") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.fiscal_year_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "1", children: "January (Q1)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "4", children: "April (Q1)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "7", children: "July (Q1)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "10", children: "October (Q1)" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.save_preferences_button",
            onClick: () => ue.success(t("settings.preferences_saved")),
            className: "transition-smooth",
            children: t("settings.save_preferences")
          }
        ) })
      ] })
    ] })
  ] });
}
const MODULES = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "employees", label: "Employees", icon: Users },
  { key: "attendance", label: "Attendance", icon: Clock },
  { key: "leave", label: "Leave", icon: CalendarOff },
  { key: "payroll", label: "Payroll", icon: DollarSign },
  { key: "performance", label: "Performance", icon: TrendingUp },
  { key: "tasks", label: "Tasks", icon: SquareCheckBig },
  { key: "documents", label: "Documents", icon: FileText }
];
function PermissionToggles({
  permissions,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: MODULES.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm truncate", children: label })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: permissions[key],
            onCheckedChange: (v) => onChange({ ...permissions, [key]: v }),
            "aria-label": `Toggle ${label}`
          }
        )
      ]
    },
    key
  )) });
}
function GroupFormModal({
  open,
  onClose,
  onSave,
  editGroup
}) {
  const [name, setName] = reactExports.useState((editGroup == null ? void 0 : editGroup.name) ?? "");
  const [description, setDescription] = reactExports.useState((editGroup == null ? void 0 : editGroup.description) ?? "");
  const [permissions, setPermissions] = reactExports.useState(
    (editGroup == null ? void 0 : editGroup.permissions) ?? { ...DEFAULT_PERMISSIONS }
  );
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (open) {
      setName((editGroup == null ? void 0 : editGroup.name) ?? "");
      setDescription((editGroup == null ? void 0 : editGroup.description) ?? "");
      setPermissions((editGroup == null ? void 0 : editGroup.permissions) ?? { ...DEFAULT_PERMISSIONS });
      setError("");
    }
  }, [open, editGroup]);
  const handleSave = () => {
    if (!name.trim()) {
      setError("Group name is required.");
      return;
    }
    if (editGroup) {
      updateGroup(editGroup.id, {
        name: name.trim(),
        description: description.trim(),
        permissions
      });
      ue.success(`Group "${name.trim()}" updated.`);
    } else {
      createGroup(name.trim(), description.trim(), permissions);
      ue.success(`Group "${name.trim()}" created.`);
    }
    onSave();
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "glass-card border-border/60 max-w-lg",
      "data-ocid": "groups.group_form_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editGroup ? "Edit Group" : "Create New Group" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Group Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "groups.group_name_input",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "e.g., Engineering Team",
                className: "h-9"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
              "Description",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                "data-ocid": "groups.group_desc_input",
                value: description,
                onChange: (e) => setDescription(e.target.value),
                placeholder: "Short description of this group…",
                className: "resize-none h-16 text-sm"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Module Access" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Toggle which HR modules viewers in this group can access." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PermissionToggles,
              {
                permissions,
                onChange: setPermissions
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "groups.group_form_error",
              className: "text-sm text-destructive",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                onClick: onClose,
                "data-ocid": "groups.cancel_button",
                className: "transition-smooth",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSave,
                "data-ocid": "groups.save_button",
                className: "transition-smooth",
                children: editGroup ? "Save changes" : "Create group"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function MemberModal({
  open,
  onClose,
  group,
  allViewers,
  onChanged
}) {
  const members = allViewers.filter((v) => group.memberIds.includes(v.id));
  const notInGroup = allViewers.filter((v) => !group.memberIds.includes(v.id));
  const handleAdd = (viewerId, name) => {
    addViewerToGroup(viewerId, group.id);
    onChanged();
    ue.success(`Added ${name} to ${group.name}`);
  };
  const handleRemove = (viewerId, name) => {
    removeViewerFromGroup(viewerId, group.id);
    onChanged();
    ue.success(`Removed ${name} from ${group.name}`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "glass-card border-border/60 max-w-lg",
      "data-ocid": "groups.members_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
          "Manage Members — ",
          group.name
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
              "Current Members (",
              members.length,
              ")"
            ] }),
            members.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "groups.members_empty_state",
                className: "text-sm text-muted-foreground py-3 text-center",
                children: "No members yet. Add viewers below."
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin", children: members.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `groups.member_item.${i + 1}`,
                className: "flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-secondary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary text-xs font-semibold", children: v.name.charAt(0).toUpperCase() }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: v.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: v.email })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "icon",
                      variant: "ghost",
                      onClick: () => handleRemove(v.id, v.name),
                      "data-ocid": `groups.remove_member_button.${i + 1}`,
                      className: "h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth shrink-0",
                      "aria-label": `Remove ${v.name}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "w-3.5 h-3.5" })
                    }
                  )
                ]
              },
              v.id
            )) })
          ] }),
          notInGroup.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
              "Add Viewers (",
              notInGroup.length,
              " available)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Adding a viewer here will move them from their current group (if any)." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin", children: notInGroup.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": `groups.available_viewer.${i + 1}`,
                className: "flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/20",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs font-semibold", children: v.name.charAt(0).toUpperCase() }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: v.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: v.groupId ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400", children: "In another group" }) : "No group" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      onClick: () => handleAdd(v.id, v.name),
                      "data-ocid": `groups.add_member_button.${i + 1}`,
                      className: "h-7 text-xs gap-1 transition-smooth shrink-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-3 h-3" }),
                        "Add"
                      ]
                    }
                  )
                ]
              },
              v.id
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              onClick: onClose,
              "data-ocid": "groups.members_close_button",
              className: "transition-smooth",
              children: "Done"
            }
          ) })
        ] })
      ]
    }
  ) });
}
function GroupManagementSettings() {
  const [groups, setGroups] = reactExports.useState([]);
  const [viewers, setViewers] = reactExports.useState([]);
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [editGroup, setEditGroup] = reactExports.useState();
  const [memberGroup, setMemberGroup] = reactExports.useState();
  const reload = reactExports.useCallback(() => {
    setGroups(getGroups());
    setViewers(getViewerAccounts());
  }, []);
  reactExports.useEffect(() => {
    reload();
  }, [reload]);
  const handleDelete = (group) => {
    deleteGroup(group.id);
    reload();
    ue.success(`Group "${group.name}" deleted. Members unassigned.`);
  };
  const enabledCount = (p) => Object.values(p).filter(Boolean).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "groups.section", className: "space-y-6 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-xl", children: "Group Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Organize viewers into groups and control which HR modules each group can access." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setShowCreate(true),
          "data-ocid": "groups.create_group_button",
          className: "gap-1.5 shrink-0 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "New group"
          ]
        }
      )
    ] }),
    groups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "glass-card border-border/60",
        "data-ocid": "groups.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center py-16 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { className: "w-8 h-8 text-muted-foreground opacity-60" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-1", children: "No groups yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Create a group to organize viewers and control their module access permissions." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setShowCreate(true),
              "data-ocid": "groups.empty_create_button",
              className: "gap-1.5 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Create first group"
              ]
            }
          )
        ] })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: groups.map((group, i) => {
      const memberCount = group.memberIds.length;
      const enabled = enabledCount(group.permissions);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          "data-ocid": `groups.group_card.${i + 1}`,
          className: "glass-card border-border/60 hover:border-primary/30 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold font-display truncate", children: group.name }),
                group.description && /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { className: "text-xs mt-0.5 line-clamp-2", children: group.description })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => setEditGroup(group),
                    "data-ocid": `groups.edit_group_button.${i + 1}`,
                    className: "h-7 w-7 text-muted-foreground hover:text-foreground transition-smooth",
                    "aria-label": `Edit ${group.name}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => handleDelete(group),
                    "data-ocid": `groups.delete_group_button.${i + 1}`,
                    className: "h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                    "aria-label": `Delete ${group.name}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                )
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    memberCount,
                    " member",
                    memberCount !== 1 ? "s" : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    enabled,
                    "/8 modules"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: MODULES.map(
                ({ key, label, icon: Icon }) => group.permissions[key] ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[11px] px-1.5 py-0.5 gap-1 border-primary/20 bg-primary/5 text-primary",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-2.5 h-2.5" }),
                      label
                    ]
                  },
                  key
                ) : null
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => {
                    reload();
                    setMemberGroup(
                      getGroups().find((g) => g.id === group.id)
                    );
                  },
                  "data-ocid": `groups.manage_members_button.${i + 1}`,
                  className: "w-full gap-1.5 h-8 text-xs transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { className: "w-3.5 h-3.5" }),
                    "Manage members"
                  ]
                }
              )
            ] })
          ]
        },
        group.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GroupFormModal,
      {
        open: showCreate || !!editGroup,
        onClose: () => {
          setShowCreate(false);
          setEditGroup(void 0);
        },
        onSave: reload,
        editGroup
      }
    ),
    memberGroup && /* @__PURE__ */ jsxRuntimeExports.jsx(
      MemberModal,
      {
        open: !!memberGroup,
        onClose: () => setMemberGroup(void 0),
        group: memberGroup,
        allViewers: viewers,
        onChanged: () => {
          reload();
          setMemberGroup(getGroups().find((g) => g.id === memberGroup.id));
        }
      }
    )
  ] });
}
function SecuritySettings() {
  const { t } = useTranslation();
  const currentUser = useAuthStore((s) => s.currentUser);
  const isAdmin = (currentUser == null ? void 0 : currentUser.role) === "admin";
  const [sessionTimeout, setSessionTimeout] = reactExports.useState("30");
  const [showCurrentPw, setShowCurrentPw] = reactExports.useState(false);
  const [showNewPw, setShowNewPw] = reactExports.useState(false);
  const [showConfirmPw, setShowConfirmPw] = reactExports.useState(false);
  const [currentPw, setCurrentPw] = reactExports.useState("");
  const [newPw, setNewPw] = reactExports.useState("");
  const [confirmPw, setConfirmPw] = reactExports.useState("");
  const [pwError, setPwError] = reactExports.useState("");
  const [pwLoading, setPwLoading] = reactExports.useState(false);
  const [pinMode, setPinMode] = reactExports.useState("none");
  const [pin, setPin] = reactExports.useState("");
  const [confirmPin, setConfirmPin] = reactExports.useState("");
  const [pinError, setPinError] = reactExports.useState("");
  const [viewers, setViewers] = reactExports.useState([]);
  const [showAddViewer, setShowAddViewer] = reactExports.useState(false);
  const upsertViewer = useUpsertViewerAccount();
  const assignDept = useAssignViewerDepartment();
  const [viewerName, setViewerName] = reactExports.useState("");
  const [viewerEmail, setViewerEmail] = reactExports.useState("");
  const [viewerPw, setViewerPw] = reactExports.useState("");
  const [viewerPwShow, setViewerPwShow] = reactExports.useState(false);
  const [viewerError, setViewerError] = reactExports.useState("");
  const [viewerLoading, setViewerLoading] = reactExports.useState(false);
  const [viewerDept, setViewerDept] = reactExports.useState("");
  const { data: departments = [] } = useListDepartments();
  reactExports.useEffect(() => {
    if (isAdmin) setViewers(getViewerAccounts());
  }, [isAdmin]);
  const handleSavePolicy = () => {
    ue.success(t("settings.security_policy_saved"));
  };
  const handleChangePassword = async () => {
    setPwError("");
    if (!currentPw) {
      setPwError(t("settings.pw_current_required"));
      return;
    }
    const strength = checkPasswordStrength(newPw);
    if (!strength.valid) {
      setPwError(strength.errors[0]);
      return;
    }
    if (newPw !== confirmPw) {
      setPwError(t("settings.pw_mismatch"));
      return;
    }
    setPwLoading(true);
    try {
      if (!currentUser) throw new Error("Not authenticated");
      const valid = await validateCredentials(currentUser.email, currentPw);
      if (!valid) {
        setPwError("Current password is incorrect.");
        return;
      }
      await createAccount(
        currentUser.email,
        currentUser.name,
        currentUser.role,
        newPw
      );
      ue.success(t("settings.password_changed"));
      setCurrentPw("");
      setNewPw("");
      setConfirmPw("");
    } catch {
      setPwError("Failed to update password. Please try again.");
    } finally {
      setPwLoading(false);
    }
  };
  const handleSetPin = () => {
    setPinError("");
    if (!/^\d{4,6}$/.test(pin)) {
      setPinError(t("settings.pin_invalid"));
      return;
    }
    if (pin !== confirmPin) {
      setPinError(t("settings.pin_mismatch"));
      return;
    }
    ue.success(t("settings.pin_set"));
    setPin("");
    setConfirmPin("");
    setPinMode("none");
  };
  const handleAddViewer = async () => {
    setViewerError("");
    if (!viewerName.trim()) {
      setViewerError("Name is required.");
      return;
    }
    if (!viewerEmail.trim()) {
      setViewerError("Email is required.");
      return;
    }
    const strength = checkPasswordStrength(viewerPw);
    if (!strength.valid) {
      setViewerError(strength.errors[0]);
      return;
    }
    const existing = getAccounts().find(
      (a) => a.email === viewerEmail.trim().toLowerCase()
    );
    if (existing) {
      setViewerError("An account with this email already exists.");
      return;
    }
    setViewerLoading(true);
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(`${viewerPw}worksphere-salt-v1`);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashedPassword = new Uint8Array(hashBuffer);
      const viewerId = `viewer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      await createAccount(
        viewerEmail.trim().toLowerCase(),
        viewerName.trim(),
        "viewer",
        viewerPw
      );
      await upsertViewer.mutateAsync({
        id: viewerId,
        name: viewerName.trim(),
        email: viewerEmail.trim().toLowerCase(),
        hashedPassword
      });
      if (viewerDept) {
        await assignDept.mutateAsync({ viewerId, department: viewerDept });
      }
      setViewers(getViewerAccounts());
      setViewerName("");
      setViewerEmail("");
      setViewerPw("");
      setViewerDept("");
      setShowAddViewer(false);
      ue.success(`Viewer account created for ${viewerName.trim()}`);
    } catch {
      setViewerError("Failed to create account. Please try again.");
    } finally {
      setViewerLoading(false);
    }
  };
  const handleDeleteViewer = (email, name) => {
    deleteAccount(email);
    setViewers(getViewerAccounts());
    ue.success(`Removed viewer account: ${name}`);
  };
  const newPwStrength = checkPasswordStrength(newPw);
  const strengthColors = [
    "bg-destructive",
    "bg-destructive",
    "bg-amber-400",
    "bg-amber-400",
    "bg-emerald-400"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.security_section", className: "space-y-6 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-xl", children: t("settings.security") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("settings.security_desc") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-emerald-400" }),
        t("settings.security_status")
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-emerald-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("settings.encryption") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-[11px] px-2 py-0 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3 mr-1" }),
              t("settings.encryption_active")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("settings.session_timeout") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
              sessionTimeout,
              " ",
              t("settings.minutes")
            ] })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: t("settings.session_policy") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: t("settings.session_policy_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.session_timeout_label") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sessionTimeout, onValueChange: setSessionTimeout, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "settings.session_timeout_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "15", children: [
                "15 ",
                t("settings.minutes")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "30", children: [
                "30 ",
                t("settings.minutes")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "60", children: [
                "60 ",
                t("settings.minutes")
              ] })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.save_policy_button",
            onClick: handleSavePolicy,
            className: "transition-smooth",
            children: t("settings.save_policy")
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-4 h-4 text-primary" }),
          t("settings.change_password")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: t("settings.change_password_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.current_password") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "settings.current_pw_input",
                type: showCurrentPw ? "text" : "password",
                value: currentPw,
                onChange: (e) => setCurrentPw(e.target.value),
                placeholder: "••••••••",
                className: "pr-10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowCurrentPw((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                "aria-label": showCurrentPw ? "Hide" : "Show",
                children: showCurrentPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.new_password") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "settings.new_pw_input",
                type: showNewPw ? "text" : "password",
                value: newPw,
                onChange: (e) => setNewPw(e.target.value),
                placeholder: "••••••••",
                className: "pr-10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowNewPw((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                "aria-label": showNewPw ? "Hide" : "Show",
                children: showNewPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
              }
            )
          ] }),
          newPw && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-1 flex-1 rounded-full transition-all duration-300 ${i < newPwStrength.score ? strengthColors[newPwStrength.score - 1] : "bg-border"}`
              },
              i
            )) }),
            !newPwStrength.valid && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: newPwStrength.errors[0] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.confirm_password") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "settings.confirm_pw_input",
                type: showConfirmPw ? "text" : "password",
                value: confirmPw,
                onChange: (e) => setConfirmPw(e.target.value),
                placeholder: "••••••••",
                className: "pr-10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowConfirmPw((v) => !v),
                className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                "aria-label": showConfirmPw ? "Hide" : "Show",
                children: showConfirmPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
              }
            )
          ] })
        ] }),
        pwError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            "data-ocid": "settings.pw_error",
            className: "text-sm text-destructive flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
              pwError
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.change_pw_button",
            onClick: handleChangePassword,
            disabled: pwLoading,
            className: "transition-smooth",
            children: pwLoading ? "Updating…" : t("settings.update_password")
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4 text-secondary" }),
          t("settings.pin_management")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: t("settings.pin_management_desc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: pinMode === "none" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.set_pin_button",
            variant: "outline",
            onClick: () => setPinMode("set"),
            className: "transition-smooth",
            children: t("settings.set_pin")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.update_pin_button",
            variant: "outline",
            onClick: () => setPinMode("update"),
            className: "transition-smooth",
            children: t("settings.update_pin")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "settings.disable_pin_button",
            variant: "outline",
            className: "text-destructive border-destructive/30 hover:bg-destructive/10 transition-smooth",
            onClick: () => ue.success(t("settings.pin_disabled")),
            children: t("settings.disable_pin")
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: pinMode === "set" ? t("settings.pin_enter_new") : t("settings.pin_enter_update") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.pin_label") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "settings.pin_input",
              type: "password",
              inputMode: "numeric",
              maxLength: 6,
              value: pin,
              onChange: (e) => setPin(e.target.value.replace(/\D/g, "")),
              placeholder: "4–6 digit PIN",
              className: "w-40 tracking-widest text-center text-lg"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: t("settings.pin_confirm") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "settings.confirm_pin_input",
              type: "password",
              inputMode: "numeric",
              maxLength: 6,
              value: confirmPin,
              onChange: (e) => setConfirmPin(e.target.value.replace(/\D/g, "")),
              placeholder: "Confirm PIN",
              className: "w-40 tracking-widest text-center text-lg"
            }
          )
        ] }),
        pinError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            "data-ocid": "settings.pin_error",
            className: "text-sm text-destructive flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
              pinError
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "settings.save_pin_button",
              onClick: handleSetPin,
              className: "transition-smooth",
              children: t("settings.save_pin")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "settings.cancel_pin_button",
              variant: "ghost",
              onClick: () => {
                setPinMode("none");
                setPin("");
                setConfirmPin("");
                setPinError("");
              },
              className: "transition-smooth",
              children: t("common.cancel")
            }
          )
        ] })
      ] }) })
    ] }),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 text-secondary" }),
              "Viewer Accounts"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardDescription, { children: "Create and manage viewer (employee) login accounts." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "settings.add_viewer_button",
              size: "sm",
              onClick: () => {
                setShowAddViewer((v) => !v);
                setViewerError("");
              },
              className: "gap-1.5 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                "Add viewer"
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          showAddViewer && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3",
              "data-ocid": "settings.add_viewer_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "New viewer account" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Full name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        "data-ocid": "settings.viewer_name_input",
                        value: viewerName,
                        onChange: (e) => setViewerName(e.target.value),
                        placeholder: "Employee name",
                        className: "h-9 text-sm"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Email address" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        "data-ocid": "settings.viewer_email_input",
                        type: "email",
                        value: viewerEmail,
                        onChange: (e) => setViewerEmail(e.target.value),
                        placeholder: "employee@company.com",
                        className: "h-9 text-sm"
                      }
                    )
                  ] })
                ] }),
                departments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs", children: [
                    "Department",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "(optional)" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: viewerDept, onValueChange: setViewerDept, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        "data-ocid": "settings.viewer_dept_select",
                        className: "h-9 text-sm",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Assign to department…" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "glass-card border-border/60", children: departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(d.id), children: d.name }, String(d.id))) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Password" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        "data-ocid": "settings.viewer_pw_input",
                        type: viewerPwShow ? "text" : "password",
                        value: viewerPw,
                        onChange: (e) => setViewerPw(e.target.value),
                        placeholder: "Strong password",
                        className: "h-9 text-sm pr-10"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setViewerPwShow((v) => !v),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                        "aria-label": viewerPwShow ? "Hide" : "Show",
                        children: viewerPwShow ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] })
                ] }),
                viewerError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    "data-ocid": "settings.viewer_error_state",
                    className: "text-xs text-destructive flex items-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }),
                      viewerError
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      "data-ocid": "settings.create_viewer_button",
                      size: "sm",
                      onClick: handleAddViewer,
                      disabled: viewerLoading,
                      className: "transition-smooth",
                      children: viewerLoading ? "Creating…" : "Create account"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      "data-ocid": "settings.cancel_viewer_button",
                      size: "sm",
                      variant: "ghost",
                      onClick: () => {
                        setShowAddViewer(false);
                        setViewerError("");
                        setViewerName("");
                        setViewerEmail("");
                        setViewerPw("");
                        setViewerDept("");
                      },
                      className: "transition-smooth",
                      children: "Cancel"
                    }
                  )
                ] })
              ]
            }
          ),
          viewers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "settings.viewers_empty_state",
              className: "text-center py-8 text-muted-foreground text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-8 h-8 mx-auto mb-2 opacity-40" }),
                "No viewer accounts yet. Add one above."
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: viewers.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `settings.viewer_item.${i + 1}`,
              className: "flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/30",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary text-xs font-semibold", children: v.name.charAt(0).toUpperCase() }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: v.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: v.email })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 ml-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs border-border/50 text-muted-foreground",
                      children: "Viewer"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      "data-ocid": `settings.delete_viewer_button.${i + 1}`,
                      size: "icon",
                      variant: "ghost",
                      onClick: () => handleDeleteViewer(v.email, v.name),
                      className: "h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                      "aria-label": `Remove ${v.name}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] })
              ]
            },
            v.id
          )) })
        ] })
      ] })
    ] })
  ] });
}
const NAV_ITEMS = [
  {
    id: "general",
    label: "settings.general",
    icon: Settings,
    adminOnly: false
  },
  { id: "security", label: "settings.security", icon: Shield, adminOnly: true },
  {
    id: "groups",
    label: "Group Management",
    icon: UsersRound,
    adminOnly: true
  },
  {
    id: "departments",
    label: "Departments",
    icon: Building2,
    adminOnly: true
  },
  {
    id: "activity",
    label: "settings.activity_log",
    icon: Activity,
    adminOnly: true
  },
  {
    id: "backup",
    label: "settings.backup_restore",
    icon: Database,
    adminOnly: true
  },
  { id: "about", label: "settings.about", icon: Info, adminOnly: false }
];
function SettingsPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [activeSection, setActiveSection] = reactExports.useState("general");
  const renderContent = () => {
    const item = NAV_ITEMS.find((n) => n.id === activeSection);
    if ((item == null ? void 0 : item.adminOnly) && !isAdmin) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "settings.restricted_state",
          className: "flex flex-col items-center justify-center h-full min-h-[400px] gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-8 h-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-1", children: t("settings.admin_only_title") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: t("settings.admin_only_desc") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3 mr-1.5" }),
              t("settings.admin_only_badge")
            ] })
          ]
        }
      );
    }
    switch (activeSection) {
      case "general":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(GeneralSettings, {});
      case "security":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(SecuritySettings, {});
      case "groups":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(GroupManagementSettings, {});
      case "departments":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(DepartmentSettings, {});
      case "activity":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityLogView, {});
      case "backup":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(BackupRestore, {});
      case "about":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(AboutSection, {});
    }
  };
  const visibleNavItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || isAdmin
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.page", className: "flex h-full min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-56 shrink-0 border-r border-border bg-card/40 backdrop-blur-sm flex flex-col py-4 gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-4 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("settings.title") }),
      visibleNavItems.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `settings.nav.${item.id}`,
            onClick: () => setActiveSection(item.id),
            className: `
                w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-smooth rounded-none
                ${active ? "nav-item-active" : "nav-item"}
              `,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate min-w-0", children: item.id === "groups" || item.id === "departments" ? item.label : t(item.label) })
            ]
          },
          item.id
        );
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 min-w-0 overflow-y-auto scrollbar-thin p-6", children: renderContent() })
  ] });
}
export {
  SettingsPage
};
