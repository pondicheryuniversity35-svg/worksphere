import { c as createLucideIcon, z as useIsAdmin, j as jsxRuntimeExports, r as reactExports, G as Badge, H as Building2, B as Button, ag as AnimatePresence, m as motion, y as useCurrentUser, C as Clock, U as Users, b as cn, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, a5 as Input, O as DialogFooter, Q as ue } from "./index-BClJqh9G.js";
import { u as useListDepartments, b as useCreateDepartment } from "./department-api-DC7vSDUC.js";
import { u as useEmployees, d as useBenchedEmployees, b as useUpdateEmployee } from "./employee-api-CixhsZeK.js";
import { f as useListViewerAccounts, C as Card, a as CardHeader, d as CardContent, b as CardTitle, e as useAssignViewerDepartment } from "./viewer-department-api-DDMQeBi0.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CM-6Zl2I.js";
import { S as Skeleton } from "./index-CQct6_0e.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { u as useForm } from "./index.esm-B0PbRM5c.js";
import { B as Briefcase, M as Mail } from "./mail-D5Yl-z6c.js";
import { P as Plus } from "./plus-N-8mnTv9.js";
import { C as CircleAlert } from "./circle-alert-baOm4jbc.js";
import { S as Shield } from "./crypto-D89GZ4SA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 20a6 6 0 0 0-12 0", key: "1qehca" }],
  ["circle", { cx: "12", cy: "10", r: "4", key: "1h16sb" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const CircleUserRound = createLucideIcon("circle-user-round", __iconNode);
function ViewerProfileCard() {
  var _a;
  const currentUser = useCurrentUser();
  const { data: departments = [] } = useListDepartments();
  const { data: employeesPage } = useEmployees();
  const { data: benchedList = [] } = useBenchedEmployees();
  const employees = (employeesPage == null ? void 0 : employeesPage.data) ?? [];
  const dept = (currentUser == null ? void 0 : currentUser.department) ? departments.find((d) => String(d.id) === currentUser.department) : null;
  const myEmployee = employees.find(
    (e) => {
      var _a2, _b;
      return ((_a2 = e.email) == null ? void 0 : _a2.toLowerCase()) === ((_b = currentUser == null ? void 0 : currentUser.email) == null ? void 0 : _b.toLowerCase());
    }
  );
  const isBenched = myEmployee ? benchedList.some((b) => b.employee.id === myEmployee.id) : false;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center min-h-[60vh] px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "w-full max-w-sm",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            "data-ocid": "departments.viewer_profile_card",
            className: "glass-card border-border/60 overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "-mt-10 flex flex-col items-center gap-4 pb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border-4 border-card flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-bold text-primary", children: ((_a = currentUser == null ? void 0 : currentUser.name) == null ? void 0 : _a.charAt(0).toUpperCase()) ?? "?" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground", children: currentUser == null ? void 0 : currentUser.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: currentUser == null ? void 0 : currentUser.email })
                ] }),
                isBenched && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": "departments.viewer_benched_notice",
                    className: "w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold", children: "Your account is currently benched" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-75 mt-0.5", children: "Your records will be retained for 3 months. Contact your admin for details." })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full space-y-2.5 mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProfileRow,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
                      label: "Email",
                      value: (currentUser == null ? void 0 : currentUser.email) ?? "—"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProfileRow,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4" }),
                      label: "Department",
                      value: (dept == null ? void 0 : dept.name) ?? "Not assigned"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ProfileRow,
                    {
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
                      label: "Role",
                      value: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "text-xs capitalize border-secondary/30 bg-secondary/10 text-secondary",
                          children: (currentUser == null ? void 0 : currentUser.role) ?? "viewer"
                        }
                      )
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-4", children: "Contact your admin to update your information." })
      ]
    }
  ) });
}
function ProfileRow({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-muted-foreground shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-20 shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground min-w-0 truncate", children: value })
  ] });
}
function EmployeeRow({
  employee,
  departments,
  index
}) {
  const updateEmployee = useUpdateEmployee();
  const handleReassign = (deptName) => {
    updateEmployee.mutate(
      { id: employee.id, data: { department: deptName } },
      {
        onSuccess: () => ue.success(
          `${employee.firstName} ${employee.lastName} moved to ${deptName || "Unassigned"}`
        ),
        onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to update")
      }
    );
  };
  const statusColors = {
    active: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    inactive: "text-muted-foreground bg-muted/30 border-border/40",
    on_leave: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    terminated: "text-destructive bg-destructive/10 border-destructive/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `departments.employee_row.${index}`,
      className: "flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/40 bg-muted/10 hover:bg-muted/20 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs font-semibold", children: employee.firstName.charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium truncate", children: [
              employee.firstName,
              " ",
              employee.lastName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: employee.designation || "—" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn(
                "text-xs capitalize hidden sm:flex",
                statusColors[employee.status] ?? statusColors.inactive
              ),
              children: employee.status.replace("_", " ")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: employee.department,
              onValueChange: handleReassign,
              disabled: updateEmployee.isPending,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    "data-ocid": `departments.reassign_emp_select.${index}`,
                    className: "h-7 text-xs w-36 bg-muted/30",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Move to dept…" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "glass-card border-border/60", children: departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d.name, children: d.name }, String(d.id))) })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function DeptMemberRow({
  viewer,
  departments,
  index
}) {
  var _a;
  const assign = useAssignViewerDepartment();
  const currentDeptName = viewer.department ? ((_a = departments.find((d) => String(d.id) === viewer.department)) == null ? void 0 : _a.name) ?? viewer.department : "None";
  const handleAssign = (deptId) => {
    const dept = departments.find((d) => String(d.id) === deptId);
    assign.mutate(
      { viewerId: viewer.id, department: deptId || null },
      {
        onSuccess: () => ue.success(`${viewer.name} assigned to ${(dept == null ? void 0 : dept.name) ?? deptId}`),
        onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to assign")
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `departments.member_row.${index}`,
      className: "flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/40 bg-muted/20 hover:bg-muted/30 transition-smooth",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-secondary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary text-xs font-semibold", children: viewer.name.charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: viewer.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: viewer.email })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:block", children: currentDeptName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: viewer.department ?? "", onValueChange: handleAssign, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                "data-ocid": `departments.assign_dept_select.${index}`,
                className: "h-7 text-xs w-36 bg-muted/30",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Assign dept…" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "glass-card border-border/60", children: departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(d.id), children: d.name }, String(d.id))) })
          ] })
        ] })
      ]
    }
  );
}
function DepartmentCard({
  dept,
  viewers,
  employees,
  allDepts,
  index
}) {
  const deptViewers = viewers.filter((v) => v.department === String(dept.id));
  const deptEmployees = employees.filter(
    (e) => {
      var _a;
      return ((_a = e.department) == null ? void 0 : _a.trim().toLowerCase()) === dept.name.trim().toLowerCase();
    }
  );
  const totalCount = deptEmployees.length + deptViewers.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: index * 0.06 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          "data-ocid": `departments.dept_card.${index + 1}`,
          className: "glass-card border-border/60 hover:border-primary/30 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold font-display truncate", children: dept.name }),
                  dept.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: dept.description })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "shrink-0 text-xs border-primary/20 bg-primary/5 text-primary gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
                    totalCount
                  ]
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-3.5 h-3.5 text-primary/70" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: [
                    "Employees (",
                    deptEmployees.length,
                    ")"
                  ] })
                ] }),
                deptEmployees.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": `departments.dept_no_employees.${index + 1}`,
                    className: "text-xs text-muted-foreground py-2 text-center bg-muted/10 rounded-lg border border-dashed border-border/40",
                    children: "No employees in this department"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: deptEmployees.map((emp, ei) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmployeeRow,
                  {
                    employee: emp,
                    departments: allDepts,
                    index: ei + 1
                  },
                  emp.id
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUserRound, { className: "w-3.5 h-3.5 text-secondary/70" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: [
                    "Team Members (",
                    deptViewers.length,
                    ")"
                  ] })
                ] }),
                deptViewers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": `departments.dept_empty.${index + 1}`,
                    className: "text-xs text-muted-foreground py-2 text-center bg-muted/10 rounded-lg border border-dashed border-border/40",
                    children: "No viewers assigned yet"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: deptViewers.map((v, vi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DeptMemberRow,
                  {
                    viewer: v,
                    departments: allDepts,
                    index: vi + 1
                  },
                  v.id
                )) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function NewDeptForm({
  open,
  onClose
}) {
  const create = useCreateDepartment();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: { name: "", description: "" }
  });
  function onSubmit(data) {
    const input = {
      name: data.name.trim(),
      description: data.description.trim() || void 0
    };
    create.mutate(input, {
      onSuccess: () => {
        ue.success("Department created");
        reset();
        onClose();
      },
      onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to create")
    });
  }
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
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        DialogContent,
        {
          className: "max-w-md",
          "data-ocid": "departments.new_dept_dialog",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "New Department" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4 py-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "new-dept-name", children: "Department Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "new-dept-name",
                    ...register("name", { required: "Name is required" }),
                    placeholder: "e.g. Engineering",
                    className: cn(errors.name && "border-destructive"),
                    "data-ocid": "departments.new_dept.name_input"
                  }
                ),
                errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "departments.new_dept.name_field_error",
                    children: errors.name.message
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "new-dept-desc", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "new-dept-desc",
                    ...register("description"),
                    placeholder: "Optional — briefly describe this department",
                    rows: 3,
                    className: "resize-none",
                    "data-ocid": "departments.new_dept.description_textarea"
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
                    "data-ocid": "departments.new_dept.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: create.isPending,
                    "data-ocid": "departments.new_dept.submit_button",
                    children: create.isPending ? "Creating…" : "Create Department"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function AdminDepartmentsView() {
  const { data: departments = [], isLoading: deptsLoading } = useListDepartments();
  const { data: viewers = [], isLoading: viewersLoading } = useListViewerAccounts();
  const { data: employeesPage, isLoading: empLoading } = useEmployees();
  const employees = (employeesPage == null ? void 0 : employeesPage.data) ?? [];
  const [newDeptOpen, setNewDeptOpen] = reactExports.useState(false);
  const isLoading = deptsLoading || viewersLoading || empLoading;
  const deptNames = new Set(departments.map((d) => d.name));
  const unassignedEmployees = employees.filter(
    (e) => !e.department || !deptNames.has(e.department)
  );
  const unassignedViewers = viewers.filter((v) => !v.department);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-semibold text-2xl text-foreground", children: "Departments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Organise employees and team members across departments." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "border-border/50 gap-1.5 text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-3.5 h-3.5" }),
              departments.length,
              " dept",
              departments.length !== 1 ? "s" : ""
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "border-border/50 gap-1.5 text-sm font-medium",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-3.5 h-3.5" }),
              employees.length,
              " emp",
              employees.length !== 1 ? "s" : ""
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "gap-1.5 glow-primary",
            onClick: () => setNewDeptOpen(true),
            "data-ocid": "departments.new_dept_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "New Department"
            ]
          }
        )
      ] })
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "departments.loading_state",
        className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3",
        children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "glass-card border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
          ] })
        ] }, n))
      }
    ),
    !isLoading && departments.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        "data-ocid": "departments.empty_state",
        className: "glass-card border-border/60",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center py-16 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-8 h-8 text-muted-foreground opacity-50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No departments yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Create your first department to organise your workforce." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 mt-1",
              onClick: () => setNewDeptOpen(true),
              "data-ocid": "departments.empty_new_dept_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Create First Department"
              ]
            }
          )
        ] })
      }
    ),
    !isLoading && departments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 xl:grid-cols-2", children: departments.map((dept, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      DepartmentCard,
      {
        dept,
        viewers,
        employees,
        allDepts: departments,
        index: i
      },
      String(dept.id)
    )) }) }),
    !isLoading && unassignedEmployees.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            "data-ocid": "departments.unassigned_employees_section",
            className: "glass-card border-amber-500/25",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-amber-400" }),
                "Unassigned Employees (",
                unassignedEmployees.length,
                ")"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "These employees are not assigned to any department. Use the dropdown on each row to assign them." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-1.5 sm:grid-cols-2", children: unassignedEmployees.map((emp, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmployeeRow,
                  {
                    employee: emp,
                    departments,
                    index: 200 + i + 1
                  },
                  emp.id
                )) })
              ] })
            ]
          }
        )
      }
    ),
    !isLoading && unassignedViewers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: 0.05 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            "data-ocid": "departments.unassigned_section",
            className: "glass-card border-border/60 border-violet-500/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold font-display flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUserRound, { className: "w-4 h-4 text-violet-400" }),
                "Unassigned Viewers (",
                unassignedViewers.length,
                ")"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "These viewers are not assigned to any department yet." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-1.5 sm:grid-cols-2", children: unassignedViewers.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DeptMemberRow,
                  {
                    viewer: v,
                    departments,
                    index: 100 + i + 1
                  },
                  v.id
                )) })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewDeptForm, { open: newDeptOpen, onClose: () => setNewDeptOpen(false) })
  ] });
}
function DepartmentsPage() {
  const isAdmin = useIsAdmin();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "main",
    {
      "data-ocid": "departments.page",
      className: "flex-1 overflow-y-auto p-6 bg-background",
      children: isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDepartmentsView, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(ViewerProfileCard, {})
    }
  );
}
export {
  DepartmentsPage
};
