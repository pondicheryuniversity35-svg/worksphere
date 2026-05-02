import { useActivityLog } from "@/api/dashboard-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import {
  BarChart2,
  BookOpen,
  CheckSquare,
  Clock,
  FileText,
  Users,
} from "lucide-react";

const MODULE_CONFIG: Record<
  string,
  { icon: React.ElementType; color: string }
> = {
  Leave: { icon: Clock, color: "accent-leave" },
  Employees: { icon: Users, color: "accent-employee" },
  Payroll: { icon: BarChart2, color: "accent-payroll" },
  Documents: { icon: FileText, color: "accent-documents" },
  Tasks: { icon: CheckSquare, color: "accent-tasks" },
  Attendance: { icon: BookOpen, color: "accent-attendance" },
};

function getModuleConfig(module: string) {
  return MODULE_CONFIG[module] ?? { icon: BookOpen, color: "accent-dashboard" };
}

export function RecentActivity() {
  const { t } = useTranslation();
  const { data, isLoading } = useActivityLog();

  return (
    <div
      data-ocid="dashboard.recent_activity"
      className="glass-card rounded-2xl p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-foreground text-sm">
          {t("dashboard.recentActivity") || "Recent Activity"}
        </h3>
        <span className="text-xs text-muted-foreground">
          {t("dashboard.last10") || "Last 10 actions"}
        </span>
      </div>

      {isLoading ? (
        <LoadingSkeleton variant="list" rows={5} />
      ) : (
        <ScrollArea className="h-72 pr-2">
          <div className="flex flex-col divide-y divide-border/40">
            {(data ?? []).length === 0 && (
              <div
                data-ocid="dashboard.recent_activity.empty_state"
                className="flex flex-col items-center justify-center py-12 gap-2 text-center"
              >
                <span className="text-3xl">📋</span>
                <p className="text-sm font-medium text-muted-foreground">
                  No activity yet
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Actions like adding employees or approving leaves will appear
                  here.
                </p>
              </div>
            )}
            {(data ?? []).slice(0, 10).map((entry, idx) => {
              const { icon: Icon, color } = getModuleConfig(entry.module);
              return (
                <div
                  key={entry.id}
                  data-ocid={`dashboard.activity.item.${idx + 1}`}
                  className="flex items-start gap-3 py-3 group"
                >
                  <div className={cn("p-2 rounded-xl shrink-0 mt-0.5", color)}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground font-medium leading-snug truncate">
                      {entry.action}
                      {entry.entityName && (
                        <span className="text-primary font-semibold">
                          {" "}
                          — {entry.entityName}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {entry.userName} ·{" "}
                      <span className="capitalize">{entry.module}</span>
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 whitespace-nowrap pt-0.5">
                    {formatDistanceToNow(new Date(entry.timestamp), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
