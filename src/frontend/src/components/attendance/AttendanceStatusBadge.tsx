import { cn } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";

interface AttendanceStatusBadgeProps {
  status: AttendanceStatus;
  size?: "sm" | "md";
  className?: string;
}

const STATUS_CONFIG: Record<
  AttendanceStatus,
  { label: string; classes: string; dot: string }
> = {
  present: {
    label: "Present",
    classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
    dot: "bg-emerald-400",
  },
  absent: {
    label: "Absent",
    classes: "bg-red-500/15 text-red-400 border border-red-500/25",
    dot: "bg-red-400",
  },
  late: {
    label: "Late",
    classes: "bg-amber-500/15 text-amber-400 border border-amber-500/25",
    dot: "bg-amber-400",
  },
  half_day: {
    label: "Half Day",
    classes: "bg-sky-500/15 text-sky-400 border border-sky-500/25",
    dot: "bg-sky-400",
  },
  holiday: {
    label: "Holiday",
    classes: "bg-purple-500/15 text-purple-400 border border-purple-500/25",
    dot: "bg-purple-400",
  },
  weekend: {
    label: "Weekend",
    classes: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground",
  },
};

export function AttendanceStatusBadge({
  status,
  size = "md",
  className,
}: AttendanceStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs",
        config.classes,
        className,
      )}
    >
      <span
        className={cn(
          "rounded-full shrink-0",
          config.dot,
          size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2",
        )}
      />
      {config.label}
    </span>
  );
}

export function StatusDot({ status }: { status: AttendanceStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-block rounded-full h-2.5 w-2.5 shrink-0",
        config.dot,
      )}
      title={config.label}
    />
  );
}

export { STATUS_CONFIG };
