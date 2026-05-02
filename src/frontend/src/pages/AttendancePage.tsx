import { useTodayAttendanceStats } from "@/api/attendance-api";
import { AttendanceCalendar } from "@/components/attendance/AttendanceCalendar";
import { DailyAttendanceView } from "@/components/attendance/DailyAttendanceView";
import { MarkAttendanceModal } from "@/components/attendance/MarkAttendanceModal";
import { MonthlySummaryTable } from "@/components/attendance/MonthlySummaryTable";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import {
  CalendarDays,
  Clock,
  Plus,
  TrendingUp,
  UserCheck,
  UserX,
} from "lucide-react";
import { useState } from "react";

type Tab = "calendar" | "daily" | "summary";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: "calendar",
    label: "Calendar View",
    icon: <CalendarDays className="h-4 w-4" />,
  },
  {
    id: "daily",
    label: "Daily Attendance",
    icon: <UserCheck className="h-4 w-4" />,
  },
  {
    id: "summary",
    label: "Monthly Summary",
    icon: <TrendingUp className="h-4 w-4" />,
  },
];

export function AttendancePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const now = new Date();
  const [activeTab, setActiveTab] = useState<Tab>("calendar");
  const [selectedDate, setSelectedDate] = useState<string | undefined>();
  const [calMonth, setCalMonth] = useState(now.getMonth() + 1);
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [summaryMonth, setSummaryMonth] = useState(now.getMonth() + 1);
  const [summaryYear, setSummaryYear] = useState(now.getFullYear());
  const [markModalOpen, setMarkModalOpen] = useState(false);

  const { data: todayStats } = useTodayAttendanceStats();

  function handleDaySelect(date: string) {
    setSelectedDate(date);
    setActiveTab("daily");
  }

  return (
    <div className="space-y-6 p-6" data-ocid="attendance.page">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {t("attendance.title") || "Attendance Management"}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t("attendance.subtitle") ||
              "Track daily attendance, manage records, and view monthly summaries."}
          </p>
        </div>
        {isAdmin && (
          <Button
            onClick={() => setMarkModalOpen(true)}
            className="gap-2"
            data-ocid="attendance.mark_button"
          >
            <Plus className="h-4 w-4" />
            {t("attendance.mark") || "Mark Attendance"}
          </Button>
        )}
      </div>

      {/* Stats row */}
      {todayStats && (
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          data-ocid="attendance.stats_section"
        >
          {[
            {
              label: t("present_today") || "Present Today",
              value: todayStats.present,
              icon: <UserCheck className="h-4 w-4" />,
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
            },
            {
              label: t("absent_today") || "Absent Today",
              value: todayStats.absent,
              icon: <UserX className="h-4 w-4" />,
              color: "text-red-400",
              bg: "bg-red-500/10",
            },
            {
              label: t("late_today") || "Late Arrivals",
              value: todayStats.late,
              icon: <Clock className="h-4 w-4" />,
              color: "text-amber-400",
              bg: "bg-amber-500/10",
            },
            {
              label: t("attendance_rate") || "Attendance Rate",
              value: `${Math.round((todayStats.present / (todayStats.total || 1)) * 100)}%`,
              icon: <TrendingUp className="h-4 w-4" />,
              color: "text-primary",
              bg: "bg-primary/10",
            },
          ].map(({ label, value, icon, color, bg }) => (
            <div
              key={label}
              className="glass-card rounded-xl p-4 flex items-center gap-3"
            >
              <div
                className={`h-10 w-10 rounded-lg ${bg} ${color} flex items-center justify-center shrink-0`}
              >
                {icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">
                  {label}
                </p>
                <p className={`text-xl font-display font-bold ${color}`}>
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab navigation */}
      <div
        className="flex items-center gap-1 glass-card rounded-xl p-1 w-fit"
        data-ocid="attendance.tab_nav"
      >
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`attendance.${tab.id}_tab`}
            className={[
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40",
            ].join(" ")}
          >
            {tab.icon}
            <span className="hidden sm:block">
              {t(`attendance.tab_${tab.id}`) || tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div data-ocid="attendance.tab_content">
        {activeTab === "calendar" && (
          <AttendanceCalendar
            month={calMonth}
            year={calYear}
            onMonthChange={(m, y) => {
              setCalMonth(m);
              setCalYear(y);
            }}
            onDaySelect={handleDaySelect}
          />
        )}
        {activeTab === "daily" && (
          <DailyAttendanceView initialDate={selectedDate} />
        )}
        {activeTab === "summary" && (
          <MonthlySummaryTable
            month={summaryMonth}
            year={summaryYear}
            onMonthChange={(m, y) => {
              setSummaryMonth(m);
              setSummaryYear(y);
            }}
          />
        )}
      </div>

      {/* Global mark attendance modal */}
      <MarkAttendanceModal
        open={markModalOpen}
        onClose={() => setMarkModalOpen(false)}
        prefillDate={new Date().toISOString().split("T")[0]}
      />
    </div>
  );
}
