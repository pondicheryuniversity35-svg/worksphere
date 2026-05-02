import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Employee, PerformanceReview, ReviewCategory } from "@/types";
import { Loader2, Save, X } from "lucide-react";
import { useState } from "react";
import type { ReviewCycle } from "./ReviewCyclesList";
import { StarRating } from "./StarRating";

const COMPETENCIES = [
  "Communication",
  "Leadership",
  "Technical Skills",
  "Teamwork",
  "Accountability",
];

interface ReviewFormProps {
  cycles: ReviewCycle[];
  employees: Employee[];
  onSubmit: (data: Partial<PerformanceReview>) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  initialReview?: PerformanceReview;
}

function CompetencyRow({
  competency,
  rating,
  comments,
  onRatingChange,
  onCommentsChange,
  index,
}: {
  competency: string;
  rating: number;
  comments: string;
  onRatingChange: (val: number) => void;
  onCommentsChange: (val: string) => void;
  index: number;
}) {
  const { t } = useTranslation();
  return (
    <div className="p-4 rounded-xl border border-border bg-card/40 space-y-3">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <span className="text-sm font-semibold text-foreground">
          {t(competency)}
        </span>
        <StarRating
          value={rating}
          onChange={onRatingChange}
          size="md"
          showLabel
          data-ocid={`performance.review.competency_rating.${index + 1}`}
        />
      </div>
      <Textarea
        placeholder={t("Add feedback for this competency...")}
        value={comments}
        onChange={(e) => onCommentsChange(e.target.value)}
        rows={2}
        className="text-sm resize-none bg-background/60"
        data-ocid={`performance.review.competency_feedback.${index + 1}`}
      />
    </div>
  );
}

export function ReviewForm({
  cycles,
  employees,
  onSubmit,
  onCancel,
  isSubmitting = false,
  initialReview,
}: ReviewFormProps) {
  const { t } = useTranslation();

  const buildCategories = (review?: PerformanceReview): ReviewCategory[] =>
    COMPETENCIES.map((name) => {
      const existing = review?.categories.find((c) => c.name === name);
      return {
        name,
        rating: existing?.rating ?? 3,
        comments: existing?.comments ?? "",
      };
    });

  const [cycleId, setCycleId] = useState(initialReview?.reviewCycle ?? "");
  const [employeeId, setEmployeeId] = useState(initialReview?.employeeId ?? "");
  const [categories, setCategories] = useState<ReviewCategory[]>(
    buildCategories(initialReview),
  );
  const [overallComments, setOverallComments] = useState(
    initialReview?.comments ?? "",
  );

  const avgScore =
    categories.reduce((sum, c) => sum + c.rating, 0) / categories.length;

  const updateCategory = (
    index: number,
    field: keyof ReviewCategory,
    value: string | number,
  ) => {
    setCategories((prev) =>
      prev.map((cat, i) => (i === index ? { ...cat, [field]: value } : cat)),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cycleId || !employeeId) return;
    onSubmit({
      id: initialReview?.id ?? `pr-${Date.now()}`,
      employeeId,
      reviewCycle: cycleId,
      categories,
      overallRating: Math.round(avgScore) as 1 | 2 | 3 | 4 | 5,
      comments: overallComments,
      status: "in_progress",
      strengths: [],
      improvements: [],
      goals: [],
      reviewerId: "admin",
      period: cycles.find((c) => c.id === cycleId)?.name ?? "",
      createdAt: new Date().toISOString(),
    });
  };

  const scoreColor =
    avgScore >= 4
      ? "text-emerald-400"
      : avgScore >= 3
        ? "text-primary"
        : avgScore >= 2
          ? "text-accent"
          : "text-destructive";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label
            htmlFor="cycle"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            {t("Review Cycle")}
          </Label>
          <Select value={cycleId} onValueChange={setCycleId} required>
            <SelectTrigger
              id="cycle"
              data-ocid="performance.review.cycle_select"
              className="bg-background/60"
            >
              <SelectValue placeholder={t("Select cycle...")} />
            </SelectTrigger>
            <SelectContent>
              {cycles.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="employee"
            className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
          >
            {t("Employee")}
          </Label>
          <Select value={employeeId} onValueChange={setEmployeeId} required>
            <SelectTrigger
              id="employee"
              data-ocid="performance.review.employee_select"
              className="bg-background/60"
            >
              <SelectValue placeholder={t("Select employee...")} />
            </SelectTrigger>
            <SelectContent>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.firstName} {e.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator />

      {/* Competency ratings */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">
            {t("Competency Ratings")}
          </h4>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {t("Overall Score")}:
            </span>
            <Badge
              variant="outline"
              className={cn("font-bold border", scoreColor)}
            >
              {avgScore.toFixed(1)} / 5.0
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          {categories.map((cat, i) => (
            <CompetencyRow
              key={cat.name}
              competency={cat.name}
              rating={cat.rating}
              comments={cat.comments ?? ""}
              onRatingChange={(val) => updateCategory(i, "rating", val)}
              onCommentsChange={(val) => updateCategory(i, "comments", val)}
              index={i}
            />
          ))}
        </div>
      </div>

      <Separator />

      {/* Overall comments */}
      <div className="space-y-1.5">
        <Label
          htmlFor="overall-comments"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
        >
          {t("Overall Comments")}
        </Label>
        <Textarea
          id="overall-comments"
          placeholder={t(
            "Summarize performance, highlights, and areas for improvement...",
          )}
          value={overallComments}
          onChange={(e) => setOverallComments(e.target.value)}
          rows={4}
          className="resize-none bg-background/60"
          data-ocid="performance.review.overall_comments"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <Button
          type="submit"
          disabled={isSubmitting || !cycleId || !employeeId}
          data-ocid="performance.review.submit_button"
          className="gap-2"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {t("Save Review")}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="performance.review.cancel_button"
          className="gap-2"
        >
          <X className="h-4 w-4" />
          {t("Cancel")}
        </Button>
      </div>
    </form>
  );
}
