import { c as createLucideIcon, a9 as useQuery, aa as useActor, I as useQueryClient, ab as createActor, j as jsxRuntimeExports, b as cn, r as reactExports, B as Button, ac as ChevronLeft, ad as ChevronRight, u as useTranslation, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, a5 as Input, Q as ue, z as useIsAdmin, C as Clock, N as Download, T as TrendingUp, a7 as ChevronDown } from "./index-BClJqh9G.js";
import { u as useMutation } from "./index-CQct6_0e.js";
import { u as useEmployees } from "./employee-api-CixhsZeK.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp } from "./select-CM-6Zl2I.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-C1_NNYt6.js";
import { P as Plus } from "./plus-N-8mnTv9.js";
import { P as Pen } from "./pen-DGXB0Phu.js";
import { T as TrendingDown } from "./trending-down-EntFJ02M.js";
import { A as ArrowUpDown } from "./arrow-up-down-C01Lo4Ht.js";
import { C as CalendarDays } from "./calendar-days-DoqB4r0l.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
const STUB_ATTENDANCE = [];
function useAttendanceRecords(filters) {
  useActor(createActor);
  return useQuery({
    queryKey: ["attendance", filters],
    queryFn: async () => {
      let data = [...STUB_ATTENDANCE];
      if (filters == null ? void 0 : filters.employeeId)
        data = data.filter((r) => r.employeeId === filters.employeeId);
      if (filters == null ? void 0 : filters.status)
        data = data.filter((r) => r.status === filters.status);
      if (filters == null ? void 0 : filters.startDate)
        data = data.filter((r) => r.date >= filters.startDate);
      if (filters == null ? void 0 : filters.endDate)
        data = data.filter((r) => r.date <= filters.endDate);
      return data;
    },
    enabled: true
  });
}
function useMarkAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (record) => record,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["attendance"] })
  });
}
function useTodayAttendanceStats() {
  return useQuery({
    queryKey: ["attendance-today-stats"],
    queryFn: async () => ({
      present: 0,
      absent: 0,
      late: 0,
      onLeave: 0,
      total: 0
    })
  });
}
const STATUS_CONFIG = {
  present: {
    label: "Present",
    classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
    dot: "bg-emerald-400"
  },
  absent: {
    label: "Absent",
    classes: "bg-red-500/15 text-red-400 border border-red-500/25",
    dot: "bg-red-400"
  },
  late: {
    label: "Late",
    classes: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
    dot: "bg-amber-400"
  },
  half_day: {
    label: "Half Day",
    classes: "bg-sky-500/15 text-sky-400 border border-sky-500/25",
    dot: "bg-sky-400"
  },
  holiday: {
    label: "Holiday",
    classes: "bg-purple-500/15 text-purple-400 border border-purple-500/25",
    dot: "bg-purple-400"
  },
  weekend: {
    label: "Weekend",
    classes: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground"
  }
};
function AttendanceStatusBadge({
  status,
  size = "md",
  className
}) {
  const config = STATUS_CONFIG[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs",
        config.classes,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "rounded-full shrink-0",
              config.dot,
              size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2"
            )
          }
        ),
        config.label
      ]
    }
  );
}
function StatusDot({ status }) {
  const config = STATUS_CONFIG[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-block rounded-full h-2.5 w-2.5 shrink-0",
        config.dot
      ),
      title: config.label
    }
  );
}
function getDaysInMonth$1(month, year) {
  return new Date(year, month, 0).getDate();
}
function getFirstDayOfWeek(month, year) {
  return new Date(year, month - 1, 1).getDay();
}
function buildCalendarGrid(month, year) {
  const days = getDaysInMonth$1(month, year);
  const firstDay = getFirstDayOfWeek(month, year);
  const grid = Array(firstDay).fill(null);
  for (let d = 1; d <= days; d++) grid.push(d);
  while (grid.length % 7 !== 0) grid.push(null);
  return grid;
}
const MONTH_NAMES$1 = [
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
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function AttendanceCalendar({
  month,
  year,
  onMonthChange,
  onDaySelect
}) {
  const [selectedDay, setSelectedDay] = reactExports.useState(null);
  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-${String(getDaysInMonth$1(month, year)).padStart(2, "0")}`;
  const { data: records = [] } = useAttendanceRecords({ startDate, endDate });
  const { data: employeesData } = useEmployees();
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  const statsMap = reactExports.useMemo(() => {
    const map = {};
    for (const r of records) {
      if (!map[r.date])
        map[r.date] = { present: [], absent: [], late: [], half_day: [] };
      if (r.status === "present") map[r.date].present.push(r.employeeId);
      else if (r.status === "absent") map[r.date].absent.push(r.employeeId);
      else if (r.status === "late") map[r.date].late.push(r.employeeId);
      else if (r.status === "half_day") map[r.date].half_day.push(r.employeeId);
    }
    return map;
  }, [records]);
  const employeeMap = reactExports.useMemo(() => {
    const m = {};
    for (const e of employees) {
      m[e.id] = e;
    }
    return m;
  }, [employees]);
  const grid = buildCalendarGrid(month, year);
  const today = /* @__PURE__ */ new Date();
  const isCurrentMonth = today.getMonth() + 1 === month && today.getFullYear() === year;
  function navigate(dir) {
    let m = month + dir;
    let y = year;
    if (m < 1) {
      m = 12;
      y--;
    }
    if (m > 12) {
      m = 1;
      y++;
    }
    onMonthChange(m, y);
    setSelectedDay(null);
  }
  function handleDayClick(day) {
    setSelectedDay(day);
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    onDaySelect(dateStr);
  }
  const selectedDate = selectedDay ? `${year}-${String(month).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}` : null;
  const selectedStats = selectedDate ? statsMap[selectedDate] : null;
  const allEmpIds = selectedStats ? [
    .../* @__PURE__ */ new Set([
      ...selectedStats.present,
      ...selectedStats.absent,
      ...selectedStats.late,
      ...selectedStats.half_day
    ])
  ] : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "attendance_calendar.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-semibold text-foreground", children: [
        MONTH_NAMES$1[month - 1],
        " ",
        year
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => navigate(-1),
            "data-ocid": "attendance_calendar.pagination_prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "text-xs px-2",
            onClick: () => {
              onMonthChange(today.getMonth() + 1, today.getFullYear());
              setSelectedDay(null);
            },
            "data-ocid": "attendance_calendar.today_button",
            children: "Today"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => navigate(1),
            "data-ocid": "attendance_calendar.pagination_next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 border-b border-border/50", children: DAY_NAMES.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-2 text-center text-xs font-medium text-muted-foreground",
          children: d
        },
        d
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7", children: grid.map((day, idx) => {
        const cellKey = day != null ? `day-${day}` : `empty-col${idx % 7}-row${Math.floor(idx / 7)}`;
        if (!day)
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "min-h-[80px] border-b border-r border-border/20 bg-muted/10"
            },
            cellKey
          );
        const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const stats = statsMap[dateStr];
        const isToday = isCurrentMonth && day === today.getDate();
        const isSelected = selectedDay === day;
        const isWeekend = new Date(year, month - 1, day).getDay() % 6 === 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleDayClick(day),
            "data-ocid": `attendance_calendar.day.${day}`,
            className: cn(
              "min-h-[80px] p-1.5 text-left border-b border-r border-border/20 transition-smooth",
              "hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              isSelected && "bg-primary/10 ring-1 ring-inset ring-primary/30",
              isWeekend && !isSelected && "bg-muted/20"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full",
                    isToday ? "bg-primary text-primary-foreground" : "text-foreground",
                    isWeekend && !isToday && "text-muted-foreground"
                  ),
                  children: day
                }
              ),
              stats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-0.5 mt-0.5", children: [
                stats.present.slice(0, 3).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: "present" }, `p-${id}`)),
                stats.late.slice(0, 2).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: "late" }, `l-${id}`)),
                stats.absent.slice(0, 2).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: "absent" }, `a-${id}`)),
                stats.half_day.slice(0, 1).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: "half_day" }, `h-${id}`))
              ] }),
              stats && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto text-[10px] text-muted-foreground leading-none", children: `${stats.present.length + stats.late.length}/${stats.present.length + stats.late.length + stats.absent.length + stats.half_day.length}` })
            ] })
          },
          cellKey
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 px-1 text-xs text-muted-foreground", children: [
      { status: "present", label: "Present" },
      { status: "late", label: "Late" },
      { status: "absent", label: "Absent" },
      { status: "half_day", label: "Half Day" }
    ].map(({ status, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status }),
      label
    ] }, status)) }),
    selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-4 space-y-3 border-border/50",
        "data-ocid": "attendance_calendar.day_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: (/* @__PURE__ */ new Date(`${selectedDate}T00:00:00`)).toLocaleDateString(
              "en-IN",
              { weekday: "long", day: "numeric", month: "long" }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-emerald-400", children: [
                ((selectedStats == null ? void 0 : selectedStats.present.length) ?? 0) + ((selectedStats == null ? void 0 : selectedStats.late.length) ?? 0),
                " ",
                "present"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-red-400", children: [
                (selectedStats == null ? void 0 : selectedStats.absent.length) ?? 0,
                " absent"
              ] })
            ] })
          ] }),
          allEmpIds.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground py-2", children: "No records for this day." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 max-h-48 overflow-y-auto scrollbar-thin", children: allEmpIds.map((empId) => {
            const emp = employeeMap[empId];
            const rec = records.find(
              (r) => r.employeeId === empId && r.date === selectedDate
            );
            if (!rec) return null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-muted/30 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: rec.status }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground min-w-0 truncate", children: emp ? `${emp.firstName} ${emp.lastName}` : empId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto shrink-0", children: emp == null ? void 0 : emp.department }),
                  rec.checkIn && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
                    rec.checkIn,
                    rec.checkIn > "09:00" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400 ml-1", children: "⏰" })
                  ] })
                ]
              },
              empId
            );
          }) })
        ]
      }
    )
  ] });
}
const STATUSES = [
  { value: "present", label: "Present" },
  { value: "absent", label: "Absent" },
  { value: "late", label: "Late" },
  { value: "half_day", label: "Half Day" },
  { value: "holiday", label: "Holiday" }
];
function MarkAttendanceModal({
  open,
  onClose,
  prefillDate,
  prefillEmployeeId,
  existing
}) {
  const { t } = useTranslation();
  const { data: employeesData } = useEmployees();
  const markMutation = useMarkAttendance();
  const [employeeId, setEmployeeId] = reactExports.useState(prefillEmployeeId ?? "");
  const [date, setDate] = reactExports.useState(
    prefillDate ?? (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const [status, setStatus] = reactExports.useState("present");
  const [checkIn, setCheckIn] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (existing) {
      setEmployeeId(existing.employeeId);
      setDate(existing.date);
      setStatus(existing.status);
      setCheckIn(existing.checkIn ?? "");
      setNotes(existing.notes ?? "");
    } else {
      setEmployeeId(prefillEmployeeId ?? "");
      setDate(prefillDate ?? (/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
      setStatus("present");
      setCheckIn("");
      setNotes("");
    }
  }, [existing, prefillDate, prefillEmployeeId]);
  const isLate = checkIn && checkIn > "09:00";
  async function handleSubmit(e) {
    e.preventDefault();
    if (!employeeId || !date || !status) return;
    await markMutation.mutateAsync({
      id: (existing == null ? void 0 : existing.id) ?? `att-${Date.now()}`,
      employeeId,
      date,
      status,
      checkIn: checkIn || void 0,
      notes: notes || void 0,
      workHours: 8,
      overtime: 0
    });
    ue.success(
      existing ? t("attendance.updated") || "Attendance updated" : t("attendance.marked") || "Attendance marked"
    );
    onClose();
  }
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-md glass-card border-border/50",
      "data-ocid": "mark_attendance.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: existing ? t("attendance.edit") || "Edit Attendance" : t("attendance.mark") || "Mark Attendance" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "att-employee", children: t("employee") || "Employee" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: employeeId,
                onValueChange: setEmployeeId,
                disabled: !!prefillEmployeeId && !existing,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "att-employee",
                      className: "bg-input/50",
                      "data-ocid": "mark_attendance.select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectValue,
                        {
                          placeholder: t("select_employee") || "Select employee"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: employees.map((emp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: emp.id, children: [
                    emp.firstName,
                    " ",
                    emp.lastName,
                    " — ",
                    emp.department
                  ] }, emp.id)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "att-date", children: t("date") || "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "att-date",
                  type: "date",
                  value: date,
                  onChange: (e) => setDate(e.target.value),
                  className: "bg-input/50",
                  "data-ocid": "mark_attendance.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "att-status", children: t("status") || "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: status,
                  onValueChange: (v) => setStatus(v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "att-status",
                        className: "bg-input/50",
                        "data-ocid": "mark_attendance.status_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s.value, children: s.label }, s.value)) })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "att-checkin", className: "flex items-center gap-2", children: [
              t("arrival_time") || "Arrival Time",
              isLate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-amber-400 font-normal flex items-center gap-1", children: [
                "⏰ ",
                t("late") || "Late arrival"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "att-checkin",
                type: "time",
                value: checkIn,
                onChange: (e) => setCheckIn(e.target.value),
                className: "bg-input/50",
                "data-ocid": "mark_attendance.checkin_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "att-notes", children: [
              t("notes") || "Notes",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: t("optional") || "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "att-notes",
                value: notes,
                onChange: (e) => setNotes(e.target.value),
                className: "bg-input/50 resize-none",
                rows: 2,
                placeholder: t("attendance.notes_placeholder") || "Any remarks...",
                "data-ocid": "mark_attendance.notes_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: !employeeId || !date || markMutation.isPending,
                className: "flex-1",
                "data-ocid": "mark_attendance.submit_button",
                children: markMutation.isPending ? t("saving") || "Saving…" : t("save") || "Save"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                "data-ocid": "mark_attendance.cancel_button",
                children: t("cancel") || "Cancel"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function DailyAttendanceView({ initialDate }) {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [date, setDate] = reactExports.useState(
    initialDate ?? (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editRecord, setEditRecord] = reactExports.useState();
  const [prefillEmpId, setPrefillEmpId] = reactExports.useState();
  const { data: records = [], isLoading: recLoading } = useAttendanceRecords({
    startDate: date,
    endDate: date
  });
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const markMutation = useMarkAttendance();
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  const recordMap = reactExports.useMemo(() => {
    const m = {};
    for (const r of records) {
      m[r.employeeId] = r;
    }
    return m;
  }, [records]);
  const stats = reactExports.useMemo(() => {
    const present = records.filter(
      (r) => r.status === "present" || r.status === "late"
    ).length;
    const absent = records.filter(
      (r) => r.status === "absent"
    ).length;
    const late = records.filter(
      (r) => r.status === "late"
    ).length;
    const halfDay = records.filter(
      (r) => r.status === "half_day"
    ).length;
    return { present, absent, late, halfDay, total: employees.length };
  }, [records, employees]);
  function openMarkModal(emp) {
    setEditRecord(void 0);
    setPrefillEmpId(emp == null ? void 0 : emp.id);
    setModalOpen(true);
  }
  function openEditModal(rec) {
    setEditRecord(rec);
    setPrefillEmpId(void 0);
    setModalOpen(true);
  }
  async function handleBulkMark(status) {
    const unmarkedIds = employees.filter((e) => !recordMap[e.id]).map((e) => e.id);
    if (unmarkedIds.length === 0) {
      ue.info("All employees already marked");
      return;
    }
    await Promise.all(
      unmarkedIds.map(
        (id) => markMutation.mutateAsync({
          id: `att-${id}-${date}`,
          employeeId: id,
          date,
          status,
          workHours: status === "present" ? 8 : 0,
          overtime: 0
        })
      )
    );
    ue.success(`Marked ${unmarkedIds.length} employees as ${status}`);
  }
  const isLoading = recLoading || empLoading;
  const displayDate = (/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "daily_attendance.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          type: "date",
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-auto bg-input/50",
          "data-ocid": "daily_attendance.date_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground hidden sm:block", children: displayDate }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-auto flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10",
            onClick: () => handleBulkMark("present"),
            disabled: markMutation.isPending,
            "data-ocid": "daily_attendance.bulk_present_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "h-3.5 w-3.5" }),
              t("bulk_present") || "All Present"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "gap-1.5 text-red-400 border-red-500/30 hover:bg-red-500/10",
            onClick: () => handleBulkMark("absent"),
            disabled: markMutation.isPending,
            "data-ocid": "daily_attendance.bulk_absent_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "h-3.5 w-3.5" }),
              t("bulk_absent") || "All Absent"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "gap-1.5",
            onClick: () => openMarkModal(),
            "data-ocid": "daily_attendance.open_modal_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
              t("attendance.mark") || "Mark Attendance"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
      {
        label: t("present") || "Present",
        value: stats.present,
        color: "text-emerald-400"
      },
      {
        label: t("absent") || "Absent",
        value: stats.absent,
        color: "text-red-400"
      },
      {
        label: t("late") || "Late",
        value: stats.late,
        color: "text-amber-400"
      },
      {
        label: t("half_day") || "Half Day",
        value: stats.halfDay,
        color: "text-sky-400"
      }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl px-4 py-3 flex items-center justify-between",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xl font-display font-bold ${color}`, children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "glass-card rounded-xl overflow-hidden",
        "data-ocid": "daily_attendance.table",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border/50 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("employee") || "Employee" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("department") || "Dept" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("status") || "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("arrival_time") || "Arrival" }),
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("actions") || "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: employees.map((emp, idx) => {
            const rec = recordMap[emp.id];
            const isLate = (rec == null ? void 0 : rec.checkIn) && rec.checkIn > "09:00";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/30 hover:bg-muted/20 transition-smooth",
                "data-ocid": `daily_attendance.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0", children: [
                      emp.firstName[0],
                      emp.lastName[0]
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground truncate", children: [
                        emp.firstName,
                        " ",
                        emp.lastName
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: emp.employeeId })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: emp.department }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: rec ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AttendanceStatusBadge,
                    {
                      status: rec.status,
                      size: "sm"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: t("not_marked") || "Not marked" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: (rec == null ? void 0 : rec.checkIn) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs", children: [
                    rec.checkIn,
                    isLate && /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3 text-amber-400" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) }),
                  isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: rec ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      onClick: () => openEditModal(rec),
                      "data-ocid": `daily_attendance.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" })
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 text-xs gap-1 text-primary",
                      onClick: () => openMarkModal(emp),
                      "data-ocid": `daily_attendance.mark_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
                        t("mark") || "Mark"
                      ]
                    }
                  ) })
                ]
              },
              emp.id
            );
          }) })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MarkAttendanceModal,
      {
        open: modalOpen,
        onClose: () => {
          setModalOpen(false);
          setEditRecord(void 0);
          setPrefillEmpId(void 0);
        },
        prefillDate: date,
        prefillEmployeeId: prefillEmpId,
        existing: editRecord
      }
    )
  ] });
}
const MONTH_NAMES = [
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
function getDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}
function computeSummary(employeeId, month, year, records) {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  const empRecs = records.filter(
    (r) => r.employeeId === employeeId && r.date.startsWith(prefix)
  );
  const presentDays = empRecs.filter((r) => r.status === "present").length;
  const lateDays = empRecs.filter((r) => r.status === "late").length;
  const absentDays = empRecs.filter((r) => r.status === "absent").length;
  const halfDays = empRecs.filter((r) => r.status === "half_day").length;
  const totalDays = getDaysInMonth(month, year);
  const workDays = totalDays - Math.floor(totalDays / 7) * 2;
  const totalWorkHours = empRecs.reduce((a, r) => a + r.workHours, 0);
  const overtimeHours = empRecs.reduce((a, r) => a + r.overtime, 0);
  return {
    employeeId,
    month,
    year,
    totalDays: workDays,
    presentDays: presentDays + lateDays,
    absentDays,
    lateDays,
    halfDays,
    holidays: 0,
    totalWorkHours,
    overtimeHours
  };
}
function EmployeeDrillDown({
  employee,
  month,
  year,
  records,
  open,
  onClose
}) {
  const { t } = useTranslation();
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  const empRecs = records.filter(
    (r) => r.employeeId === employee.id && r.date.startsWith(prefix)
  );
  const days = getDaysInMonth(month, year);
  const allDays = Array.from({ length: days }, (_, i) => {
    const d = String(i + 1).padStart(2, "0");
    const date = `${prefix}-${d}`;
    const rec = empRecs.find((r) => r.date === date);
    const dow = (/* @__PURE__ */ new Date(`${date}T00:00:00`)).getDay();
    return { day: i + 1, date, rec, isWeekend: dow === 0 || dow === 6 };
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-lg glass-card border-border/50 max-h-[80vh] overflow-y-auto scrollbar-thin",
      "data-ocid": "employee_drill.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
          employee.firstName,
          " ",
          employee.lastName,
          " — ",
          MONTH_NAMES[month - 1],
          " ",
          year
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 mt-2", children: allDays.map(({ day, date, rec, isWeekend }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-muted/20 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-8 shrink-0", children: [
                (/* @__PURE__ */ new Date(`${date}T00:00:00`)).toLocaleDateString("en-IN", {
                  weekday: "short"
                }),
                " ",
                day
              ] }),
              rec ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceStatusBadge, { status: rec.status, size: "sm" }),
                rec.checkIn && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
                  "In: ",
                  rec.checkIn,
                  rec.checkIn > "09:00" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-400 ml-1", children: "⏰" })
                ] })
              ] }) : isWeekend ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("weekend") || "Weekend" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: t("not_marked") || "Not marked" })
            ]
          },
          day
        )) })
      ]
    }
  ) });
}
function MonthlySummaryTable({
  month,
  year,
  onMonthChange
}) {
  const { t } = useTranslation();
  const [drillEmployee, setDrillEmployee] = reactExports.useState(null);
  const [sortKey, setSortKey] = reactExports.useState("name");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = `${year}-${String(month).padStart(2, "0")}-${String(getDaysInMonth(month, year)).padStart(2, "0")}`;
  const { data: records = [], isLoading: recLoading } = useAttendanceRecords({
    startDate,
    endDate
  });
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const employees = (employeesData == null ? void 0 : employeesData.data) ?? [];
  const summaries = reactExports.useMemo(
    () => employees.map((emp) => computeSummary(emp.id, month, year, records)),
    [employees, month, year, records]
  );
  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }
  const sortedEmployees = reactExports.useMemo(() => {
    return [...employees].sort((a, b) => {
      const sa = summaries.find((s) => s.employeeId === a.id);
      const sb = summaries.find((s) => s.employeeId === b.id);
      if (!sa || !sb) return 0;
      const pctA = sa.totalDays > 0 ? sa.presentDays / sa.totalDays : 0;
      const pctB = sb.totalDays > 0 ? sb.presentDays / sb.totalDays : 0;
      let cmp = 0;
      if (sortKey === "name")
        cmp = `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`
        );
      else if (sortKey === "presentDays") cmp = sa.presentDays - sb.presentDays;
      else if (sortKey === "absentDays") cmp = sa.absentDays - sb.absentDays;
      else if (sortKey === "lateDays") cmp = sa.lateDays - sb.lateDays;
      else if (sortKey === "pct") cmp = pctA - pctB;
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [employees, summaries, sortKey, sortDir]);
  function SortIcon({ col }) {
    if (sortKey !== col)
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-3 w-3 ml-1 opacity-40" });
    return sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3 w-3 ml-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3 ml-1" });
  }
  function navigate(dir) {
    let m = month + dir;
    let y = year;
    if (m < 1) {
      m = 12;
      y--;
    }
    if (m > 12) {
      m = 1;
      y++;
    }
    onMonthChange(m, y);
  }
  function exportCSV() {
    const headers = [
      "Employee",
      "ID",
      "Department",
      "Present",
      "Absent",
      "Late",
      "Half Day",
      "Attendance %",
      "Late Arrivals"
    ];
    const rows = employees.map((emp) => {
      const s = summaries.find((s2) => s2.employeeId === emp.id);
      const pct = s.totalDays > 0 ? Math.round(s.presentDays / s.totalDays * 100) : 0;
      return [
        `${emp.firstName} ${emp.lastName}`,
        emp.employeeId,
        emp.department,
        s.presentDays,
        s.absentDays,
        s.lateDays,
        s.halfDays,
        `${pct}%`,
        s.lateDays
      ];
    });
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${year}-${String(month).padStart(2, "0")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  const isLoading = recLoading || empLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "monthly_summary.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => navigate(-1),
            "data-ocid": "monthly_summary.pagination_prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-base font-display font-semibold text-foreground min-w-[140px] text-center", children: [
          MONTH_NAMES[month - 1],
          " ",
          year
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => navigate(1),
            "data-ocid": "monthly_summary.pagination_next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "gap-1.5",
          onClick: exportCSV,
          "data-ocid": "monthly_summary.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
            t("export_csv") || "Export CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "glass-card rounded-xl overflow-hidden",
        "data-ocid": "monthly_summary.table",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border/50 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleSort("name"),
                className: "flex items-center hover:text-foreground transition-colors",
                children: [
                  t("employee") || "Employee",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "name" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-emerald-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleSort("presentDays"),
                className: "flex items-center justify-center w-full hover:text-emerald-300 transition-colors",
                children: [
                  t("present") || "Present",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "presentDays" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-red-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleSort("absentDays"),
                className: "flex items-center justify-center w-full hover:text-red-300 transition-colors",
                children: [
                  t("absent") || "Absent",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "absentDays" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-sky-400", children: t("half_day") || "Half Day" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleSort("pct"),
                className: "flex items-center justify-center w-full hover:text-foreground transition-colors",
                children: [
                  t("attendance_pct") || "Attendance %",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "pct" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide text-amber-400", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => toggleSort("lateDays"),
                className: "flex items-center justify-center w-full hover:text-amber-300 transition-colors",
                children: [
                  t("late_arrivals") || "Late",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "lateDays" })
                ]
              }
            ) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedEmployees.map((emp, idx) => {
            const s = summaries.find((s2) => s2.employeeId === emp.id) ?? {
              presentDays: 0,
              absentDays: 0,
              lateDays: 0,
              halfDays: 0,
              totalDays: 22
            };
            const pct = s.totalDays > 0 ? Math.round(s.presentDays / s.totalDays * 100) : 0;
            const isGood = pct >= 90;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/30 hover:bg-muted/20 transition-smooth cursor-pointer",
                onClick: () => setDrillEmployee(emp),
                onKeyUp: (e) => {
                  if (e.key === "Enter" || e.key === " ")
                    setDrillEmployee(emp);
                },
                "data-ocid": `monthly_summary.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0", children: [
                      emp.firstName[0],
                      emp.lastName[0]
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground truncate", children: [
                        emp.firstName,
                        " ",
                        emp.lastName
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: emp.department })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center text-emerald-400 font-semibold", children: s.presentDays }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center text-red-400 font-semibold", children: s.absentDays }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center text-sky-400 font-semibold", children: s.halfDays }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `flex items-center justify-center gap-1 text-sm font-bold ${pct >= 90 ? "text-emerald-400" : pct >= 75 ? "text-amber-400" : "text-red-400"}`,
                      children: [
                        isGood ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-3.5 w-3.5" }),
                        pct,
                        "%"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: s.lateDays > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-400 font-semibold flex items-center justify-center gap-1", children: [
                    "⏰ ",
                    s.lateDays
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" }) })
                ]
              },
              emp.id
            );
          }) })
        ] }) })
      }
    ),
    drillEmployee && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeDrillDown,
      {
        employee: drillEmployee,
        month,
        year,
        records,
        open: !!drillEmployee,
        onClose: () => setDrillEmployee(null)
      }
    )
  ] });
}
const TABS = [
  {
    id: "calendar",
    label: "Calendar View",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-4 w-4" })
  },
  {
    id: "daily",
    label: "Daily Attendance",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-4 w-4" })
  },
  {
    id: "summary",
    label: "Monthly Summary",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" })
  }
];
function AttendancePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const now = /* @__PURE__ */ new Date();
  const [activeTab, setActiveTab] = reactExports.useState("calendar");
  const [selectedDate, setSelectedDate] = reactExports.useState();
  const [calMonth, setCalMonth] = reactExports.useState(now.getMonth() + 1);
  const [calYear, setCalYear] = reactExports.useState(now.getFullYear());
  const [summaryMonth, setSummaryMonth] = reactExports.useState(now.getMonth() + 1);
  const [summaryYear, setSummaryYear] = reactExports.useState(now.getFullYear());
  const [markModalOpen, setMarkModalOpen] = reactExports.useState(false);
  const { data: todayStats } = useTodayAttendanceStats();
  function handleDaySelect(date) {
    setSelectedDate(date);
    setActiveTab("daily");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 p-6", "data-ocid": "attendance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: t("attendance.title") || "Attendance Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: t("attendance.subtitle") || "Track daily attendance, manage records, and view monthly summaries." })
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setMarkModalOpen(true),
          className: "gap-2",
          "data-ocid": "attendance.mark_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            t("attendance.mark") || "Mark Attendance"
          ]
        }
      )
    ] }),
    todayStats && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
        "data-ocid": "attendance.stats_section",
        children: [
          {
            label: t("present_today") || "Present Today",
            value: todayStats.present,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-4 w-4" }),
            color: "text-emerald-400",
            bg: "bg-emerald-500/10"
          },
          {
            label: t("absent_today") || "Absent Today",
            value: todayStats.absent,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "h-4 w-4" }),
            color: "text-red-400",
            bg: "bg-red-500/10"
          },
          {
            label: t("late_today") || "Late Arrivals",
            value: todayStats.late,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
            color: "text-amber-400",
            bg: "bg-amber-500/10"
          },
          {
            label: t("attendance_rate") || "Attendance Rate",
            value: `${Math.round(todayStats.present / (todayStats.total || 1) * 100)}%`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4" }),
            color: "text-primary",
            bg: "bg-primary/10"
          }
        ].map(({ label, value, icon, color, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-xl p-4 flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-10 w-10 rounded-lg ${bg} ${color} flex items-center justify-center shrink-0`,
                  children: icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xl font-display font-bold ${color}`, children: value })
              ] })
            ]
          },
          label
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center gap-1 glass-card rounded-xl p-1 w-fit",
        "data-ocid": "attendance.tab_nav",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `attendance.${tab.id}_tab`,
            className: [
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth",
              activeTab === tab.id ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            ].join(" "),
            children: [
              tab.icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block", children: t(`attendance.tab_${tab.id}`) || tab.label })
            ]
          },
          tab.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "attendance.tab_content", children: [
      activeTab === "calendar" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        AttendanceCalendar,
        {
          month: calMonth,
          year: calYear,
          onMonthChange: (m, y) => {
            setCalMonth(m);
            setCalYear(y);
          },
          onDaySelect: handleDaySelect
        }
      ),
      activeTab === "daily" && /* @__PURE__ */ jsxRuntimeExports.jsx(DailyAttendanceView, { initialDate: selectedDate }),
      activeTab === "summary" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        MonthlySummaryTable,
        {
          month: summaryMonth,
          year: summaryYear,
          onMonthChange: (m, y) => {
            setSummaryMonth(m);
            setSummaryYear(y);
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MarkAttendanceModal,
      {
        open: markModalOpen,
        onClose: () => setMarkModalOpen(false),
        prefillDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
      }
    )
  ] });
}
export {
  AttendancePage
};
