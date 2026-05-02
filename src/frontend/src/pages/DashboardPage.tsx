import { useDashboardStats } from "@/api/dashboard-api";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { DepartmentChart } from "@/components/dashboard/DepartmentChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { SalaryDistributionChart } from "@/components/dashboard/SalaryDistributionChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { WidgetSettings } from "@/components/dashboard/WidgetSettings";
import type { WidgetDefinition } from "@/components/dashboard/WidgetSettings";
import {
  loadWidgetSettings,
  saveWidgetSettings,
} from "@/components/dashboard/WidgetSettings";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart2,
  BookOpen,
  Building2,
  CalendarCheck,
  CheckSquare,
  Clock,
  FileWarning,
  Printer,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";

// ─── Widget Registry ──────────────────────────────────────────────────────────

const ALL_WIDGETS: WidgetDefinition[] = [
  { id: "total_employees", label: "Total Employees" },
  { id: "departments", label: "Departments" },
  { id: "attendance_today", label: "Attendance Today" },
  { id: "leaves_month", label: "Leaves This Month" },
  { id: "payroll_status", label: "Payroll Status", adminOnly: true },
  { id: "pending_tasks", label: "Pending Tasks" },
  { id: "expiring_docs", label: "Expiring Documents" },
  { id: "attendance_chart", label: "Attendance Trend Chart" },
  { id: "department_chart", label: "Department Distribution Chart" },
  { id: "salary_chart", label: "Salary Distribution Chart", adminOnly: true },
  { id: "recent_activity", label: "Recent Activity" },
];

const DEFAULT_ORDER = ALL_WIDGETS.map((w) => w.id);
const DEFAULT_VISIBLE: Record<string, boolean> = Object.fromEntries(
  ALL_WIDGETS.map((w) => [w.id, true]),
);

// ─── Drag helpers ─────────────────────────────────────────────────────────────

