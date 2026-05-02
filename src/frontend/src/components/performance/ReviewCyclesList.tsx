import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useIsAdmin } from "@/store/auth-store";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Plus,
  Users,
} from "lucide-react";

export type ReviewCycleType = "self" | "manager" | "360";
export type ReviewCycleStatus = "active" | "completed" | "scheduled";

export interface ReviewCycle {
  id: string;
  name: string;
  type: ReviewCycleType;
  startDate: string;
  endDate: string;
  status: ReviewCycleStatus;
  reviewCount: number;
  completedCount: number;
}

interface ReviewCyclesListProps {
  cycles: ReviewCycle[];
  isLoading: boolean;
  onSelectCycle: (cycle: ReviewCycle) => void;
  onCreateCycle: () => void;
  selectedCycleId?: string;
}

const TYPE_LABELS: Record<ReviewCycleType, string> = {
  self: "Self Review",
  manager: "Manager Review",
  "360": "360° Review",
};

const STATUS_CONFIG: Record<
  ReviewCycleStatus,
  { label: string; icon: React.ElementType; class: string }
> = {
  active: {
    label: "Active",
    icon: Clock,
    class: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    class: "bg-muted text-muted-foreground border-border",
  },
  scheduled: {
    label: "Scheduled",
    icon: Calendar,
    class: "bg-primary/15 text-primary border-primary/20",
  },
};

function CycleCard({
  cycle,
  isSelected,
  onClick,
}: {
  cycle: ReviewCycle;
  isSelected: boolean;
  onClick: () => void;
}) {
  const status = STATUS_CONFIG[cycle.status];
  const StatusIcon = status.icon;
  const progress =
    cycle.reviewCount > 0
      ? Math.round((cycle.completedCount / cycle.reviewCount) * 100)
      : 0;

  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="performance.cycle.item"
      className={cn(
        "w-full text-left p-4 rounded-xl border transition-smooth group",
        "hover:border-primary/40 hover:bg-primary/5",
        isSelected
          ? "border-primary/40 bg-primary/10 glass-card"
          : "border-border bg-card/60",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm text-foreground truncate">
              {cycle.name}
            </span>
            <Badge
              variant="outline"
              className={cn("shrink-0 text-xs border py-0", status.class)}
            >
              <StatusIcon className="h-3 w-3 mr-1" />
              {status.label}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            {TYPE_LABELS[cycle.type]} &middot;{" "}
            {new Date(cycle.startDate).toLocaleDateString()} –{" "}
            {new Date(cycle.endDate).toLocaleDateString()}
          </p>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {cycle.completedCount}/{cycle.reviewCount} reviews
              </span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-smooth"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
        <ChevronRight
          className={cn(
            "h-4 w-4 shrink-0 mt-1 transition-smooth text-muted-foreground",
            "group-hover:text-primary group-hover:translate-x-0.5",
            isSelected && "text-primary",
          )}
        />
      </div>
    </button>
  );
}

export function ReviewCyclesList({
  cycles,
  isLoading,
  onSelectCycle,
  onCreateCycle,
  selectedCycleId,
}: ReviewCyclesListProps) {
  const isAdmin = useIsAdmin();
  const { t } = useTranslation();

  if (isLoading) return <LoadingSkeleton variant="list" rows={3} />;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          {t("Review Cycles")}
        </h3>
        {isAdmin && (
          <Button
            size="sm"
            variant="outline"
            onClick={onCreateCycle}
            data-ocid="performance.cycle.create_button"
            className="h-7 gap-1 text-xs"
          >
            <Plus className="h-3 w-3" />
            {t("New Cycle")}
          </Button>
        )}
      </div>

      {cycles.length === 0 ? (
        <EmptyState
          variant="default"
          title={t("No review cycles")}
          description={t("Create your first review cycle to get started.")}
          actionLabel={isAdmin ? t("Create Cycle") : undefined}
          onAction={isAdmin ? onCreateCycle : undefined}
        />
      ) : (
        <div className="space-y-2">
          {cycles.map((cycle) => (
            <CycleCard
              key={cycle.id}
              cycle={cycle}
              isSelected={selectedCycleId === cycle.id}
              onClick={() => onSelectCycle(cycle)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
