import { c as createLucideIcon, aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, ab as createActor, j as jsxRuntimeExports, u as useTranslation, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, B as Button, X, G as Badge, z as useIsAdmin, r as reactExports, H as Building2, N as Download, ae as useAuthStore, a5 as Input, T as TrendingUp, a3 as DollarSign, F as FileText } from "./index-BClJqh9G.js";
import { u as useEmployees } from "./employee-api-CixhsZeK.js";
import { u as useMutation } from "./index-CQct6_0e.js";
import { E as EmptyState, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Bv-O7TGZ.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-C1_NNYt6.js";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-DcxkxVXJ.js";
import { C as Checkbox } from "./checkbox-DVC_D1_v.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CM-6Zl2I.js";
import { S as Separator } from "./separator-D9MF7RRU.js";
import { P as Printer, R as ResponsiveContainer, B as CartesianGrid, X as XAxis, Y as YAxis, E as Tooltip, F as Legend, I as Bar, z as LineChart, H as Line } from "./LineChart-Djf5_xMz.js";
import { L as Lock } from "./lock-sHiM667m.js";
import { F as FileSpreadsheet } from "./file-spreadsheet-DTPyug6j.js";
import { U as UserPlus } from "./user-plus-DoXykdCw.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { S as Save } from "./save-BPNZw6Yo.js";
import { C as ChartColumn } from "./chart-column-D5k2hqxj.js";
import { B as BarChart } from "./BarChart-CmMcIaMA.js";
import { S as Settings2 } from "./settings-2-D41leKA5.js";
import "./circle-alert-baOm4jbc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode);
function mapPayrollRecord(r) {
  const parts = r.month.split("-").map(Number);
  const year = parts[0] ?? (/* @__PURE__ */ new Date()).getFullYear();
  const month = parts[1] ?? (/* @__PURE__ */ new Date()).getMonth() + 1;
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    month,
    year,
    basicSalary: Number(r.grossSalary),
    allowances: [],
    deductions: [{ type: "tax", amount: Number(r.totalDeductions) }],
    grossSalary: Number(r.grossSalary),
    netSalary: Number(r.netSalary),
    tax: Number(r.totalDeductions),
    status: r.status === "finalized" ? "paid" : "draft",
    processedAt: new Date(Number(r.generatedAt) / 1e6).toISOString()
  };
}
function mapSalaryStructure(s) {
  return {
    employeeId: String(s.employeeId),
    basicSalary: Number(s.base),
    houseRentAllowance: Number(s.hra),
    transportAllowance: Number(s.da),
    medicalAllowance: Number(s.otherAllowances),
    providentFund: Number(s.insuranceDeduction),
    professionalTax: Number(s.taxDeduction)
  };
}
const EMPTY_SALARY = {
  employeeId: "",
  basicSalary: 0,
  houseRentAllowance: 0,
  transportAllowance: 0,
  medicalAllowance: 0,
  providentFund: 0,
  professionalTax: 0
};
function toMonthText(month, year) {
  return `${year}-${String(month).padStart(2, "0")}`;
}
function usePayrollRecords(month, year) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payroll", month, year],
    queryFn: async () => {
      if (!actor) return [];
      const now = /* @__PURE__ */ new Date();
      const monthText = toMonthText(
        month ?? now.getMonth() + 1,
        year ?? now.getFullYear()
      );
      const raw = await actor.getPayrollByMonth(monthText);
      return raw.map(mapPayrollRecord);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1e3
  });
}
function useSalaryStructure(employeeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["salary-structure", employeeId],
    queryFn: async () => {
      if (!actor) return { ...EMPTY_SALARY, employeeId };
      const raw = await actor.getSalaryStructure(BigInt(employeeId));
      if (!raw) return { ...EMPTY_SALARY, employeeId };
      return mapSalaryStructure(raw);
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 5 * 60 * 1e3
  });
}
function useSaveSalaryStructure() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (s) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.saveSalaryStructure({
        employeeId: BigInt(s.employeeId),
        base: BigInt(s.basicSalary),
        hra: BigInt(s.houseRentAllowance),
        da: BigInt(s.transportAllowance),
        otherAllowances: BigInt(s.medicalAllowance),
        insuranceDeduction: BigInt(s.providentFund),
        taxDeduction: BigInt(s.professionalTax),
        loanDeduction: BigInt(0),
        otherDeductions: BigInt(0)
      });
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["salary-structure", vars.employeeId]
      });
    }
  });
}
function useProcessPayroll() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ month, year }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.generateMonthlyPayroll(toMonthText(month, year));
      await actor.finalizePayrollMonth(toMonthText(month, year));
      return { month, year };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payroll"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
