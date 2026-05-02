import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { PerformanceReview } from "@/types";
import type { Employee } from "@/types";
import { ChevronDown, ChevronUp, Star, TrendingUp, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { StarRating } from "./StarRating";

interface TimelineEntry {
  review: PerformanceReview;
  employee: Employee;
}

interface PerformanceTimelineProps {
  entries: TimelineEntry[];
  className?: string;
}

function scoreToLabel(score: number): string {
  if (score >= 4.5) return "Excellent";
  if (score >= 3.5) return "Good";
  if (score >= 2.5) return "Average";
  if (score >= 1.5) return "Below Average";
  return "Poor";
}

function scoreColor(score: number): string {
  if (score >= 4.5)
    return "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
  if (score >= 3.5) return "text-primary border-primary/30 bg-primary/10";
  if (score >= 2.5) return "text-accent border-accent/30 bg-accent/10";
  return "text-destructive border-destructive/30 bg-destructive/10";
}

function TimelineCard({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const { review, employee } = entry;
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();

  const avg =
    review.categories.length > 0
      ? review.categories.reduce((s, c) => s + c.rating, 0) /
        review.categories.length
      : review.overallRating;

  const colorClass = scoreColor(avg);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="relative pl-8"
    >
      {/* Timeline connector */}
      <div className="absolute left-0 top-4 h-3 w-3 rounded-full bg-primary border-2 border-background shadow-sm" />
      <div className="absolute left-1.5 top-7 bottom-0 w-px bg-border" />

      <div className="glass-card rounded-xl border border-border/60 p-4 mb-4 space-y-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">
                {employee.firstName} {employee.lastName}
              </span>
              <span className="text-xs text-muted-foreground">
                — {employee.designation}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {review.reviewCycle} &middot; {review.period}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn("font-bold text-xs border", colorClass)}
            >
              <Star className="h-3 w-3 mr-1 fill-current" />
              {avg.toFixed(1)} — {scoreToLabel(avg)}
            </Badge>
            {review.status === "completed" ? (
              <Badge
                variant="outline"
                className="text-xs bg-muted text-muted-foreground border-border"
              >
                {t("Completed")}
              </Badge>
            ) : (
              <Badge
                variant="outline"
                className="text-xs bg-primary/10 text-primary border-primary/20"
              >
                {t("In Progress")}
              </Badge>
            )}
          </div>
        </div>

        {/* Compact category overview */}
        {review.categories.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {review.categories.map((cat) => (
              <div
                key={cat.name}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-muted/50 text-xs"
              >
                <span className="text-muted-foreground truncate mr-2">
                  {t(cat.name)}
                </span>
                <StarRating
                  value={cat.rating}
                  readonly
                  size="sm"
                  showLabel={false}
                />
              </div>
            ))}
          </div>
        )}

        {/* Expand toggle */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          data-ocid={`performance.timeline.expand.${index + 1}`}
          className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-smooth"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              {t("Hide Details")}
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              {t("Show Details")}
            </>
          )}
        </button>

        {/* Expanded details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <Separator className="mb-3" />
              <div className="space-y-3">
                {review.categories.map((cat) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-foreground">
                        {t(cat.name)}
                      </span>
                      <StarRating
                        value={cat.rating}
                        readonly
                        size="sm"
                        showLabel
                      />
                    </div>
                    {cat.comments && (
                      <p className="text-xs text-muted-foreground pl-1 italic">
                        "{cat.comments}"
                      </p>
                    )}
                  </div>
                ))}

                {review.comments && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">
                        {t("Overall Comments")}
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        {review.comments}
                      </p>
                    </div>
                  </>
                )}

                {review.goals.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                        {t("Goals")}
                      </p>
                      <div className="space-y-2">
                        {review.goals.map((goal) => (
                          <div
                            key={goal.id}
                            className="flex items-center gap-3 p-2 rounded-lg bg-muted/40"
                          >
                            <TrendingUp className="h-3.5 w-3.5 text-primary shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">
                                {goal.title}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: `${goal.progress}%` }}
                                  />
                                </div>
                                <span className="text-xs text-muted-foreground shrink-0">
                                  {goal.progress}%
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function PerformanceTimeline({
  entries,
  className,
}: PerformanceTimelineProps) {
  const { t } = useTranslation();

  if (entries.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground text-sm">
          {t("No review history yet.")}
        </p>
      </div>
    );
  }

  const sorted = [...entries].sort(
    (a, b) =>
      new Date(b.review.createdAt).getTime() -
      new Date(a.review.createdAt).getTime(),
  );

  return (
    <div className={cn("relative space-y-0", className)}>
      {sorted.map((entry, i) => (
        <TimelineCard key={entry.review.id} entry={entry} index={i} />
      ))}
    </div>
  );
}
