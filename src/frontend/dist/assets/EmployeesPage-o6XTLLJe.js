import { c as createLucideIcon, u as useTranslation, r as reactExports, I as useQueryClient, j as jsxRuntimeExports, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, B as Button, N as Download, b as cn, G as Badge, X, O as DialogFooter, C as Clock, Q as ue, V as Avatar, W as AvatarImage, Y as AvatarFallback, Z as DropdownMenu, _ as DropdownMenuTrigger, $ as DropdownMenuContent, a0 as DropdownMenuItem, a1 as DropdownMenuSeparator, a2 as User, a3 as DollarSign, a4 as Search, a5 as Input, d as useControllableState, P as Primitive, f as useId, i as composeEventHandlers, k as Presence, h as useComposedRefs, a6 as useLayoutEffect2, q as createContextScope, z as useIsAdmin, U as Users, a7 as ChevronDown, a8 as RefreshCw } from "./index-BClJqh9G.js";
import { a as useCreateEmployee, b as useUpdateEmployee, u as useEmployees, c as useDepartments, d as useBenchedEmployees, e as useDeleteEmployee, f as useBenchEmployee, g as useRestoreEmployee } from "./employee-api-CixhsZeK.js";
import { F as FileSpreadsheet } from "./file-spreadsheet-DTPyug6j.js";
import { U as Upload } from "./upload-BkA5DOGM.js";
import { C as CircleCheck } from "./circle-check-DVMKwC_s.js";
import { C as CircleAlert } from "./circle-alert-baOm4jbc.js";
import { L as LoaderCircle } from "./loader-circle-DORNKaXo.js";
import { E as EmptyState, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Bv-O7TGZ.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-C1_NNYt6.js";
import { M as Mail, B as Briefcase } from "./mail-D5Yl-z6c.js";
import { E as Ellipsis } from "./ellipsis-CrM8WnpQ.js";
import { P as Pen } from "./pen-DGXB0Phu.js";
import { C as CircleX } from "./circle-x-BkMYlUBB.js";
import { T as Trash2 } from "./trash-2-CEzs4mji.js";
import { S as Separator } from "./separator-D9MF7RRU.js";
import { S as Sheet, a as SheetContent, b as SheetTitle } from "./sheet-BOgihUNt.js";
import { C as Calendar } from "./calendar-DcNWfnpo.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp } from "./select-CM-6Zl2I.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { u as useForm } from "./index.esm-B0PbRM5c.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-DcxkxVXJ.js";
import { P as Plus } from "./plus-N-8mnTv9.js";
import { T as TriangleAlert } from "./triangle-alert-tcW1orLN.js";
import "./index-CQct6_0e.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
  ["path", { d: "M17 4v16", key: "7dpous" }]
];
const ArrowDownUp = createLucideIcon("arrow-down-up", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
  ["path", { d: "M14 4h7", key: "3xa0d5" }],
  ["path", { d: "M14 9h7", key: "1icrd9" }],
  ["path", { d: "M14 15h7", key: "1mj8o2" }],
  ["path", { d: "M14 20h7", key: "11slyb" }]
];
const LayoutList = createLucideIcon("layout-list", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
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
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
const CSV_TEMPLATE_HEADERS = "firstName,lastName,email,phone,department,designation,employmentType,status,gender,dateOfBirth,joinDate,salary";
const CSV_TEMPLATE_EXAMPLE = "John,Doe,john.doe@company.com,+91 99999 00001,Engineering,Software Engineer,full_time,active,male,1990-01-15,2024-01-01,80000";
function downloadTemplate() {
  const csv = [CSV_TEMPLATE_HEADERS, CSV_TEMPLATE_EXAMPLE].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "employee_import_template.csv";
  a.click();
  URL.revokeObjectURL(url);
}
function parseCSV(text) {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const VALID_EMP_TYPES = [
    "full_time",
    "part_time",
    "contract",
    "intern"
  ];
  const VALID_STATUSES = [
    "active",
    "inactive",
    "on_leave",
    "terminated"
  ];
  const VALID_GENDERS = [
    "male",
    "female",
    "other",
    "prefer_not_to_say"
  ];
  return lines.slice(1).map((line, idx) => {
    const values = line.split(",").map((v) => v.trim());
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? "";
    });
    const errors = [];
    if (!obj.firstname) errors.push("First name required");
    if (!obj.lastname) errors.push("Last name required");
    if (!obj.email || !obj.email.includes("@"))
      errors.push("Valid email required");
    if (obj.employmenttype && !VALID_EMP_TYPES.includes(obj.employmenttype))
      errors.push(`Invalid employment type: ${obj.employmenttype}`);
    if (obj.status && !VALID_STATUSES.includes(obj.status))
      errors.push(`Invalid status: ${obj.status}`);
    if (obj.gender && !VALID_GENDERS.includes(obj.gender))
      errors.push(`Invalid gender: ${obj.gender}`);
    if (obj.salary && Number.isNaN(Number(obj.salary)))
      errors.push("Salary must be a number");
    return {
      row: idx + 2,
      data: {
        id: `import-${idx}`,
        firstName: obj.firstname,
        lastName: obj.lastname,
        email: obj.email,
        phone: obj.phone,
        department: obj.department,
        designation: obj.designation,
        employmentType: obj.employmenttype || "full_time",
        status: obj.status || "active",
        gender: obj.gender || "prefer_not_to_say",
        dateOfBirth: obj.dateofbirth,
        joinDate: obj.joindate,
        salary: Number(obj.salary) || 0,
        skills: [],
        employeeId: `EMP${String(Date.now()).slice(-5)}${idx}`,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      },
      errors
    };
  });
}
const STATUS_ICON = {
  pending: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-muted-foreground" }),
  importing: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 text-primary animate-spin" }),
  success: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-400" }),
  error: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive" })
};
const STATUS_LABEL = {
  pending: { text: "Pending", className: "text-muted-foreground" },
  importing: { text: "Importing…", className: "text-primary" },
  success: { text: "Imported", className: "text-emerald-400" },
  error: { text: "Failed", className: "text-destructive" }
};
function BulkImportModal({
  open,
  onClose,
  departments: _departments
}) {
  const { t } = useTranslation();
  const fileRef = reactExports.useRef(null);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [rows, setRows] = reactExports.useState(null);
  const [fileName, setFileName] = reactExports.useState("");
  const [progress, setProgress] = reactExports.useState(null);
  const [isImporting, setIsImporting] = reactExports.useState(false);
  const [summary, setSummary] = reactExports.useState(null);
  const createEmployee = useCreateEmployee();
  const queryClient = useQueryClient();
  function processFile(file) {
    if (!file.name.endsWith(".csv")) {
      ue.error("Please upload a CSV file");
      return;
    }
    setFileName(file.name);
    setProgress(null);
    setSummary(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const text = (_a = e.target) == null ? void 0 : _a.result;
      const parsed = parseCSV(text);
      setRows(parsed);
    };
    reader.readAsText(file);
  }
  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }
  function handleFileChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) processFile(file);
  }
  async function handleConfirmImport() {
    if (!rows) return;
    const valid = rows.filter((r) => r.errors.length === 0);
    if (valid.length === 0) return;
    const initialProgress = rows.map((r) => ({
      row: r.row,
      name: `${r.data.firstName ?? ""} ${r.data.lastName ?? ""}`.trim(),
      status: r.errors.length > 0 ? "error" : "pending",
      errorMessage: r.errors.length > 0 ? r.errors.join("; ") : void 0
    }));
    setProgress(initialProgress);
    setIsImporting(true);
    let imported = 0;
    let failed = 0;
    for (const row of valid) {
      const rowIdx = rows.indexOf(row);
      setProgress(
        (prev) => prev ? prev.map(
          (p, i) => i === rowIdx ? { ...p, status: "importing" } : p
        ) : prev
      );
      try {
        await createEmployee.mutateAsync(row.data);
        imported++;
        setProgress(
          (prev) => prev ? prev.map(
            (p, i) => i === rowIdx ? { ...p, status: "success" } : p
          ) : prev
        );
      } catch (err) {
        failed++;
        const errMsg = err instanceof Error ? err.message : "Import failed";
        setProgress(
          (prev) => prev ? prev.map(
            (p, i) => i === rowIdx ? { ...p, status: "error", errorMessage: errMsg } : p
          ) : prev
        );
      }
    }
    setIsImporting(false);
    setSummary({ imported, failed });
    queryClient.invalidateQueries({ queryKey: ["employees"] });
    queryClient.invalidateQueries({ queryKey: ["departments"] });
    if (imported > 0) {
      ue.success(
        `${imported} employee${imported !== 1 ? "s" : ""} imported successfully`
      );
    }
    if (failed > 0) {
      ue.error(`${failed} row${failed !== 1 ? "s" : ""} failed to import`);
    }
  }
  function handleReset() {
    setRows(null);
    setFileName("");
    setProgress(null);
    setSummary(null);
    setIsImporting(false);
  }
  const validCount = (rows == null ? void 0 : rows.filter((r) => r.errors.length === 0).length) ?? 0;
  const errorCount = (rows == null ? void 0 : rows.filter((r) => r.errors.length > 0).length) ?? 0;
  const showProgress = progress !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && !isImporting && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-3xl max-h-[90vh] flex flex-col",
      "data-ocid": "employees.import_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-lg flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "h-5 w-5 text-primary" }),
          t("employees.bulkImport") || "Bulk Import Employees"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Need a template?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Download and fill in the CSV template" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: downloadTemplate,
              className: "gap-2",
              "data-ocid": "employees.import.download_template",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                "Download Template"
              ]
            }
          )
        ] }),
        !rows && !showProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "flex flex-col items-center justify-center gap-4 p-10 rounded-xl border-2 border-dashed transition-colors cursor-pointer",
              isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/20"
            ),
            onDragOver: (e) => {
              e.preventDefault();
              setIsDragging(true);
            },
            onDragLeave: () => setIsDragging(false),
            onDrop: handleDrop,
            onClick: () => {
              var _a;
              return (_a = fileRef.current) == null ? void 0 : _a.click();
            },
            onKeyDown: (e) => {
              var _a;
              return e.key === "Enter" && ((_a = fileRef.current) == null ? void 0 : _a.click());
            },
            "data-ocid": "employees.import.dropzone",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 rounded-2xl bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-8 w-8 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Drop your CSV file here" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "or click to browse" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: ".csv",
                  className: "hidden",
                  onChange: handleFileChange,
                  "data-ocid": "employees.import.upload_button"
                }
              )
            ]
          }
        ),
        (rows || showProgress) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[200px]", children: fileName })
            ] }),
            !showProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20 gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                    validCount,
                    " valid"
                  ]
                }
              ),
              errorCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "bg-destructive/15 text-destructive border-destructive/20 gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5" }),
                    errorCount,
                    " errors"
                  ]
                }
              )
            ] }),
            summary && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20 gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                    summary.imported,
                    " imported"
                  ]
                }
              ),
              summary.failed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "bg-destructive/15 text-destructive border-destructive/20 gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5" }),
                    summary.failed,
                    " failed"
                  ]
                }
              )
            ] }),
            !isImporting && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleReset,
                className: "ml-auto gap-1",
                "data-ocid": "employees.import.reset_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
                  "Reset"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto scrollbar-thin rounded-xl border border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[640px] text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-card border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              ["Row", "Name", "Email", "Department", "Join Date"].map(
                (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-2.5 text-left text-xs font-medium text-muted-foreground",
                    children: h
                  },
                  h
                )
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-left text-xs font-medium text-muted-foreground", children: showProgress ? "Import Status" : "Validation" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/30", children: showProgress ? progress.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: cn(
                  "transition-colors",
                  p.status === "success" ? "bg-emerald-500/5" : p.status === "error" ? "bg-destructive/5" : p.status === "importing" ? "bg-primary/5" : ""
                ),
                "data-ocid": `employees.import.progress_row.${p.row}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-xs text-muted-foreground", children: p.row }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium", children: p.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    STATUS_ICON[p.status],
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "text-xs font-medium",
                          STATUS_LABEL[p.status].className
                        ),
                        children: STATUS_LABEL[p.status].text
                      }
                    ),
                    p.status === "error" && p.errorMessage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs text-destructive truncate max-w-[180px]",
                        title: p.errorMessage,
                        children: [
                          "— ",
                          p.errorMessage
                        ]
                      }
                    )
                  ] }) })
                ]
              },
              `prog-${p.row}`
            )) : rows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: cn(
                  row.errors.length > 0 ? "bg-destructive/5" : "hover:bg-muted/20"
                ),
                "data-ocid": `employees.import.preview_row.${row.row}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-xs text-muted-foreground", children: row.row }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2", children: [
                    row.data.firstName,
                    " ",
                    row.data.lastName
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground truncate max-w-[150px]", children: row.data.email }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.data.department || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.data.joinDate || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: row.errors.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-destructive space-y-0.5", children: row.errors.map((err) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: err }, err)) })
                  ] }) })
                ]
              },
              `row-${row.row}`
            )) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onClose,
              disabled: isImporting,
              "data-ocid": "employees.import.cancel_button",
              children: summary ? "Close" : "Cancel"
            }
          ),
          !summary && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleConfirmImport,
              disabled: !rows || validCount === 0 || isImporting,
              "data-ocid": "employees.import.confirm_button",
              children: isImporting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                "Importing…"
              ] }) : `Import ${validCount} Employee${validCount !== 1 ? "s" : ""}`
            }
          )
        ] })
      ]
    }
  ) });
}
const STATUS_CONFIG$2 = {
  active: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
  },
  inactive: {
    label: "Inactive",
    className: "bg-border/60 text-muted-foreground border-border"
  },
  on_leave: {
    label: "On Leave",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20"
  },
  terminated: {
    label: "Terminated",
    className: "bg-destructive/15 text-destructive border-destructive/20"
  }
};
function EmployeeCard({
  employee: emp,
  isAdmin,
  onClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate,
  index
}) {
  const status = STATUS_CONFIG$2[emp.status];
  const initials = `${emp.firstName[0] ?? ""}${emp.lastName[0] ?? ""}`.toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-xl p-5 cursor-pointer hover:border-primary/30 transition-all group flex flex-col gap-4",
      onClick: () => onClick(emp),
      onKeyDown: (e) => e.key === "Enter" && onClick(emp),
      "data-ocid": `employees.card.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-11 w-11 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarImage,
                {
                  src: emp.avatar,
                  alt: `${emp.firstName} ${emp.lastName}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-sm font-semibold bg-primary/20 text-primary", children: initials })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-semibold text-foreground truncate", children: [
                emp.firstName,
                " ",
                emp.lastName
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: emp.designation })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn(
                "text-xs shrink-0 border cursor-pointer",
                status.className
              ),
              onClick: (e) => {
                e.stopPropagation();
                if (isAdmin) onStatusToggle(emp);
              },
              "data-ocid": `employees.card_status.${index + 1}`,
              children: status.label
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium px-2 py-0.5 rounded-full accent-employee", children: emp.department || "Unassigned" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: emp.employeeId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: emp.email })
          ] }),
          emp.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: emp.phone })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "Joined",
            " ",
            emp.joinDate ? new Date(emp.joinDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short"
            }) : "—"
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "opacity-0 group-hover:opacity-100 transition-opacity",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-7 w-7",
                    "aria-label": "Employee actions",
                    "data-ocid": `employees.card_actions.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "h-3.5 w-3.5" })
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", className: "w-40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    DropdownMenuItem,
                    {
                      onClick: () => onEdit(emp),
                      "data-ocid": `employees.card_edit.${index + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4 mr-2" }),
                        "Edit"
                      ]
                    }
                  ),
                  onTerminate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    DropdownMenuItem,
                    {
                      onClick: () => onTerminate(emp),
                      className: "text-amber-500 focus:text-amber-500",
                      "data-ocid": `employees.card_terminate.${index + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 mr-2" }),
                        "Terminate"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    DropdownMenuItem,
                    {
                      onClick: () => onDelete(emp),
                      className: "text-destructive focus:text-destructive",
                      "data-ocid": `employees.card_delete.${index + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 mr-2" }),
                        "Delete"
                      ]
                    }
                  )
                ] })
              ] })
            }
          )
        ] })
      ]
    }
  );
}
function EmployeeCardGrid({
  employees,
  isLoading,
  isAdmin,
  onCardClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate
}) {
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", rows: 6 });
  if (!employees.length)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: isAdmin ? "employees" : "search",
        "data-ocid": "employees.empty_state"
      }
    );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: employees.map((emp, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    EmployeeCard,
    {
      employee: emp,
      isAdmin,
      onClick: onCardClick,
      onEdit,
      onDelete,
      onStatusToggle,
      onTerminate,
      index: idx
    },
    emp.id
  )) });
}
const STATUS_CONFIG$1 = {
  active: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
  },
  inactive: {
    label: "Inactive",
    className: "bg-border/60 text-muted-foreground border-border"
  },
  on_leave: {
    label: "On Leave",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20"
  },
  terminated: {
    label: "Terminated",
    className: "bg-destructive/15 text-destructive border-destructive/20"
  }
};
function InfoRow({ icon: Icon, label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-md bg-muted/50 shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-muted-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground font-medium truncate", children: value || "—" })
    ] })
  ] });
}
function EmployeeDetailDrawer({
  employee: emp,
  open,
  onClose,
  onEdit,
  isAdmin = false
}) {
  var _a, _b;
  const status = STATUS_CONFIG$1[emp.status];
  const initials = `${emp.firstName[0] ?? ""}${emp.lastName[0] ?? ""}`.toUpperCase();
  const salaryDisplay = emp.salary != null && !Number.isNaN(emp.salary) && emp.salary > 0 ? `₹${emp.salary.toLocaleString("en-IN")} / month` : "Not set";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SheetContent,
    {
      className: "w-full sm:w-[480px] sm:max-w-[480px] p-0 flex flex-col overflow-hidden",
      "data-ocid": "employees.detail_drawer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 border-b border-border/50 bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-16 w-16 shrink-0 ring-2 ring-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AvatarImage,
                  {
                    src: emp.avatar,
                    alt: `${emp.firstName} ${emp.lastName}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-lg font-bold bg-primary/20 text-primary", children: initials })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetTitle, { className: "text-lg font-display font-semibold text-foreground truncate", children: [
                  emp.firstName,
                  " ",
                  emp.lastName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: emp.designation }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: cn("text-xs border", status.className),
                      children: status.label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: emp.employeeId })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
              onEdit && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "icon",
                  className: "h-8 w-8",
                  onClick: () => onEdit(emp),
                  "data-ocid": "employees.drawer.edit_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "h-8 w-8",
                  onClick: onClose,
                  "data-ocid": "employees.drawer.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mt-4", children: [
            { label: "Department", value: emp.department || "—" },
            {
              label: "Type",
              value: emp.employmentType.replace(/_/g, " ")
            },
            {
              label: "Joined",
              value: emp.joinDate ? new Date(emp.joinDate).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric"
              }) : "—"
            }
          ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card rounded-lg p-3 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: s.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-foreground mt-0.5 capitalize", children: s.value })
              ]
            },
            s.label
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "profile", className: "flex-1 flex flex-col min-h-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsList,
            {
              className: "w-full rounded-none border-b border-border/50 bg-card h-auto p-0",
              "data-ocid": "employees.drawer.tabs",
              children: ["profile", "attendance", "leave"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: tab,
                  className: "flex-1 rounded-none py-2.5 text-sm capitalize data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                  "data-ocid": `employees.drawer.tab_${tab}`,
                  children: tab.charAt(0).toUpperCase() + tab.slice(1)
                },
                tab
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsContent,
            {
              value: "profile",
              className: "flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5 mt-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Contact Information" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: Mail, label: "Email", value: emp.email }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: Phone, label: "Phone", value: emp.phone }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: MapPin, label: "Address", value: emp.address })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Employment Details" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoRow,
                    {
                      icon: Briefcase,
                      label: "Designation",
                      value: emp.designation
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoRow,
                    {
                      icon: User,
                      label: "Gender",
                      value: (_a = emp.gender) == null ? void 0 : _a.replace(/_/g, " ")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InfoRow,
                    {
                      icon: Calendar,
                      label: "Date of Birth",
                      value: emp.dateOfBirth ? new Date(emp.dateOfBirth).toLocaleDateString() : "—"
                    }
                  ),
                  isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-md bg-muted/50 shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3.5 w-3.5 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Monthly Salary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: salaryDisplay })
                    ] })
                  ] })
                ] }),
                ((_b = emp.skills) == null ? void 0 : _b.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Skills" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: emp.skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs px-2.5 py-1 rounded-full glass-card border",
                        children: skill
                      },
                      skill
                    )) })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsContent,
            {
              value: "attendance",
              className: "flex-1 overflow-y-auto scrollbar-thin p-6 mt-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4", children: "This Month's Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
                  { label: "Present Days", value: 0, color: "text-emerald-400" },
                  { label: "Absent Days", value: 0, color: "text-destructive" },
                  { label: "Late Arrivals", value: 0, color: "text-amber-400" },
                  { label: "Total Hours", value: "0h", color: "text-primary" }
                ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: cn(
                        "text-2xl font-display font-bold",
                        stat.color
                      ),
                      children: stat.value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: stat.label })
                ] }, stat.label)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 p-4 rounded-xl bg-muted/30 border border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Full attendance calendar available in the Attendance module" }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsContent,
            {
              value: "leave",
              className: "flex-1 overflow-y-auto scrollbar-thin p-6 mt-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4", children: [
                  "Leave Balance — ",
                  (/* @__PURE__ */ new Date()).getFullYear()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
                  {
                    type: "Annual Leave",
                    total: 0,
                    used: 0,
                    color: "bg-primary"
                  },
                  {
                    type: "Sick Leave",
                    total: 0,
                    used: 0,
                    color: "bg-amber-400"
                  },
                  {
                    type: "Personal Leave",
                    total: 0,
                    used: 0,
                    color: "bg-secondary"
                  }
                ].map((leave) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "glass-card rounded-xl p-4 space-y-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: leave.type }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                          leave.used,
                          "/",
                          leave.total,
                          " days used"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn("h-full rounded-full", leave.color),
                          style: { width: "0%" }
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                        leave.total,
                        " days remaining"
                      ] })
                    ]
                  },
                  leave.type
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-4 rounded-xl bg-muted/30 border border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Full leave history available in the Leave module" }) })
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
const SORT_OPTIONS = [
  { label: "Name", value: "name" },
  { label: "Join Date", value: "joinDate" },
  { label: "Department", value: "department" }
];
function EmployeeFiltersPanel({
  filters,
  onFiltersChange,
  departments,
  sortField,
  sortDir,
  onToggleSort,
  viewMode,
  onViewModeChange
}) {
  const { t } = useTranslation();
  const [searchValue, setSearchValue] = reactExports.useState(filters.search ?? "");
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setSearchValue(filters.search ?? "");
  }, [filters.search]);
  function handleSearchChange(e) {
    const val = e.target.value;
    setSearchValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onFiltersChange({ ...filters, search: val || void 0 });
    }, 300);
  }
  function clearSearch() {
    setSearchValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onFiltersChange({ ...filters, search: void 0 });
  }
  const hasActiveFilters = filters.search || filters.department || filters.status;
  function clearFilters() {
    setSearchValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onFiltersChange({});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 px-4 sm:px-6 py-3 border-b border-border/50 bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: t("employees.searchPlaceholder") || "Search by name or email…",
          value: searchValue,
          onChange: handleSearchChange,
          className: "pl-9 h-9 text-sm bg-background",
          "data-ocid": "employees.search_input"
        }
      ),
      searchValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
          onClick: clearSearch,
          "aria-label": "Clear search",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Select,
      {
        value: filters.department ?? "all",
        onValueChange: (v) => onFiltersChange({
          ...filters,
          department: v === "all" ? void 0 : v
        }),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "h-9 w-40 text-sm bg-background",
              "data-ocid": "employees.department_select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Department" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Departments" }),
            departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Select,
      {
        value: filters.status ?? "all",
        onValueChange: (v) => onFiltersChange({
          ...filters,
          status: v === "all" ? void 0 : v
        }),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "h-9 w-36 text-sm bg-background",
              "data-ocid": "employees.status_select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Status" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "Active" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inactive", children: "Inactive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "on_leave", children: "On Leave" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "terminated", children: "Terminated" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 border border-border rounded-md bg-background overflow-hidden h-9", children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onToggleSort(opt.value),
        className: cn(
          "px-3 h-full text-xs font-medium transition-colors flex items-center gap-1",
          sortField === opt.value ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        ),
        "data-ocid": `employees.sort_${opt.value}`,
        children: [
          opt.label,
          sortField === opt.value && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArrowDownUp,
            {
              className: "h-3 w-3",
              style: {
                transform: sortDir === "desc" ? "scaleY(-1)" : void 0
              }
            }
          )
        ]
      },
      opt.value
    )) }),
    hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick: clearFilters,
        className: "h-9 text-xs gap-1",
        "data-ocid": "employees.clear_filters",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
          "Clear"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center border border-border rounded-md overflow-hidden h-9 bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onViewModeChange("table"),
          className: cn(
            "px-3 h-full transition-colors",
            viewMode === "table" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
          ),
          "aria-label": "Table view",
          "data-ocid": "employees.view_table",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutList, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onViewModeChange("card"),
          className: cn(
            "px-3 h-full transition-colors",
            viewMode === "card" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
          ),
          "aria-label": "Card view",
          "data-ocid": "employees.view_card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-4 w-4" })
        }
      )
    ] })
  ] });
}
function EmployeeFormModal({
  open,
  onClose,
  employee,
  departments
}) {
  const { t } = useTranslation();
  const isEdit = !!employee;
  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  const [avatarPreview, setAvatarPreview] = reactExports.useState(
    (employee == null ? void 0 : employee.avatar) ?? null
  );
  const fileRef = reactExports.useRef(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      firstName: (employee == null ? void 0 : employee.firstName) ?? "",
      lastName: (employee == null ? void 0 : employee.lastName) ?? "",
      email: (employee == null ? void 0 : employee.email) ?? "",
      phone: (employee == null ? void 0 : employee.phone) ?? "",
      department: (employee == null ? void 0 : employee.department) ?? "",
      designation: (employee == null ? void 0 : employee.designation) ?? "",
      employmentType: (employee == null ? void 0 : employee.employmentType) ?? "full_time",
      status: (employee == null ? void 0 : employee.status) ?? "active",
      gender: (employee == null ? void 0 : employee.gender) ?? "prefer_not_to_say",
      dateOfBirth: (employee == null ? void 0 : employee.dateOfBirth) ?? "",
      joinDate: (employee == null ? void 0 : employee.joinDate) ?? "",
      salary: (employee == null ? void 0 : employee.salary) ? String(employee.salary) : "",
      address: (employee == null ? void 0 : employee.address) ?? ""
    }
  });
  function handleAvatarChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      ue.error("Image must be under 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a2;
      return setAvatarPreview((_a2 = ev.target) == null ? void 0 : _a2.result);
    };
    reader.readAsDataURL(file);
  }
  function onSubmit(data) {
    const payload = {
      ...employee,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      designation: data.designation,
      employmentType: data.employmentType,
      status: data.status,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth,
      joinDate: data.joinDate,
      salary: data.salary ? Number(data.salary) : void 0,
      address: data.address,
      avatar: avatarPreview ?? void 0,
      skills: (employee == null ? void 0 : employee.skills) ?? []
    };
    if (isEdit && employee) {
      updateEmployee.mutate(
        { id: employee.id, data: payload },
        {
          onSuccess: () => {
            ue.success("Employee updated successfully");
            onClose();
          },
          onError: (err) => ue.error(
            err instanceof Error ? err.message : "Failed to update employee"
          )
        }
      );
    } else {
      createEmployee.mutate(payload, {
        onSuccess: () => {
          ue.success("Employee added successfully");
          onClose();
        },
        onError: (err) => ue.error(
          err instanceof Error ? err.message : "Failed to add employee"
        )
      });
    }
  }
  const isPending = createEmployee.isPending || updateEmployee.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin",
      "data-ocid": "employees.form_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: isEdit ? t("employees.edit") || "Edit Employee" : t("employees.add") || "Add New Employee" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-5 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "relative h-20 w-20 rounded-full border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer overflow-hidden flex items-center justify-center bg-muted/30",
                onClick: () => {
                  var _a;
                  return (_a = fileRef.current) == null ? void 0 : _a.click();
                },
                onKeyDown: (e) => {
                  var _a;
                  return e.key === "Enter" && ((_a = fileRef.current) == null ? void 0 : _a.click());
                },
                children: avatarPreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: avatarPreview,
                    alt: "Avatar",
                    className: "h-full w-full object-cover"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-6 w-6 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Profile Photo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Upload JPG/PNG, max 2MB" }),
              avatarPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setAvatarPreview(null),
                  className: "text-xs text-destructive mt-1 hover:underline",
                  children: "Remove photo"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handleAvatarChange,
                "data-ocid": "employees.form.avatar_upload"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "firstName", children: "First Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "firstName",
                  ...register("firstName", { required: true }),
                  className: cn(errors.firstName && "border-destructive"),
                  "data-ocid": "employees.form.firstname_input"
                }
              ),
              errors.firstName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "employees.form.firstname_field_error",
                  children: "Required"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "lastName", children: "Last Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "lastName",
                  ...register("lastName", { required: true }),
                  className: cn(errors.lastName && "border-destructive"),
                  "data-ocid": "employees.form.lastname_input"
                }
              ),
              errors.lastName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "employees.form.lastname_field_error",
                  children: "Required"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "email",
                  type: "email",
                  ...register("email", { required: true }),
                  className: cn(errors.email && "border-destructive"),
                  "data-ocid": "employees.form.email_input"
                }
              ),
              errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "employees.form.email_field_error",
                  children: "Required"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "phone",
                  ...register("phone"),
                  "data-ocid": "employees.form.phone_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Department *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: watch("department"),
                  onValueChange: (v) => setValue("department", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        "data-ocid": "employees.form.department_select",
                        className: cn(errors.department && "border-destructive"),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select department" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "designation", children: "Designation *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "designation",
                  ...register("designation", { required: true }),
                  className: cn(errors.designation && "border-destructive"),
                  "data-ocid": "employees.form.designation_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Employment Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: watch("employmentType"),
                  onValueChange: (v) => setValue("employmentType", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "employees.form.emptype_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "full_time", children: "Full Time" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "part_time", children: "Part Time" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "contract", children: "Contract" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "intern", children: "Intern" })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: watch("status"),
                  onValueChange: (v) => setValue("status", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "employees.form.status_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "Active" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inactive", children: "Inactive" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "on_leave", children: "On Leave" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "terminated", children: "Terminated" })
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Gender" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: watch("gender"),
                  onValueChange: (v) => setValue("gender", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "employees.form.gender_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "male", children: "Male" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "female", children: "Female" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "other", children: "Other" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "prefer_not_to_say", children: "Prefer not to say" })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "joinDate", children: "Hire Date *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "joinDate",
                  type: "date",
                  ...register("joinDate", { required: true }),
                  className: cn(errors.joinDate && "border-destructive"),
                  "data-ocid": "employees.form.joindate_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dateOfBirth", children: "Date of Birth" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "dateOfBirth",
                  type: "date",
                  ...register("dateOfBirth"),
                  "data-ocid": "employees.form.dob_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "salary", children: "Monthly Salary (₹)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "salary",
                  type: "text",
                  inputMode: "numeric",
                  placeholder: "e.g. 50000",
                  ...register("salary"),
                  "data-ocid": "employees.form.salary_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "address", children: "Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "address",
                rows: 2,
                ...register("address"),
                className: "resize-none",
                "data-ocid": "employees.form.address_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                "data-ocid": "employees.form.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                "data-ocid": "employees.form.submit_button",
                children: isPending ? "Saving…" : isEdit ? "Save Changes" : "Add Employee"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const STATUS_CONFIG = {
  active: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
  },
  inactive: {
    label: "Inactive",
    className: "bg-border/60 text-muted-foreground border-border"
  },
  on_leave: {
    label: "On Leave",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20"
  },
  terminated: {
    label: "Terminated",
    className: "bg-destructive/15 text-destructive border-destructive/20"
  }
};
function SortableHeader({
  field,
  label,
  sortField,
  sortDir,
  onToggle
}) {
  const isActive = sortField === field;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onToggle(field),
      className: "flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer select-none group w-full",
      children: [
        label,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ArrowDownUp,
          {
            className: cn(
              "h-3.5 w-3.5 transition-opacity",
              isActive ? "opacity-100 text-primary" : "opacity-0 group-hover:opacity-50"
            ),
            style: {
              transform: isActive && sortDir === "desc" ? "scaleY(-1)" : void 0
            }
          }
        )
      ]
    }
  ) });
}
function EmployeeTable({
  employees,
  isLoading,
  isAdmin,
  onRowClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate,
  sortField,
  sortDir,
  onToggleSort
}) {
  const { t } = useTranslation();
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 });
  if (!employees.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: isAdmin ? "employees" : "search",
        actionLabel: isAdmin ? t("employees.add") || "Add Employee" : void 0,
        "data-ocid": "employees.empty_state"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[800px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border/50 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SortableHeader,
        {
          field: "name",
          label: "Employee",
          sortField,
          sortDir,
          onToggle: onToggleSort
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide", children: "ID" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SortableHeader,
        {
          field: "department",
          label: "Department",
          sortField,
          sortDir,
          onToggle: onToggleSort
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide", children: "Designation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide", children: "Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SortableHeader,
        {
          field: "joinDate",
          label: "Hire Date",
          sortField,
          sortDir,
          onToggle: onToggleSort
        }
      ),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide w-12", children: "Actions" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border/30", children: employees.map((emp, idx) => {
      const status = STATUS_CONFIG[emp.status];
      const initials = `${emp.firstName[0]}${emp.lastName[0]}`.toUpperCase();
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "hover:bg-muted/20 transition-colors cursor-pointer group",
          onClick: () => onRowClick(emp),
          onKeyDown: (e) => e.key === "Enter" && onRowClick(emp),
          tabIndex: 0,
          "data-ocid": `employees.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "h-9 w-9 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AvatarImage,
                  {
                    src: emp.avatar,
                    alt: `${emp.firstName} ${emp.lastName}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs font-semibold bg-primary/20 text-primary", children: initials })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-medium text-foreground truncate", children: [
                  emp.firstName,
                  " ",
                  emp.lastName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: emp.email })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: emp.employeeId }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: emp.department }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: emp.designation }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: cn(
                  "text-xs cursor-pointer border select-none",
                  status.className
                ),
                onClick: (e) => {
                  e.stopPropagation();
                  if (isAdmin) onStatusToggle(emp);
                },
                title: isAdmin ? "Click to toggle status" : void 0,
                "data-ocid": `employees.status_badge.${idx + 1}`,
                children: status.label
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: new Date(emp.joinDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric"
            }) }) }),
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: "px-4 py-3 text-right",
                onClick: (e) => e.stopPropagation(),
                onKeyDown: (e) => e.stopPropagation(),
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity",
                      "data-ocid": `employees.actions.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "h-4 w-4" })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", className: "w-40", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      DropdownMenuItem,
                      {
                        onClick: () => onEdit(emp),
                        "data-ocid": `employees.edit_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4 mr-2" }),
                          "Edit"
                        ]
                      }
                    ),
                    onTerminate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      DropdownMenuItem,
                      {
                        onClick: () => onTerminate(emp),
                        className: "text-amber-500 focus:text-amber-500",
                        "data-ocid": `employees.terminate_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 mr-2" }),
                          "Terminate"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      DropdownMenuItem,
                      {
                        onClick: () => onDelete(emp),
                        className: "text-destructive focus:text-destructive",
                        "data-ocid": `employees.delete_button.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 mr-2" }),
                          "Delete"
                        ]
                      }
                    )
                  ] })
                ] })
              }
            )
          ]
        },
        emp.id
      );
    }) })
  ] }) }) });
}
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible$1.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME = "CollapsibleTrigger";
var CollapsibleTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "CollapsibleContent";
var CollapsibleContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent$1.displayName = CONTENT_NAME;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible$1;
function Collapsible({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "collapsible", ...props });
}
function CollapsibleTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CollapsibleTrigger$1,
    {
      "data-slot": "collapsible-trigger",
      ...props
    }
  );
}
function CollapsibleContent({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CollapsibleContent$1,
    {
      "data-slot": "collapsible-content",
      ...props
    }
  );
}
function TerminateDialog({
  employee,
  open,
  onClose,
  onConfirm,
  isPending
}) {
  const [reason, setReason] = reactExports.useState("");
  function handleConfirm() {
    onConfirm(reason.trim() || "No reason provided");
    setReason("");
  }
  function handleClose() {
    setReason("");
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md",
      "data-ocid": "employees.terminate_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2 font-display", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-amber-400" }),
          "Terminate Employee"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "You are terminating",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
              employee == null ? void 0 : employee.firstName,
              " ",
              employee == null ? void 0 : employee.lastName
            ] }),
            ". Their data will be retained in a",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-400 font-semibold", children: "benched" }),
            " state for 3 months before permanent deletion."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "terminate-reason", children: "Reason for Termination" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "terminate-reason",
                value: reason,
                onChange: (e) => setReason(e.target.value),
                placeholder: "e.g. Contract ended, restructuring, performance…",
                rows: 3,
                className: "resize-none",
                "data-ocid": "employees.terminate_dialog.reason_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 px-3 py-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "Data retention: 3 months from today. After that, the employee record will be permanently deleted." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: handleClose,
              "data-ocid": "employees.terminate_dialog.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              disabled: isPending,
              className: "bg-amber-600 hover:bg-amber-700 text-white",
              onClick: handleConfirm,
              "data-ocid": "employees.terminate_dialog.confirm_button",
              children: isPending ? "Terminating…" : "Terminate Employee"
            }
          )
        ] })
      ]
    }
  ) });
}
function BenchedEmployeeRow({
  item,
  index,
  onRestore,
  onHardDelete
}) {
  const { employee: emp, bench } = item;
  const benchDate = bench.benchDate ? new Date(bench.benchDate).toLocaleDateString() : "—";
  const expiryDate = bench.benchDate ? (() => {
    const d = new Date(bench.benchDate);
    d.setMonth(d.getMonth() + 3);
    return d.toLocaleDateString();
  })() : "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `employees.benched_row.${index}`,
      className: "flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-xl border border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/10 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-orange-500/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-400 text-sm font-semibold", children: emp.firstName.charAt(0) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate", children: [
                emp.firstName,
                " ",
                emp.lastName
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs border-orange-500/30 bg-orange-500/10 text-orange-400 shrink-0",
                  children: "Benched"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
              emp.designation,
              " · ",
              emp.department
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Terminated" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: benchDate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Auto-delete" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-amber-400", children: expiryDate })
          ] }),
          bench.reason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:max-w-48 space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Reason" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-medium text-foreground truncate",
                title: bench.reason,
                children: bench.reason
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 sm:ml-2 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "h-8 gap-1.5 text-xs border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10",
              onClick: () => onRestore(item),
              "data-ocid": `employees.benched_restore_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Restore"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              className: "h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10",
              onClick: () => onHardDelete(item),
              "aria-label": `Permanently delete ${emp.firstName} ${emp.lastName}`,
              "data-ocid": `employees.benched_delete_button.${index}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function BenchedEmployeesPanel({
  employees,
  onRestore,
  onHardDelete
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Collapsible, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-orange-500/25 rounded-2xl overflow-hidden bg-orange-500/5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleTrigger,
      {
        asChild: true,
        "data-ocid": "employees.benched_section_toggle",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-orange-500/10 transition-smooth text-left",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-orange-500/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-orange-400" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Benched Employees" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Data retained for 3 months before auto-deletion" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs",
                    children: employees.length
                  }
                ),
                open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 space-y-2", children: employees.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        "data-ocid": "employees.benched_empty_state",
        className: "text-xs text-muted-foreground text-center py-6",
        children: "No benched employees"
      }
    ) : employees.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      BenchedEmployeeRow,
      {
        item,
        index: i + 1,
        onRestore,
        onHardDelete
      },
      item.employee.id
    )) }) })
  ] }) });
}
function EmployeesPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [viewMode, setViewMode] = reactExports.useState("table");
  const [filters, setFilters] = reactExports.useState({});
  const [sortField, setSortField] = reactExports.useState("name");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const [page, setPage] = reactExports.useState(1);
  const [pageSize, setPageSize] = reactExports.useState(10);
  const [selectedEmployee, setSelectedEmployee] = reactExports.useState(
    null
  );
  const [editEmployee, setEditEmployee] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [deleteStep, setDeleteStep] = reactExports.useState(0);
  const [deleteConfirmText, setDeleteConfirmText] = reactExports.useState("");
  const [terminateTarget, setTerminateTarget] = reactExports.useState(null);
  const [showAddModal, setShowAddModal] = reactExports.useState(false);
  const [showBulkImport, setShowBulkImport] = reactExports.useState(false);
  const { data, isLoading } = useEmployees(filters);
  const { data: departments } = useDepartments();
  const { data: benchedEmployees = [] } = useBenchedEmployees();
  const deleteEmployee = useDeleteEmployee();
  const benchEmployee = useBenchEmployee();
  const restoreEmployee = useRestoreEmployee();
  const updateEmployee = useUpdateEmployee();
  const allEmployees = (data == null ? void 0 : data.data) ?? [];
  const activeEmployees = reactExports.useMemo(() => {
    let list = allEmployees;
    if (filters.status) {
      list = list.filter((e) => e.status === filters.status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (e) => `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) || e.email.toLowerCase().includes(q)
      );
    }
    if (filters.department) {
      list = list.filter((e) => e.department === filters.department);
    }
    return list;
  }, [allEmployees, filters]);
  const benchedList = isAdmin ? benchedEmployees : [];
  const sorted = reactExports.useMemo(() => {
    const list = [...activeEmployees];
    list.sort((a, b) => {
      let av = "";
      let bv = "";
      if (sortField === "name") {
        av = `${a.firstName} ${a.lastName}`;
        bv = `${b.firstName} ${b.lastName}`;
      }
      if (sortField === "joinDate") {
        av = a.joinDate;
        bv = b.joinDate;
      }
      if (sortField === "department") {
        av = a.department;
        bv = b.department;
      }
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
    return list;
  }, [activeEmployees, sortField, sortDir]);
  const paginated = reactExports.useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  function handleToggleSort(field) {
    if (sortField === field) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortField(field);
      setSortDir("asc");
    }
  }
  function handleStatusToggle(emp) {
    if (!isAdmin) return;
    const next = emp.status === "active" ? "inactive" : "active";
    updateEmployee.mutate(
      { id: emp.id, data: { status: next } },
      {
        onSuccess: () => ue.success(`${emp.firstName} marked ${next.replace("_", " ")}`)
      }
    );
  }
  function openDeleteDialog(emp) {
    setDeleteTarget(emp);
    setDeleteStep(1);
    setDeleteConfirmText("");
  }
  function closeDeleteDialog() {
    setDeleteTarget(null);
    setDeleteStep(0);
    setDeleteConfirmText("");
  }
  function handleTerminate(emp) {
    setTerminateTarget(emp);
  }
  function confirmTerminate(reason) {
    if (!terminateTarget) return;
    benchEmployee.mutate(
      { id: terminateTarget.id, reason },
      {
        onSuccess: () => {
          ue.success(
            `${terminateTarget.firstName} ${terminateTarget.lastName} has been benched`
          );
          setTerminateTarget(null);
        },
        onError: (e) => ue.error(
          e instanceof Error ? e.message : "Failed to bench employee"
        )
      }
    );
  }
  function handleRestoreBenched(item) {
    restoreEmployee.mutate(item.employee.id, {
      onSuccess: () => ue.success(
        `${item.employee.firstName} ${item.employee.lastName} restored to active`
      ),
      onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to restore")
    });
  }
  function handleHardDeleteBenched(item) {
    openDeleteDialog(item.employee);
  }
  function handleExportCSV() {
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Status",
      "Join Date",
      "Salary"
    ];
    const rows = sorted.map((e) => [
      e.employeeId,
      `${e.firstName} ${e.lastName}`,
      e.email,
      e.phone,
      e.department,
      e.designation,
      e.status,
      e.joinDate,
      e.salary
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Exported to employees.csv");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full min-h-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border/50 bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg accent-employee", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: t("employees.title") || "Employees" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            sorted.length,
            " ",
            t("employees.total") || "total employees",
            benchedList.length > 0 && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-orange-400", children: [
              "· ",
              benchedList.length,
              " benched"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-2 h-9",
            onClick: handleExportCSV,
            "data-ocid": "employees.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: t("employees.export") || "Export CSV" })
            ]
          }
        ),
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2 h-9",
              onClick: () => setShowBulkImport(true),
              "data-ocid": "employees.import_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: t("employees.import") || "Import" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-2 h-9",
              onClick: () => setShowAddModal(true),
              "data-ocid": "employees.add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                t("employees.add") || "Add Employee"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeFiltersPanel,
      {
        filters,
        onFiltersChange: (f) => {
          setFilters(f);
          setPage(1);
        },
        departments: (departments == null ? void 0 : departments.map((d) => d.name)) ?? [],
        sortField,
        sortDir,
        onToggleSort: handleToggleSort,
        viewMode,
        onViewModeChange: setViewMode
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto scrollbar-thin p-4 sm:p-6 space-y-5", children: [
      viewMode === "table" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmployeeTable,
        {
          employees: paginated,
          isLoading,
          isAdmin: isAdmin ?? false,
          onRowClick: setSelectedEmployee,
          onEdit: (e) => setEditEmployee(e),
          onDelete: openDeleteDialog,
          onStatusToggle: handleStatusToggle,
          onTerminate: isAdmin ? handleTerminate : void 0,
          sortField,
          sortDir,
          onToggleSort: handleToggleSort
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmployeeCardGrid,
        {
          employees: paginated,
          isLoading,
          isAdmin: isAdmin ?? false,
          onCardClick: setSelectedEmployee,
          onEdit: (e) => setEditEmployee(e),
          onDelete: openDeleteDialog,
          onStatusToggle: handleStatusToggle,
          onTerminate: isAdmin ? handleTerminate : void 0
        }
      ),
      !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Rows per page:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: String(pageSize),
              onValueChange: (v) => {
                setPageSize(Number(v));
                setPage(1);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "h-8 w-16",
                    "data-ocid": "employees.pagesize_select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [10, 25, 50].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(n), children: n }, n)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            (page - 1) * pageSize + 1,
            "–",
            Math.min(page * pageSize, sorted.length),
            " of ",
            sorted.length
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              disabled: page === 1,
              onClick: () => setPage((p) => p - 1),
              "data-ocid": "employees.pagination_prev",
              children: "‹ Prev"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-3 text-sm text-muted-foreground", children: [
            page,
            " / ",
            totalPages
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              disabled: page === totalPages,
              onClick: () => setPage((p) => p + 1),
              "data-ocid": "employees.pagination_next",
              children: "Next ›"
            }
          )
        ] })
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
        BenchedEmployeesPanel,
        {
          employees: benchedList,
          onRestore: handleRestoreBenched,
          onHardDelete: handleHardDeleteBenched
        }
      )
    ] }),
    showAddModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeFormModal,
      {
        open: showAddModal,
        onClose: () => setShowAddModal(false),
        departments: (departments == null ? void 0 : departments.map((d) => d.name)) ?? []
      }
    ),
    editEmployee && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeFormModal,
      {
        open: !!editEmployee,
        employee: editEmployee,
        onClose: () => setEditEmployee(null),
        departments: (departments == null ? void 0 : departments.map((d) => d.name)) ?? []
      }
    ),
    selectedEmployee && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeDetailDrawer,
      {
        employee: selectedEmployee,
        open: !!selectedEmployee,
        onClose: () => setSelectedEmployee(null),
        isAdmin: isAdmin ?? false,
        onEdit: isAdmin ? (e) => {
          setSelectedEmployee(null);
          setEditEmployee(e);
        } : void 0
      }
    ),
    showBulkImport && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BulkImportModal,
      {
        open: showBulkImport,
        onClose: () => setShowBulkImport(false),
        departments: (departments == null ? void 0 : departments.map((d) => d.name)) ?? []
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TerminateDialog,
      {
        employee: terminateTarget,
        open: !!terminateTarget,
        onClose: () => setTerminateTarget(null),
        onConfirm: confirmTerminate,
        isPending: benchEmployee.isPending
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && closeDeleteDialog(),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "employees.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
              deleteStep === 1 && "Delete Employee — Step 1 of 3",
              deleteStep === 2 && "Confirm by typing the name — Step 2 of 3",
              deleteStep === 3 && "Final confirmation — Step 3 of 3"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              deleteStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "This will permanently remove",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                  deleteTarget == null ? void 0 : deleteTarget.firstName,
                  " ",
                  deleteTarget == null ? void 0 : deleteTarget.lastName
                ] }),
                " ",
                "(",
                deleteTarget == null ? void 0 : deleteTarget.employeeId,
                "). All records will be irrecoverably deleted. This action cannot be undone."
              ] }),
              deleteStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "Type",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
                    deleteTarget == null ? void 0 : deleteTarget.firstName,
                    " ",
                    deleteTarget == null ? void 0 : deleteTarget.lastName
                  ] }),
                  " ",
                  "to confirm."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: deleteConfirmText,
                    onChange: (e) => setDeleteConfirmText(e.target.value),
                    placeholder: "Type full name here…",
                    className: "w-full px-3 py-2 text-sm rounded-lg border border-input bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    "data-ocid": "employees.delete_dialog.name_input"
                  }
                )
              ] }),
              deleteStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive font-medium", children: "This action cannot be undone. Click “Delete permanently” to confirm." })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogCancel,
              {
                onClick: closeDeleteDialog,
                "data-ocid": "employees.delete_dialog.cancel_button",
                children: "Cancel"
              }
            ),
            deleteStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => setDeleteStep(2),
                className: "bg-amber-600 hover:bg-amber-700 text-white",
                "data-ocid": "employees.delete_dialog.step1_button",
                children: "Continue"
              }
            ),
            deleteStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => setDeleteStep(3),
                disabled: deleteConfirmText.trim().toLowerCase() !== `${deleteTarget == null ? void 0 : deleteTarget.firstName} ${deleteTarget == null ? void 0 : deleteTarget.lastName}`.toLowerCase(),
                className: "bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40",
                "data-ocid": "employees.delete_dialog.step2_button",
                children: "I understand, proceed"
              }
            ),
            deleteStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => {
                  if (!deleteTarget) return;
                  deleteEmployee.mutate(deleteTarget.id, {
                    onSuccess: () => {
                      ue.success(
                        `${deleteTarget.firstName} ${deleteTarget.lastName} permanently deleted`
                      );
                      closeDeleteDialog();
                    }
                  });
                },
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "employees.delete_dialog.confirm_button",
                children: "Delete permanently"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  EmployeesPage
};