const MONTHS$3 = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function fmt$4(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}
function PrintablePayslip({ record, employee }) {
  const monthName = MONTHS$3[record.month - 1];
  const totalAllowances = record.allowances.reduce((s, a) => s + a.amount, 0);
  const totalDeductions = record.deductions.reduce((s, d) => s + d.amount, 0) + record.tax;
  const fullName = employee ? `${employee.firstName} ${employee.lastName}` : record.employeeId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        fontFamily: "Arial, sans-serif",
        maxWidth: "794px",
        margin: "0 auto",
        padding: "40px",
        color: "#1a1a1a",
        background: "#ffffff",
        fontSize: "13px",
        lineHeight: "1.5"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              borderBottom: "2px solid #2563eb",
              paddingBottom: "20px",
              marginBottom: "24px"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        style: {
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#2563eb",
                          margin: 0
                        },
                        children: "WorkSphere"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        style: { color: "#6b7280", margin: "4px 0 0", fontSize: "12px" },
                        children: "HR & Payroll Management System"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { fontSize: "18px", fontWeight: "bold", margin: 0 }, children: "PAYSLIP" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        style: { color: "#6b7280", margin: "4px 0 0", fontSize: "12px" },
                        children: [
                          monthName,
                          " ",
                          record.year
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "24px",
              marginBottom: "24px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    style: {
                      fontSize: "13px",
                      fontWeight: "bold",
                      marginBottom: "8px",
                      color: "#374151"
                    },
                    children: "EMPLOYEE DETAILS"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Name", value: fullName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PrintRow,
                    {
                      label: "Employee ID",
                      value: (employee == null ? void 0 : employee.employeeId) ?? "—"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PrintRow,
                    {
                      label: "Department",
                      value: (employee == null ? void 0 : employee.department) ?? "—"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    PrintRow,
                    {
                      label: "Designation",
                      value: (employee == null ? void 0 : employee.designation) ?? "—"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Join Date", value: (employee == null ? void 0 : employee.joinDate) ?? "—" })
                ] }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    style: {
                      fontSize: "13px",
                      fontWeight: "bold",
                      marginBottom: "8px",
                      color: "#374151"
                    },
                    children: "BANK DETAILS"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Bank", value: "HDFC Bank" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Account No.", value: "XXXX XXXX XXXX 1234" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "IFSC Code", value: "HDFC0001234" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Payment Mode", value: "NEFT" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PrintRow, { label: "Payment Date", value: record.paidAt ?? "—" })
                ] }) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "16px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "table",
                {
                  style: {
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1px solid #e5e7eb"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { background: "#eff6ff" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "8px 12px",
                            textAlign: "left",
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "#1e40af"
                          },
                          children: "EARNINGS"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "8px 12px",
                            textAlign: "right",
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "#1e40af"
                          },
                          children: "AMOUNT"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid #e5e7eb" }, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "6px 12px" }, children: "Basic Salary" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            style: {
                              padding: "6px 12px",
                              textAlign: "right",
                              fontFamily: "monospace"
                            },
                            children: fmt$4(record.basicSalary)
                          }
                        )
                      ] }),
                      record.allowances.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "tr",
                        {
                          style: { borderTop: "1px solid #f3f4f6" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "6px 12px" }, children: a.type }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                style: {
                                  padding: "6px 12px",
                                  textAlign: "right",
                                  fontFamily: "monospace"
                                },
                                children: fmt$4(a.amount)
                              }
                            )
                          ]
                        },
                        `print-earn-${a.type}`
                      )),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "tr",
                        {
                          style: {
                            borderTop: "2px solid #e5e7eb",
                            background: "#f9fafb",
                            fontWeight: "bold"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "8px 12px" }, children: "Total Earnings" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                style: {
                                  padding: "8px 12px",
                                  textAlign: "right",
                                  fontFamily: "monospace"
                                },
                                children: fmt$4(record.basicSalary + totalAllowances)
                              }
                            )
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "table",
                {
                  style: {
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1px solid #e5e7eb"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { background: "#fff1f2" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "8px 12px",
                            textAlign: "left",
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "#be123c"
                          },
                          children: "DEDUCTIONS"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "th",
                        {
                          style: {
                            padding: "8px 12px",
                            textAlign: "right",
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "#be123c"
                          },
                          children: "AMOUNT"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                      record.deductions.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "tr",
                        {
                          style: { borderTop: "1px solid #f3f4f6" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "6px 12px" }, children: d.type }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                style: {
                                  padding: "6px 12px",
                                  textAlign: "right",
                                  fontFamily: "monospace"
                                },
                                children: fmt$4(d.amount)
                              }
                            )
                          ]
                        },
                        `print-ded-${d.type}`
                      )),
                      record.tax > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "1px solid #f3f4f6" }, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "6px 12px" }, children: "Income Tax (TDS)" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            style: {
                              padding: "6px 12px",
                              textAlign: "right",
                              fontFamily: "monospace"
                            },
                            children: fmt$4(record.tax)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "tr",
                        {
                          style: {
                            borderTop: "2px solid #e5e7eb",
                            background: "#f9fafb",
                            fontWeight: "bold"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "8px 12px" }, children: "Total Deductions" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "td",
                              {
                                style: {
                                  padding: "8px 12px",
                                  textAlign: "right",
                                  fontFamily: "monospace"
                                },
                                children: fmt$4(totalDeductions)
                              }
                            )
                          ]
                        }
                      )
                    ] })
                  ]
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "#eff6ff",
              border: "2px solid #2563eb",
              borderRadius: "8px",
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0, fontSize: "12px", color: "#6b7280" }, children: [
                  "NET PAY FOR ",
                  monthName.toUpperCase(),
                  " ",
                  record.year
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      margin: "4px 0 0",
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: "#1e40af",
                      fontFamily: "monospace"
                    },
                    children: fmt$4(record.netSalary)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right", fontSize: "12px", color: "#6b7280" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0 }, children: [
                  "Gross Salary: ",
                  fmt$4(record.grossSalary)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "2px 0 0" }, children: [
                  "Total Deductions: ",
                  fmt$4(totalDeductions)
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              borderTop: "1px solid #e5e7eb",
              paddingTop: "16px",
              display: "flex",
              justifyContent: "space-between",
              fontSize: "11px",
              color: "#9ca3af"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: "This is a computer-generated payslip and does not require a physical signature." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0 }, children: [
                "Generated by WorkSphere · ",
                (/* @__PURE__ */ new Date()).toLocaleDateString()
              ] })
            ]
          }
        )
      ]
    }
  );
}
function PrintRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", color: "#6b7280", width: "45%" }, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { padding: "3px 0", fontWeight: 500 }, children: value })
  ] });
}
const MONTHS$2 = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function fmt$3(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}
function PayslipModal({
  record,
  employee,
  open,
  onClose
}) {
  const { t } = useTranslation();
  const monthName = MONTHS$2[record.month - 1];
  const totalDeductions = record.deductions.reduce((s, d) => s + d.amount, 0) + record.tax;
  function handlePrint() {
    const printable = document.getElementById("payslip-print-content");
    if (!printable) {
      window.print();
      return;
    }
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Payslip ${employee ? `${employee.firstName} ${employee.lastName}` : record.employeeId} - ${monthName} ${record.year}</title><style>*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#fff;color:#1a1a1a}</style></head><body>${printable.innerHTML}</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    if (win) {
      win.addEventListener("load", () => {
        win.print();
        URL.revokeObjectURL(url);
      });
    } else {
      URL.revokeObjectURL(url);
      window.print();
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open,
        onOpenChange: (v) => {
          if (!v) onClose();
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "glass-surface max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin",
            "data-ocid": "payroll.payslip_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-lg font-display font-bold", children: t("payroll.payslip") || "Payslip" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                    monthName,
                    " ",
                    record.year
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "gap-2",
                      onClick: handlePrint,
                      "data-ocid": "payroll.print_payslip_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4" }),
                        t("payroll.download") || "Download PDF"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      onClick: onClose,
                      "data-ocid": "payroll.payslip_close_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                    }
                  )
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 flex flex-wrap gap-4 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center text-base font-bold text-primary shrink-0", children: employee ? employee.firstName[0] + employee.lastName[0] : "?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: employee ? `${employee.firstName} ${employee.lastName}` : record.employeeId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                    employee == null ? void 0 : employee.designation,
                    " · ",
                    employee == null ? void 0 : employee.department
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: employee == null ? void 0 : employee.email })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("payroll.employeeId") || "Employee ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-medium", children: (employee == null ? void 0 : employee.employeeId) ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-1 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs", children: record.status.toUpperCase() })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-3", children: t("payroll.earnings") || "Earnings" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LineItem, { label: "Basic Salary", amount: record.basicSalary }),
                  record.allowances.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LineItem,
                    {
                      label: a.type,
                      amount: a.amount
                    },
                    `allowance-${a.type}`
                  ))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LineItem, { label: "Gross Salary", amount: record.grossSalary, bold: true })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-3", children: t("payroll.deductions") || "Deductions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  record.deductions.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LineItem,
                    {
                      label: d.type,
                      amount: d.amount,
                      negative: true
                    },
                    `deduction-${d.type}`
                  )),
                  record.tax > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LineItem,
                    {
                      label: "Income Tax (TDS)",
                      amount: record.tax,
                      negative: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LineItem,
                  {
                    label: "Total Deductions",
                    amount: totalDeductions,
                    negative: true,
                    bold: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("payroll.netPay") || "Net Pay" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-emerald-400 font-mono", children: fmt$3(record.netSalary) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                    "Gross: ",
                    fmt$3(record.grossSalary)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                    "Deductions: ",
                    fmt$3(totalDeductions)
                  ] })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground mb-3", children: t("payroll.bankDetails") || "Bank Details" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: "Account Number" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono", children: "XXXX XXXX XXXX 1234" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: "IFSC Code" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono", children: "HDFC0001234" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: "Bank Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "HDFC Bank" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: "Payment Mode" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "NEFT" })
                  ] })
                ] })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "payslip-print-content", className: "hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PrintablePayslip, { record, employee }) })
  ] });
}
function LineItem({
  label,
  amount,
  negative,
  bold
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex items-center justify-between ${bold ? "font-semibold" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-sm ${bold ? "text-foreground" : "text-muted-foreground"}`,
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-sm font-mono ${negative ? "text-red-600" : "text-foreground"}`,
            children: negative ? `- ${fmt$3(amount)}` : fmt$3(amount)
          }
        )
      ]
    }
  );
}
const MONTHS$1 = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function fmt$2(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}
function statusBadge$1(status) {
  if (status === "paid")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs", children: "Paid" });
  if (status === "processed")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-500/15 text-blue-400 border border-blue-500/20 text-xs", children: "Processed" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-500/15 text-amber-400 border border-amber-500/20 text-xs", children: "Draft" });
}
function MonthlyPayrollTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const now = /* @__PURE__ */ new Date();
  const [month, setMonth] = reactExports.useState(now.getMonth() + 1);
  const [year, setYear] = reactExports.useState(now.getFullYear());
  const [selected, setSelected] = reactExports.useState([]);
  const [payslipRecord, setPayslipRecord] = reactExports.useState(
    null
  );
  const [finalized, setFinalized] = reactExports.useState(false);
  const { data: records = [], isLoading } = usePayrollRecords(month, year);
  const { data: empData } = useEmployees();
  const processPayroll = useProcessPayroll();
  const employees = (empData == null ? void 0 : empData.data) ?? [];
  const empMap = Object.fromEntries(employees.map((e) => [e.id, e]));
  const allSelected = records.length > 0 && selected.length === records.length;
  const toggleAll = () => setSelected(allSelected ? [] : records.map((r) => r.id));
  const toggleOne = (id) => setSelected(
    (prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
  );
  function handleGenerate() {
    if (finalized) return;
    processPayroll.mutate(
      { month, year },
      {
        onSuccess: () => ue.success(
          t("payroll.generated") || `Payroll generated for ${MONTHS$1[month - 1]} ${year}`
        )
      }
    );
  }
  function handleFinalize() {
    setFinalized(true);
    ue.success(
      t("payroll.finalized") || `Payroll finalized for ${MONTHS$1[month - 1]} ${year}`
    );
  }
  function exportCSV() {
    const rows = [
      [
        "Employee",
        "Department",
        "Basic",
        "Gross",
        "Deductions",
        "Net",
        "Status"
      ],
      ...records.map((r) => {
        const emp = empMap[r.employeeId];
        const totalDed = r.deductions.reduce((s, d) => s + d.amount, 0) + r.tax;
        return [
          emp ? `${emp.firstName} ${emp.lastName}` : r.employeeId,
          (emp == null ? void 0 : emp.department) ?? "",
          r.basicSalary,
          r.grossSalary,
          totalDed,
          r.netSalary,
          r.status
        ];
      })
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Payroll_${MONTHS$1[month - 1]}_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("CSV exported");
  }
  function exportNEFT() {
    const rows = [
      ["Employee Name", "Account Number", "IFSC Code", "Amount", "Remarks"],
      ...records.map((r) => {
        const emp = empMap[r.employeeId];
        return [
          emp ? `${emp.firstName} ${emp.lastName}` : r.employeeId,
          "XXXXXXXXXXXX",
          "HDFC0001234",
          r.netSalary,
          `Salary ${MONTHS$1[month - 1]} ${year}`
        ];
      })
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `NEFT_${MONTHS$1[month - 1]}_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Bank transfer file exported");
  }
  const totalGross = records.reduce((s, r) => s + r.grossSalary, 0);
  const totalNet = records.reduce((s, r) => s + r.netSalary, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 flex flex-wrap gap-3 items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-center flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: String(month),
            onValueChange: (v) => setMonth(Number(v)),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "payroll.month_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MONTHS$1.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(i + 1), children: m }, m)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: String(year),
            onValueChange: (v) => setYear(Number(v)),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-28", "data-ocid": "payroll.year_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [2023, 2024, 2025, 2026].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(y), children: y }, y)) })
            ]
          }
        ),
        finalized && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-3 w-3" }),
          "Finalized"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
        isAdmin && !finalized && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "gap-2",
            onClick: handleGenerate,
            disabled: processPayroll.isPending,
            "data-ocid": "payroll.generate_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4" }),
              t("payroll.generate") || "Generate Payroll"
            ]
          }
        ),
        isAdmin && records.length > 0 && !finalized && /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "gap-2",
              "data-ocid": "payroll.finalize_open_modal_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4" }),
                t("payroll.finalize") || "Finalize Month"
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "payroll.finalize_dialog", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Finalize Payroll?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                "This will lock all payroll records for ",
                MONTHS$1[month - 1],
                " ",
                year,
                ". This action cannot be undone."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "payroll.finalize_cancel_button", children: "Cancel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AlertDialogAction,
                {
                  onClick: handleFinalize,
                  "data-ocid": "payroll.finalize_confirm_button",
                  children: "Confirm Finalize"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "gap-2",
            onClick: exportCSV,
            "data-ocid": "payroll.export_csv_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "h-4 w-4" }),
              "Export CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "gap-2",
            onClick: exportNEFT,
            "data-ocid": "payroll.export_neft_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4" }),
              "Bank Transfer"
            ]
          }
        )
      ] })
    ] }),
    records.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      {
        label: "Employees",
        value: String(records.length),
        icon: UserPlus
      },
      { label: "Total Gross", value: fmt$2(totalGross), icon: DollarIcon },
      {
        label: "Total Deductions",
        value: fmt$2(totalGross - totalNet),
        icon: null
      },
      { label: "Total Net", value: fmt$2(totalNet), icon: null }
    ].map(({ label, value }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `text-lg font-bold font-mono ${i === 3 ? "text-emerald-400" : "text-foreground"}`,
          children: value
        }
      )
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : records.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        title: "No payroll records",
        description: `No payroll data for ${MONTHS$1[month - 1]} ${year}. Generate payroll to proceed.`,
        actionLabel: isAdmin ? "Generate Payroll" : void 0,
        onAction: isAdmin ? handleGenerate : void 0
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50", children: [
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 w-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Checkbox,
          {
            checked: allSelected,
            onCheckedChange: toggleAll,
            "data-ocid": "payroll.select_all_checkbox"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left text-muted-foreground font-medium", children: "Employee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left text-muted-foreground font-medium", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Basic" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Gross" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Deductions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Net Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-center text-muted-foreground font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-center text-muted-foreground font-medium", children: "Action" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: records.map((record, idx) => {
        const emp = empMap[record.employeeId];
        const totalDed = record.deductions.reduce((s, d) => s + d.amount, 0) + record.tax;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
            "data-ocid": `payroll.item.${idx + 1}`,
            children: [
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Checkbox,
                {
                  checked: selected.includes(record.id),
                  onCheckedChange: () => toggleOne(record.id),
                  "data-ocid": `payroll.checkbox.${idx + 1}`
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary", children: emp ? emp.firstName[0] + emp.lastName[0] : "?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: emp ? `${emp.firstName} ${emp.lastName}` : record.employeeId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: emp == null ? void 0 : emp.employeeId })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-muted-foreground", children: (emp == null ? void 0 : emp.department) ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono", children: fmt$2(record.basicSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono", children: fmt$2(record.grossSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono text-destructive", children: fmt$2(totalDed) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono font-semibold text-emerald-400", children: fmt$2(record.netSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center", children: statusBadge$1(record.status) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "gap-1 text-xs",
                  onClick: () => setPayslipRecord(record),
                  "data-ocid": `payroll.view_payslip.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                    "Payslip"
                  ]
                }
              ) })
            ]
          },
          record.id
        );
      }) })
    ] }) }) }),
    isAdmin && selected.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BulkAdjustBar,
      {
        selected,
        month,
        year,
        onDone: () => setSelected([])
      }
    ),
    payslipRecord && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PayslipModal,
      {
        record: payslipRecord,
        employee: empMap[payslipRecord.employeeId],
        open: !!payslipRecord,
        onClose: () => setPayslipRecord(null)
      }
    )
  ] });
}
function DollarIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className, children: "₹" });
}
function BulkAdjustBar({ selected, onDone }) {
  const [type, setType] = reactExports.useState("bonus");
  const [amount, setAmount] = reactExports.useState("");
  function apply() {
    if (!amount || Number.isNaN(Number(amount))) return;
    ue.success(
      `${type === "bonus" ? "Bonus" : "Deduction"} of ₹${amount} applied to ${selected.length} employee(s)`
    );
    onDone();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-xl p-4 flex flex-wrap items-center gap-3 border border-primary/20",
      "data-ocid": "payroll.bulk_adjust_bar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium text-foreground", children: [
          selected.length,
          " selected"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: type,
            onValueChange: (v) => setType(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-36", "data-ocid": "payroll.bulk_type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "bonus", children: "Bonus" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "deduction", children: "Deduction" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            placeholder: "Amount (₹)",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            className: "h-9 w-36 rounded-md border border-input bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring",
            "data-ocid": "payroll.bulk_amount_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", onClick: apply, "data-ocid": "payroll.bulk_apply_button", children: "Apply" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "ghost",
            onClick: onDone,
            "data-ocid": "payroll.bulk_cancel_button",
            children: "Cancel"
          }
        )
      ]
    }
  );
}
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function fmt$1(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}
function statusBadge(status) {
  if (status === "paid")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs", children: "Paid" });
  if (status === "processed")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-500/15 text-blue-400 border border-blue-500/20 text-xs", children: "Processed" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-amber-500/15 text-amber-400 border border-amber-500/20 text-xs", children: "Draft" });
}
function PayslipHistory() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useAuthStore((s) => s.currentUser);
  const [filterEmployee, setFilterEmployee] = reactExports.useState("all");
  const [filterYear, setFilterYear] = reactExports.useState("all");
  const [payslipRecord, setPayslipRecord] = reactExports.useState(
    null
  );
  const { data: records = [], isLoading } = usePayrollRecords();
  const { data: empData } = useEmployees();
  const employees = (empData == null ? void 0 : empData.data) ?? [];
  const empMap = Object.fromEntries(employees.map((e) => [e.id, e]));
  const visibleRecords = isAdmin ? records : records.filter((r) => {
    const emp = employees.find((e) => e.email === (currentUser == null ? void 0 : currentUser.email));
    return emp ? r.employeeId === emp.id : false;
  });
  const filtered = visibleRecords.filter((r) => {
    if (filterEmployee !== "all" && r.employeeId !== filterEmployee)
      return false;
    if (filterYear !== "all" && String(r.year) !== filterYear) return false;
    return true;
  });
  const years = [...new Set(records.map((r) => r.year))].sort((a, b) => b - a);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 flex flex-wrap gap-3 items-center", children: [
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterEmployee, onValueChange: setFilterEmployee, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-52",
            "data-ocid": "payslip_history.employee_filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Employees" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Employees" }),
          employees.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: e.id, children: [
            e.firstName,
            " ",
            e.lastName
          ] }, e.id))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterYear, onValueChange: setFilterYear, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            className: "w-32",
            "data-ocid": "payslip_history.year_filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Years" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Years" }),
          years.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(y), children: y }, y))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
        filtered.length,
        " record(s)"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        title: "No payslips found",
        description: "No payslip records match the selected filters."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50", children: [
        isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left text-muted-foreground font-medium", children: "Employee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left text-muted-foreground font-medium", children: "Month" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-left text-muted-foreground font-medium", children: "Year" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Gross" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-right text-muted-foreground font-medium", children: "Net Pay" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-center text-muted-foreground font-medium", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 text-center text-muted-foreground font-medium", children: "Download" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((record, idx) => {
        const emp = empMap[record.employeeId];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
            "data-ocid": `payslip_history.item.${idx + 1}`,
            children: [
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary", children: emp ? emp.firstName[0] + emp.lastName[0] : "?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: emp ? `${emp.firstName} ${emp.lastName}` : record.employeeId })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-foreground", children: MONTHS[record.month - 1] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-foreground", children: record.year }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono", children: fmt$1(record.grossSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-mono font-semibold text-emerald-400", children: fmt$1(record.netSalary) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center", children: statusBadge(record.status) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "gap-1 text-xs",
                  onClick: () => setPayslipRecord(record),
                  "data-ocid": `payslip_history.download.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
                    t("payroll.download") || "Download"
                  ]
                }
              ) })
            ]
          },
          record.id
        );
      }) })
    ] }) }) }),
    payslipRecord && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PayslipModal,
      {
        record: payslipRecord,
        employee: empMap[payslipRecord.employeeId],
        open: !!payslipRecord,
        onClose: () => setPayslipRecord(null)
      }
    )
  ] });
}
function fmt(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(n);
}
const DEFAULT_FORM = {
  basicSalary: 0,
  hra: 0,
  da: 0,
  transport: 0,
  medical: 0,
  otherAllowance: 0,
  providentFund: 0,
  professionalTax: 200,
  incomeTax: 0,
  insurance: 0,
  loan: 0,
  otherDeduction: 0
};
function SalaryStructureForm() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [selectedEmployee, setSelectedEmployee] = reactExports.useState("");
  const [form, setForm] = reactExports.useState(DEFAULT_FORM);
  const { data: empData } = useEmployees();
  const { data: structure, isLoading } = useSalaryStructure(selectedEmployee);
  const saveStructure = useSaveSalaryStructure();
  const employees = (empData == null ? void 0 : empData.data) ?? [];
  reactExports.useEffect(() => {
    if (!structure) return;
    setForm({
      basicSalary: structure.basicSalary,
      hra: structure.houseRentAllowance,
      da: 0,
      transport: structure.transportAllowance,
      medical: structure.medicalAllowance,
      otherAllowance: 0,
      providentFund: structure.providentFund,
      professionalTax: structure.professionalTax,
      incomeTax: 0,
      insurance: 0,
      loan: 0,
      otherDeduction: 0
    });
  }, [structure]);
  const grossSalary = form.basicSalary + form.hra + form.da + form.transport + form.medical + form.otherAllowance;
  const totalDeductions = form.providentFund + form.professionalTax + form.incomeTax + form.insurance + form.loan + form.otherDeduction;
  const netSalary = grossSalary - totalDeductions;
  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: Number(value) || 0 }));
  }
  function handleSave() {
    var _a;
    if (!selectedEmployee) {
      ue.error("Please select an employee first");
      return;
    }
    const empName = ((_a = employees.find((e) => e.id === selectedEmployee)) == null ? void 0 : _a.firstName) ?? selectedEmployee;
    saveStructure.mutate(
      {
        employeeId: selectedEmployee,
        basicSalary: form.basicSalary,
        houseRentAllowance: form.hra,
        transportAllowance: form.transport,
        medicalAllowance: form.medical,
        providentFund: form.providentFund,
        professionalTax: form.professionalTax
      },
      {
        onSuccess: () => ue.success(`Salary structure saved for ${empName}`),
        onError: () => ue.error("Failed to save salary structure")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 flex flex-wrap gap-4 items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-48", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "mb-1.5 text-xs text-muted-foreground", children: t("payroll.selectEmployee") || "Select Employee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedEmployee, onValueChange: setSelectedEmployee, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "salary_structure.employee_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Choose employee…" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: employees.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: e.id, children: [
            e.firstName,
            " ",
            e.lastName,
            " — ",
            e.employeeId
          ] }, e.id)) })
        ] })
      ] }),
      selectedEmployee && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "gap-2",
          onClick: handleSave,
          disabled: saveStructure.isPending,
          "data-ocid": "salary_structure.save_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
            saveStructure.isPending ? "Saving…" : t("payroll.saveStructure") || "Save Structure"
          ]
        }
      )
    ] }),
    selectedEmployee && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-4 lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-400 inline-block" }),
          t("payroll.earnings") || "Earnings"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Basic Salary",
            value: form.basicSalary,
            onChange: (v) => set("basicSalary", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.basic_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "HRA",
            value: form.hra,
            onChange: (v) => set("hra", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.hra_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Dearness Allowance (DA)",
            value: form.da,
            onChange: (v) => set("da", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.da_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Transport Allowance",
            value: form.transport,
            onChange: (v) => set("transport", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.transport_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Medical Allowance",
            value: form.medical,
            onChange: (v) => set("medical", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.medical_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Other Allowances",
            value: form.otherAllowance,
            onChange: (v) => set("otherAllowance", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.other_allowance_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-4 lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-red-400 inline-block" }),
          t("payroll.deductions") || "Deductions"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Provident Fund (PF)",
            value: form.providentFund,
            onChange: (v) => set("providentFund", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.pf_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Professional Tax",
            value: form.professionalTax,
            onChange: (v) => set("professionalTax", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.pt_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Income Tax (TDS)",
            value: form.incomeTax,
            onChange: (v) => set("incomeTax", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.tax_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Insurance",
            value: form.insurance,
            onChange: (v) => set("insurance", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.insurance_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Loan EMI",
            value: form.loan,
            onChange: (v) => set("loan", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.loan_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FormField,
          {
            label: "Other Deductions",
            value: form.otherDeduction,
            onChange: (v) => set("otherDeduction", v),
            disabled: !isAdmin || isLoading,
            ocid: "salary_structure.other_deduction_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 space-y-4 lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "h-4 w-4 text-primary" }),
          t("payroll.preview") || "Calculation Preview"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PreviewLine, { label: "Basic Salary", value: fmt(form.basicSalary) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PreviewLine,
            {
              label: "Total Allowances",
              value: fmt(
                form.hra + form.da + form.transport + form.medical + form.otherAllowance
              ),
              color: "text-emerald-400"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PreviewLine, { label: "Gross Salary", value: fmt(grossSalary), bold: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PreviewLine,
            {
              label: "Total Deductions",
              value: fmt(totalDeductions),
              color: "text-red-400"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PreviewLine,
            {
              label: "Net Salary",
              value: fmt(netSalary),
              bold: true,
              color: "text-emerald-400",
              large: true
            }
          )
        ] }),
        !isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-4", children: t("payroll.viewOnly") || "View only — contact admin to make changes" })
      ] })
    ] }),
    !selectedEmployee && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl py-16 flex flex-col items-center justify-center gap-3 text-center",
        "data-ocid": "salary_structure.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-2xl bg-amber-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "h-7 w-7 text-amber-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: t("payroll.selectToView") || "Select an employee to view or edit salary structure" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: t("payroll.structureHelp") || "Configure base salary, allowances, and deductions. Net pay preview updates in real-time." })
        ]
      }
    )
  ] });
}
function FormField({
  label,
  value,
  onChange,
  disabled,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground", children: "₹" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "number",
          value: value || "",
          onChange: (e) => onChange(e.target.value),
          disabled,
          className: "pl-7 font-mono text-sm",
          placeholder: "0",
          "data-ocid": ocid
        }
      )
    ] })
  ] });
}
function PreviewLine({
  label,
  value,
  bold,
  color,
  large
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `text-sm ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`,
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `font-mono ${large ? "text-lg font-bold" : "text-sm"} ${color ?? (bold ? "text-foreground" : "text-foreground")}`,
        children: value
      }
    )
  ] });
}
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function fmtK(n) {
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)}L`;
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(0)}K`;
  return `₹${n}`;
}
function SalaryTrendsChart() {
  const { t } = useTranslation();
  const { data: records = [], isLoading } = usePayrollRecords();
  const byMonth = {};
  for (const r of records) {
    const key = `${r.year}-${String(r.month).padStart(2, "0")}`;
    if (!byMonth[key]) byMonth[key] = { gross: 0, net: 0, count: 0 };
    byMonth[key].gross += r.grossSalary;
    byMonth[key].net += r.netSalary;
    byMonth[key].count += 1;
  }
  const syntheticMonths = [
    { year: 2025, month: 1, gross: 78e4, net: 69e4, count: 6 },
    { year: 2025, month: 2, gross: 792e3, net: 7e5, count: 6 },
    { year: 2025, month: 3, gross: 798e3, net: 705e3, count: 6 },
    { year: 2025, month: 4, gross: 81e4, net: 714e3, count: 6 }
  ];
  const chartData = syntheticMonths.map((s) => {
    const key = `${s.year}-${String(s.month).padStart(2, "0")}`;
    const real = byMonth[key];
    return {
      label: `${MONTHS_SHORT[s.month - 1]} ${s.year}`,
      gross: real ? real.gross : s.gross,
      net: real ? real.net : s.net,
      avgSalary: real ? Math.round(real.net / real.count) : Math.round(s.net / s.count)
    };
  });
  const totalPayroll = chartData.reduce((s, d) => s + d.net, 0);
  const avgPayroll = chartData.length ? Math.round(totalPayroll / chartData.length) : 0;
  const peakMonth = chartData.reduce(
    (max, d) => d.gross > max.gross ? d : max,
    chartData[0]
  );
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", rows: 3 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: t("payroll.totalPayrollCost") || "Total Payroll Cost (4mo)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-mono text-emerald-400", children: fmtK(totalPayroll) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: t("payroll.avgMonthlyCost") || "Avg Monthly Net" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-mono text-primary", children: fmtK(avgPayroll) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4 col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: t("payroll.peakMonth") || "Peak Payroll Month" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground", children: (peakMonth == null ? void 0 : peakMonth.label) ?? "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: peakMonth ? fmtK(peakMonth.gross) : "" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground", children: t("payroll.payrollCostByMonth") || "Payroll Cost by Month" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: chartData, barGap: 4, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CartesianGrid,
          {
            strokeDasharray: "3 3",
            stroke: "oklch(var(--border) / 0.4)",
            vertical: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          XAxis,
          {
            dataKey: "label",
            tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
            axisLine: false,
            tickLine: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          YAxis,
          {
            tickFormatter: fmtK,
            tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
            axisLine: false,
            tickLine: false,
            width: 60
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tooltip,
          {
            formatter: (value) => [fmtK(value)],
            contentStyle: {
              background: "oklch(var(--card))",
              border: "1px solid oklch(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
              color: "oklch(var(--foreground))"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, { wrapperStyle: { fontSize: "12px" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Bar,
          {
            dataKey: "gross",
            name: "Gross Payroll",
            fill: "oklch(0.62 0.18 250 / 0.7)",
            radius: [4, 4, 0, 0]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Bar,
          {
            dataKey: "net",
            name: "Net Payroll",
            fill: "oklch(0.62 0.18 250)",
            radius: [4, 4, 0, 0]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-5 w-5 text-secondary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-sm font-semibold text-foreground", children: t("payroll.avgSalaryTrend") || "Average Net Salary Trend" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: chartData, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CartesianGrid,
          {
            strokeDasharray: "3 3",
            stroke: "oklch(var(--border) / 0.4)",
            vertical: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          XAxis,
          {
            dataKey: "label",
            tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
            axisLine: false,
            tickLine: false
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          YAxis,
          {
            tickFormatter: fmtK,
            tick: { fontSize: 11, fill: "oklch(var(--muted-foreground))" },
            axisLine: false,
            tickLine: false,
            width: 60
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tooltip,
          {
            formatter: (value) => [fmtK(value), "Avg Net Salary"],
            contentStyle: {
              background: "oklch(var(--card))",
              border: "1px solid oklch(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
              color: "oklch(var(--foreground))"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Line,
          {
            type: "monotone",
            dataKey: "avgSalary",
            name: "Avg Net Salary",
            stroke: "oklch(0.65 0.16 180)",
            strokeWidth: 2.5,
            dot: { fill: "oklch(0.65 0.16 180)", r: 4 },
            activeDot: { r: 6 }
          }
        )
      ] }) })
    ] })
  ] });
}
function PayrollPage() {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-xl accent-payroll", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: t("payroll.title") || "Payroll Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("payroll.subtitle") || "Process salaries, manage structures & view payslip history" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "monthly", className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "glass-card border border-border/50 p-1 h-auto w-full sm:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "monthly",
            className: "gap-2 text-xs sm:text-sm",
            "data-ocid": "payroll.monthly_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-4 w-4" }),
              t("payroll.monthlyPayroll") || "Monthly Payroll"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "structures",
            className: "gap-2 text-xs sm:text-sm",
            "data-ocid": "payroll.structures_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "h-4 w-4" }),
              t("payroll.salaryStructures") || "Salary Structures"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "history",
            className: "gap-2 text-xs sm:text-sm",
            "data-ocid": "payroll.history_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }),
              t("payroll.payslipHistory") || "Payslip History"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "trends",
            className: "gap-2 text-xs sm:text-sm",
            "data-ocid": "payroll.trends_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }),
              t("payroll.salaryTrends") || "Salary Trends"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "monthly", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MonthlyPayrollTable, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "structures", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SalaryStructureForm, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "history", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PayslipHistory, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "trends", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SalaryTrendsChart, {}) })
    ] })
  ] });
}
export {
  PayrollPage
};