function reorder<T>(arr: T[], from: number, to: number): T[] {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

// ─── DashboardPage ────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { t } = useTranslation();
  const user = useCurrentUser();
  const isAdmin = useIsAdmin();
  const { data: stats, isLoading } = useDashboardStats();
  const navigate = useNavigate();

  // Initialise from localStorage if available (persists user preferences)
  const [widgetOrder, setWidgetOrder] = useState<string[]>(() => {
    const stored = loadWidgetSettings(DEFAULT_ORDER);
    return stored?.order ?? DEFAULT_ORDER;
  });
  const [widgetVisible, setWidgetVisible] = useState<Record<string, boolean>>(
    () => {
      const stored = loadWidgetSettings(DEFAULT_ORDER);
      return stored?.visible ?? DEFAULT_VISIBLE;
    },
  );

  const dragSource = useRef<number | null>(null);
  const dragTarget = useRef<number | null>(null);

  const statWidgetIds = [
    "total_employees",
    "departments",
    "attendance_today",
    "leaves_month",
    "payroll_status",
    "pending_tasks",
    "expiring_docs",
  ];

  const statWidgets = useMemo(
    () =>
      widgetOrder.filter(
        (id) =>
          statWidgetIds.includes(id) &&
          widgetVisible[id] !== false &&
          (ALL_WIDGETS.find((w) => w.id === id)?.adminOnly ? isAdmin : true),
      ),
    [widgetOrder, widgetVisible, isAdmin],
  );

  const chartWidgets = useMemo(
    () =>
      widgetOrder.filter(
        (id) =>
          ["attendance_chart", "department_chart", "salary_chart"].includes(
            id,
          ) &&
          widgetVisible[id] !== false &&
          (ALL_WIDGETS.find((w) => w.id === id)?.adminOnly ? isAdmin : true),
      ),
    [widgetOrder, widgetVisible, isAdmin],
  );

  const handleToggleWidget = useCallback(
    (id: string) => {
      setWidgetVisible((prev) => {
        const next = { ...prev, [id]: !(prev[id] !== false) };
        saveWidgetSettings(widgetOrder, next);
        return next;
      });
    },
    [widgetOrder],
  );

  const handleDragStart = (idx: number) => {
    dragSource.current = idx;
  };

  const handleDragOver = (idx: number) => {
    dragTarget.current = idx;
  };

  const handleDrop = () => {
    if (
      dragSource.current !== null &&
      dragTarget.current !== null &&
      dragSource.current !== dragTarget.current
    ) {
      setWidgetOrder((prev) => {
        const next = reorder(prev, dragSource.current!, dragTarget.current!);
        saveWidgetSettings(next, widgetVisible);
        return next;
      });
    }
    dragSource.current = null;
    dragTarget.current = null;
  };

  // stat card data map
  const attendanceRate =
    stats && stats.totalEmployees > 0
      ? Math.round((stats.presentToday / stats.totalEmployees) * 100)
      : 0;

  const STAT_CARDS: Record<
    string,
    {
      title: string;
      value: string | number;
      subtitle?: string;
      icon: React.ElementType;
      accentClass: string;
      gradientClass: string;
      trend?: { value: number; label: string };
      badge?: React.ReactNode;
    }
  > = {
    total_employees: {
      title: t("employees.totalEmployees") || "Total Employees",
      value: isLoading ? "—" : (stats?.totalEmployees ?? 0),
      subtitle: isLoading
        ? undefined
        : `${stats?.activeEmployees ?? 0} ${t("employees.active") || "active"} · ${(stats?.totalEmployees ?? 0) - (stats?.activeEmployees ?? 0)} ${t("employees.inactive") || "inactive"}`,
      icon: Users,
      accentClass: "accent-employee",
      gradientClass: "module-gradient-employee",
    },
    departments: {
      title: "Departments",
      value: isLoading ? "—" : (stats?.totalDepartments ?? 0),
      subtitle: "Active departments",
      icon: Building2,
      accentClass: "accent-tasks",
      gradientClass: "",
    },
    attendance_today: {
      title: t("attendance.todayAttendance") || "Attendance Today",
      value: isLoading ? "—" : `${attendanceRate}%`,
      subtitle: isLoading
        ? undefined
        : `${stats?.presentToday ?? 0} ${t("attendance.present") || "present"} · ${stats?.onLeaveToday ?? 0} ${t("leave.onLeave") || "on leave"}`,
      icon: CalendarCheck,
      accentClass: "accent-attendance",
      gradientClass: "module-gradient-attendance",
      // No day-over-day baseline available from backend — omit trend
    },
    leaves_month: {
      title: t("leave.leavesThisMonth") || "Leaves This Month",
      value: isLoading ? "—" : (stats?.pendingLeaveRequests ?? 0),
      subtitle: t("leave.pendingApproval") || "Pending approval",
      icon: Clock,
      accentClass: "accent-leave",
      gradientClass: "module-gradient-attendance",
      badge: stats?.pendingLeaveRequests ? (
        <Badge
          variant="outline"
          className="text-xs border-emerald-500/30 text-emerald-400"
        >
          {stats.pendingLeaveRequests} pending
        </Badge>
      ) : undefined,
    },
    payroll_status: {
      title: t("payroll.payrollStatus") || "Payroll Status",
      value: isLoading ? "—" : (stats?.payrollProcessed ?? 0),
      subtitle: t("payroll.processedThisMonth") || "Processed this month",
      icon: BarChart2,
      accentClass: "accent-payroll",
      gradientClass: "module-gradient-payroll",
      badge:
        (stats?.payrollProcessed ?? 0) > 0 ? (
          <Badge
            variant="outline"
            className="text-xs border-amber-500/30 text-amber-400"
          >
            {stats?.payrollProcessed} finalized
          </Badge>
        ) : undefined,
    },
    pending_tasks: {
      title: t("tasks.pendingTasks") || "Pending Tasks",
      value: isLoading ? "—" : (stats?.openTasks ?? 0),
      subtitle: t("tasks.openAcrossTeams") || "Open across teams",
      icon: CheckSquare,
      accentClass: "accent-tasks",
      gradientClass: "",
      // No week-over-week baseline available from backend — omit trend
    },
    expiring_docs: {
      title: t("documents.expiringDocuments") || "Expiring Documents",
      value: isLoading ? "—" : (stats?.expiringDocumentsCount ?? 0),
      subtitle: t("documents.expiringIn30Days") || "Expiring within 30 days",
      icon: FileWarning,
      accentClass: "accent-documents",
      gradientClass: "",
      badge:
        (stats?.expiringDocumentsCount ?? 0) > 0 ? (
          <Badge
            variant="outline"
            className="text-xs border-rose-500/30 text-rose-400"
          >
            Action needed
          </Badge>
        ) : undefined,
    },
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("common.goodMorning") || "Good morning";
    if (hour < 18) return t("common.goodAfternoon") || "Good afternoon";
    return t("common.goodEvening") || "Good evening";
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div data-ocid="dashboard.page" className="space-y-6 pb-10 print:space-y-4">
      {/* ── Header greeting row ── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {greeting()},{" "}
            <span className="text-primary">
              {user?.name?.split(" ")[0] ?? "Admin"}
            </span>{" "}
            👋
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">{today}</p>
        </div>

        <div className="flex items-center gap-2 print:hidden">
          {isAdmin && (
            <Button
              size="sm"
              className="gap-2 glow-primary"
              data-ocid="dashboard.add_employee.primary_button"
              onClick={() => navigate({ to: "/employees" })}
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">
                {t("employees.addEmployee") || "Add Employee"}
              </span>
            </Button>
          )}
          {isAdmin && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2 glass-card border-border/40"
              data-ocid="dashboard.mark_attendance.secondary_button"
              onClick={() => navigate({ to: "/attendance" })}
            >
              <CalendarCheck className="h-4 w-4" />
              <span className="hidden sm:inline">
                {t("attendance.markAttendance") || "Mark Attendance"}
              </span>
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="gap-2 glass-card border-border/40"
            data-ocid="dashboard.print.secondary_button"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">
              {t("common.print") || "Print"}
            </span>
          </Button>
          <WidgetSettings
            widgets={ALL_WIDGETS}
            visible={widgetVisible}
            onToggle={handleToggleWidget}
            isAdmin={isAdmin ?? false}
          />
        </div>
      </div>

      {/* ── Stat cards grid ── */}
      {isLoading ? (
        <LoadingSkeleton variant="stat" />
      ) : (
        <div
          data-ocid="dashboard.stats.section"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {statWidgets.map((id, idx) => {
            const card = STAT_CARDS[id];
            if (!card) return null;
            const globalIdx = widgetOrder.indexOf(id);
            return (
              <div
                key={id}
                draggable
                onDragStart={() => handleDragStart(globalIdx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  handleDragOver(globalIdx);
                }}
                onDrop={handleDrop}
                className="transition-smooth"
                data-ocid={`dashboard.stat_card.${idx + 1}`}
              >
                <StatCard
                  id={id}
                  title={card.title}
                  value={card.value}
                  subtitle={card.subtitle}
                  icon={card.icon}
                  accentClass={card.accentClass}
                  gradientClass={card.gradientClass}
                  trend={card.trend}
                  badge={card.badge}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Attendance trend (full width or 2/3) */}
        {chartWidgets.includes("attendance_chart") && (
          <div
            className={cn(
              "glass-card rounded-2xl p-5 col-span-1",
              chartWidgets.includes("department_chart") ||
                chartWidgets.includes("salary_chart")
                ? "lg:col-span-2"
                : "lg:col-span-3",
            )}
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-4 w-4 text-teal-400" />
              <h3 className="font-display font-semibold text-sm text-foreground">
                {t("dashboard.attendanceTrend") || "Attendance Trend"}
              </h3>
              <span className="ml-auto text-xs text-muted-foreground">
                {t("dashboard.last30Days") || "Last 30 days"}
              </span>
            </div>
            <AttendanceChart />
          </div>
        )}

        {/* Department chart */}
        {chartWidgets.includes("department_chart") && (
          <div className="glass-card rounded-2xl p-5 col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              <h3 className="font-display font-semibold text-sm text-foreground">
                {t("dashboard.departmentDistribution") ||
                  "Department Distribution"}
              </h3>
            </div>
            <DepartmentChart />
          </div>
        )}
      </div>

      {/* ── Salary distribution + Recent activity ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {isAdmin && chartWidgets.includes("salary_chart") && (
          <div className="glass-card rounded-2xl p-5 col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 className="h-4 w-4 text-amber-400" />
              <h3 className="font-display font-semibold text-sm text-foreground">
                {t("payroll.salaryDistribution") || "Salary Distribution"}
              </h3>
              <span className="ml-auto text-xs bg-amber-500/15 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
                Admin
              </span>
            </div>
            <SalaryDistributionChart />
          </div>
        )}

        {widgetVisible.recent_activity !== false && (
          <div
            className={cn(
              "col-span-1",
              isAdmin && chartWidgets.includes("salary_chart")
                ? "lg:col-span-2"
                : "lg:col-span-3",
            )}
          >
            <RecentActivity />
          </div>
        )}
      </div>

      {/* ── Print styles ── */}
      <style>{`
          @media print {
            body { background: white; }
            .print\\:hidden { display: none !important; }
            .glass-card { background: white !important; border: 1px solid #e5e7eb !important; backdrop-filter: none !important; }
            .glass-surface { background: white !important; backdrop-filter: none !important; }
          }
        `}</style>
    </div>
  );
}
