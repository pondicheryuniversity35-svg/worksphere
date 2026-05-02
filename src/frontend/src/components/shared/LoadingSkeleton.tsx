import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const SKELETON_IDS = {
  stat: ["s1", "s2", "s3", "s4"],
  tableHeader: ["th1", "th2", "th3", "th4", "th5"],
  table3: ["tr1", "tr2", "tr3"],
  table5: ["tr1", "tr2", "tr3", "tr4", "tr5"],
  list3: ["li1", "li2", "li3"],
  list5: ["li1", "li2", "li3", "li4", "li5"],
  form3: ["f1", "f2", "f3"],
  form5: ["f1", "f2", "f3", "f4", "f5"],
  card3: ["c1", "c2", "c3"],
  card6: ["c1", "c2", "c3", "c4", "c5", "c6"],
};

interface LoadingSkeletonProps {
  variant?: "table" | "card" | "stat" | "list" | "form";
  rows?: number;
  className?: string;
}

export function LoadingSkeleton({
  variant = "card",
  rows = 3,
  className,
}: LoadingSkeletonProps) {
  if (variant === "stat") {
    return (
      <div className={cn("grid grid-cols-2 gap-4 sm:grid-cols-4", className)}>
        {SKELETON_IDS.stat.map((id) => (
          <div key={id} className="glass-card rounded-xl p-5 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "table") {
    const ids = rows <= 3 ? SKELETON_IDS.table3 : SKELETON_IDS.table5;
    return (
      <div className={cn("space-y-2", className)}>
        <div className="flex gap-4 px-4 py-3">
          {SKELETON_IDS.tableHeader.map((id) => (
            <Skeleton key={id} className="h-4 flex-1" />
          ))}
        </div>
        {ids.map((id) => (
          <div
            key={id}
            className="flex items-center gap-4 px-4 py-3 border-b border-border/50"
          >
            <Skeleton className="h-9 w-9 rounded-full shrink-0" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-4 w-8" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "list") {
    const ids = rows <= 3 ? SKELETON_IDS.list3 : SKELETON_IDS.list5;
    return (
      <div className={cn("space-y-3", className)}>
        {ids.map((id) => (
          <div key={id} className="flex items-center gap-3 p-3">
            <Skeleton className="h-10 w-10 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "form") {
    const ids = rows <= 3 ? SKELETON_IDS.form3 : SKELETON_IDS.form5;
    return (
      <div className={cn("space-y-6 max-w-xl", className)}>
        {ids.map((id) => (
          <div key={id} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        ))}
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-10 w-24 rounded-lg" />
          <Skeleton className="h-10 w-20 rounded-lg" />
        </div>
      </div>
    );
  }

  const cardIds = rows <= 3 ? SKELETON_IDS.card3 : SKELETON_IDS.card6;
  return (
    <div
      className={cn(
        "grid gap-4",
        rows === 1
          ? "grid-cols-1"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {cardIds.map((id) => (
        <div key={id} className="glass-card rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
