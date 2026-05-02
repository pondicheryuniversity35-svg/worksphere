import { useEmployees } from "@/api/employee-api";
import { useCreateReview, usePerformanceReviews } from "@/api/performance-api";
import { PerformanceTimeline } from "@/components/performance/PerformanceTimeline";
import { PerformanceTrendChart } from "@/components/performance/PerformanceTrendChart";
import {
  type ReviewCycle,
  ReviewCyclesList,
} from "@/components/performance/ReviewCyclesList";
import { ReviewForm } from "@/components/performance/ReviewForm";
import { StarRating } from "@/components/performance/StarRating";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { PerformanceReview } from "@/types";
import {
  Award,
  BarChart3,
  FileText,
  Filter,
  Printer,
  Search,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Review cycles — start empty ──────────────────────────────────────────────

const STUB_CYCLES: ReviewCycle[] = [];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function avgScore(review: PerformanceReview): number {
  if (review.categories.length === 0) return review.overallRating;
  return (
    review.categories.reduce((s, c) => s + c.rating, 0) /
    review.categories.length
  );
}

function scoreClass(score: number): string {
  if (score >= 4.5)
    return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
  if (score >= 3.5) return "bg-primary/15 text-primary border-primary/20";
  if (score >= 2.5) return "bg-accent/15 text-accent border-accent/20";
  return "bg-destructive/15 text-destructive border-destructive/20";
}

function scoreLabel(score: number): string {
  if (score >= 4.5) return "Excellent";
  if (score >= 3.5) return "Good";
  if (score >= 2.5) return "Average";
  if (score >= 1.5) return "Below Avg";
  return "Poor";
}

// ─── Create Cycle Dialog ──────────────────────────────────────────────────────

function CreateCycleDialog({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (cycle: ReviewCycle) => void;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [type, setType] = useState<ReviewCycle["type"]>("manager");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !startDate || !endDate) return;
    onSave({
      id: `cy-${Date.now()}`,
      name,
      type,
      startDate,
      endDate,
      status: "scheduled",
      reviewCount: 0,
      completedCount: 0,
    });
    setName("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="glass-card sm:max-w-md"
        data-ocid="performance.create_cycle.dialog"
      >
        <DialogHeader>
          <DialogTitle>{t("Create Review Cycle")}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSave} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <label
              className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
              htmlFor="cycle-name"
            >
              {t("Cycle Name")}
            </label>
            <Input
              id="cycle-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Q3 2025"
              required
              data-ocid="performance.create_cycle.name_input"
              className="bg-background/60"
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
              htmlFor="cycle-type"
            >
              {t("Review Type")}
            </label>
            <Select
              value={type}
              onValueChange={(v) => setType(v as ReviewCycle["type"])}
            >
              <SelectTrigger
                id="cycle-type"
                data-ocid="performance.create_cycle.type_select"
                className="bg-background/60"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="self">{t("Self Review")}</SelectItem>
                <SelectItem value="manager">{t("Manager Review")}</SelectItem>
                <SelectItem value="360">{t("360° Review")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
                htmlFor="cycle-start"
              >
                {t("Start Date")}
              </label>
              <Input
                id="cycle-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                data-ocid="performance.create_cycle.start_date"
                className="bg-background/60"
              />
            </div>
            <div className="space-y-1.5">
              <label
                className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
                htmlFor="cycle-end"
              >
                {t("End Date")}
              </label>
              <Input
                id="cycle-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
                data-ocid="performance.create_cycle.end_date"
                className="bg-background/60"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              data-ocid="performance.create_cycle.confirm_button"
            >
              {t("Create Cycle")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="performance.create_cycle.cancel_button"
            >
              {t("Cancel")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Reviews Table ────────────────────────────────────────────────────────────

function ReviewsTable({
  reviews,
  employeeMap,
  onViewDetails,
}: {
  reviews: PerformanceReview[];
  employeeMap: Record<string, string>;
  onViewDetails: (review: PerformanceReview) => void;
}) {
  const { t } = useTranslation();

  if (reviews.length === 0) {
    return (
      <EmptyState
        variant="default"
        title={t("No reviews found")}
        description={t("No reviews match your current filters.")}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("Employee")}
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("Cycle")}
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("Score")}
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("Status")}
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t("Action")}
            </th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, i) => {
            const score = avgScore(review);
            return (
              <tr
                key={review.id}
                data-ocid={`performance.reviews.item.${i + 1}`}
                className="border-b border-border/50 hover:bg-muted/20 transition-smooth"
              >
                <td className="px-4 py-3 font-medium text-foreground">
                  {employeeMap[review.employeeId] ?? review.employeeId}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {review.reviewCycle}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <StarRating
                      value={Math.round(score)}
                      readonly
                      size="sm"
                      showLabel={false}
                    />
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs border font-semibold",
                        scoreClass(score),
                      )}
                    >
                      {score.toFixed(1)} — {t(scoreLabel(score))}
                    </Badge>
                  </div>
                </td>
                <td className="px-4 py-3">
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
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs gap-1"
                    onClick={() => onViewDetails(review)}
                    data-ocid={`performance.reviews.view_button.${i + 1}`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {t("View")}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Review Detail Modal ──────────────────────────────────────────────────────

function ReviewDetailModal({
  review,
  employeeName,
  onClose,
}: {
  review: PerformanceReview | null;
  employeeName: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  if (!review) return null;
  const score = avgScore(review);

  const handlePrint = () => window.print();

  return (
    <Dialog open={!!review} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="glass-card sm:max-w-xl max-h-[90vh] overflow-y-auto scrollbar-thin"
        data-ocid="performance.review_detail.dialog"
      >
        <DialogHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <DialogTitle className="mb-1">
                {t("Performance Review")} — {employeeName}
              </DialogTitle>
              <p className="text-sm text-muted-foreground">
                {review.reviewCycle} &middot; {review.period}
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={handlePrint}
              data-ocid="performance.review_detail.print_button"
              className="shrink-0 gap-1.5 text-xs h-8"
            >
              <Printer className="h-3.5 w-3.5" />
              {t("Print")}
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-5 mt-2 print:space-y-4">
          {/* Overall score */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/40 border border-border">
            <div className="p-2.5 rounded-lg bg-primary/15">
              <Award className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                {t("Overall Score")}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground font-display">
                  {score.toFixed(1)}
                </span>
                <span className="text-muted-foreground text-sm">/ 5.0</span>
                <Badge
                  variant="outline"
                  className={cn(
                    "border text-xs font-semibold",
                    scoreClass(score),
                  )}
                >
                  {t(scoreLabel(score))}
                </Badge>
              </div>
            </div>
          </div>

          {/* Competency breakdown */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              {t("Competency Breakdown")}
            </p>
            <div className="space-y-3">
              {review.categories.map((cat) => (
                <div
                  key={cat.name}
                  className="p-3 rounded-lg bg-card/60 border border-border/60"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-foreground">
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
                    <p className="text-xs text-muted-foreground italic">
                      "{cat.comments}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {review.comments && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  {t("Overall Comments")}
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {review.comments}
                </p>
              </div>
            </>
          )}

          {review.strengths.length > 0 && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  {t("Strengths")}
                </p>
                <ul className="space-y-1">
                  {review.strengths.map((s) => (
                    <li
                      key={s}
                      className="text-sm text-foreground flex items-start gap-2"
                    >
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {review.improvements.length > 0 && (
            <>
              <Separator />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  {t("Areas for Improvement")}
                </p>
                <ul className="space-y-1">
                  {review.improvements.map((s) => (
                    <li
                      key={s}
                      className="text-sm text-foreground flex items-start gap-2"
                    >
                      <span className="text-accent mt-0.5">→</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

function StatsBar({ reviews }: { reviews: PerformanceReview[] }) {
  const { t } = useTranslation();
  const completed = reviews.filter((r) => r.status === "completed").length;
  const avgAll =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + avgScore(r), 0) / reviews.length
      : 0;
  const topPerformers = reviews.filter((r) => avgScore(r) >= 4).length;

  const stats = [
    {
      icon: FileText,
      label: t("Total Reviews"),
      value: reviews.length,
      color: "text-primary",
    },
    {
      icon: Star,
      label: t("Avg Score"),
      value: avgAll.toFixed(1),
      color: "text-amber-400",
    },
    {
      icon: Users,
      label: t("Completed"),
      value: completed,
      color: "text-emerald-400",
    },
    {
      icon: TrendingUp,
      label: t("Top Performers"),
      value: topPerformers,
      color: "text-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-xl p-4 flex items-center gap-3"
          >
            <div className={cn("p-2 rounded-lg bg-muted/50", stat.color)}>
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className={cn("text-xl font-bold font-display", stat.color)}>
                {stat.value}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── My Performance Tab ───────────────────────────────────────────────────────

function MyPerformanceTab({
  reviews,
  employeeName,
  isLoading,
}: {
  reviews: PerformanceReview[];
  employeeName: string;
  isLoading: boolean;
}) {
  const { t } = useTranslation();
  const { data: employeesData } = useEmployees();
  const employees = employeesData?.data ?? [];
  const currentUser = useCurrentUser();

  const myReviews = reviews.filter((r) => {
    const me = employees.find(
      (e) => e.email === currentUser?.email || e.id === currentUser?.id,
    );
    return me ? r.employeeId === me.id : false;
  });

  const entries = myReviews.map((r) => {
    const emp = employees.find((e) => e.id === r.employeeId);
    return {
      review: r,
      employee: emp ?? {
        id: r.employeeId,
        firstName: employeeName,
        lastName: "",
        employeeId: r.employeeId,
        email: "",
        phone: "",
        department: "",
        designation: "",
        employmentType: "full_time" as const,
        status: "active" as const,
        gender: "other" as const,
        dateOfBirth: "",
        joinDate: "",
        salary: 0,
        skills: [],
        createdAt: "",
        updatedAt: "",
      },
    };
  });

  if (isLoading) return <LoadingSkeleton variant="list" rows={3} />;

  return (
    <div className="space-y-6">
      {myReviews.length > 0 && (
        <div className="glass-card rounded-xl p-5 border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            {t("Performance Trend")}
          </h3>
          <PerformanceTrendChart
            reviews={myReviews}
            employeeName={employeeName}
          />
        </div>
      )}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          {t("Review History")}
        </h3>
        {entries.length > 0 ? (
          <PerformanceTimeline entries={entries} />
        ) : (
          <EmptyState
            variant="default"
            title={t("No reviews yet")}
            description={t(
              "Your performance reviews will appear here once completed.",
            )}
          />
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function PerformancePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();

  const { data: reviewsData, isLoading: reviewsLoading } =
    usePerformanceReviews();
  const { data: employeesData, isLoading: empLoading } = useEmployees();
  const createReview = useCreateReview();

  const reviews = reviewsData ?? [];
  const employees = employeesData?.data ?? [];

  const [cycles, setCycles] = useState<ReviewCycle[]>(STUB_CYCLES);
  const [selectedCycle, setSelectedCycle] = useState<ReviewCycle | null>(null);
  const [showCreateCycle, setShowCreateCycle] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [detailReview, setDetailReview] = useState<PerformanceReview | null>(
    null,
  );
  const [cycleFilter, setCycleFilter] = useState("all");
  const [empFilter, setEmpFilter] = useState("all");
  const [search, setSearch] = useState("");

  const employeeMap = useMemo(
    () =>
      Object.fromEntries(
        employees.map((e) => [e.id, `${e.firstName} ${e.lastName}`]),
      ),
    [employees],
  );

  const filteredReviews = useMemo(
    () =>
      reviews.filter((r) => {
        if (cycleFilter !== "all" && r.reviewCycle !== cycleFilter)
          return false;
        if (empFilter !== "all" && r.employeeId !== empFilter) return false;
        if (search) {
          const name = employeeMap[r.employeeId]?.toLowerCase() ?? "";
          if (
            !name.includes(search.toLowerCase()) &&
            !r.reviewCycle.toLowerCase().includes(search.toLowerCase())
          ) {
            return false;
          }
        }
        return true;
      }),
    [reviews, cycleFilter, empFilter, search, employeeMap],
  );

  const handleCreateReview = async (data: Partial<PerformanceReview>) => {
    if (!data.employeeId) return;
    await createReview.mutateAsync({
      employeeId: data.employeeId,
      cycleId: BigInt(1),
      feedback: data.comments ?? "",
      overallScore: (data.overallRating ?? 3) * 20,
      competencyScores: data.categories?.map((c) => ({
        name: c.name,
        score: c.rating * 20,
      })),
    });
    toast.success(t("Review saved successfully."));
    setShowReviewForm(false);
  };

  const detailEmployee = detailReview
    ? (employeeMap[detailReview.employeeId] ?? detailReview.employeeId)
    : "";

  return (
    <div
      className="flex flex-col gap-6 p-6 max-w-7xl mx-auto"
      data-ocid="performance.page"
    >
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
            <span className="p-1.5 rounded-lg accent-performance">
              <Award className="h-5 w-5" />
            </span>
            {t("Performance Management")}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t(
              "Review cycles, competency ratings, and employee performance history.",
            )}
          </p>
        </div>
        {isAdmin && (
          <Button
            onClick={() => setShowReviewForm(true)}
            data-ocid="performance.create_review_button"
            className="gap-2"
          >
            <Star className="h-4 w-4" />
            {t("New Review")}
          </Button>
        )}
      </div>

      {/* Stats */}
      {reviewsLoading ? (
        <LoadingSkeleton variant="stat" />
      ) : (
        <StatsBar reviews={reviews} />
      )}

      {/* Main Tabs */}
      <Tabs defaultValue="cycles" data-ocid="performance.tabs">
        <TabsList className="glass-card border border-border">
          <TabsTrigger
            value="cycles"
            data-ocid="performance.tab.cycles"
            className="gap-1.5"
          >
            <TrendingUp className="h-3.5 w-3.5" />
            {t("Review Cycles")}
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            data-ocid="performance.tab.reviews"
            className="gap-1.5"
          >
            <FileText className="h-3.5 w-3.5" />
            {t("Reviews")}
          </TabsTrigger>
          <TabsTrigger
            value="my-performance"
            data-ocid="performance.tab.my_performance"
            className="gap-1.5"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            {t("My Performance")}
          </TabsTrigger>
        </TabsList>

        {/* ── Review Cycles Tab ───────────────────────────── */}
        <TabsContent value="cycles" className="mt-5">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
            {/* Cycles list sidebar */}
            <div className="space-y-1">
              <ReviewCyclesList
                cycles={cycles}
                isLoading={false}
                onSelectCycle={setSelectedCycle}
                onCreateCycle={() => setShowCreateCycle(true)}
                selectedCycleId={selectedCycle?.id}
              />
            </div>

            {/* Cycle detail panel */}
            <div className="glass-card rounded-2xl border border-border p-5">
              {selectedCycle ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h2 className="text-lg font-display font-bold text-foreground">
                        {selectedCycle.name}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {new Date(selectedCycle.startDate).toLocaleDateString()}{" "}
                        – {new Date(selectedCycle.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "border text-xs capitalize",
                        selectedCycle.status === "active"
                          ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
                          : "bg-muted text-muted-foreground border-border",
                      )}
                    >
                      {t(selectedCycle.status)}
                    </Badge>
                  </div>

                  <Separator />

                  {/* Trend chart for reviews in selected cycle */}
                  {(() => {
                    const cycleReviews = reviews.filter(
                      (r) => r.reviewCycle === selectedCycle.name,
                    );
                    return cycleReviews.length > 0 ? (
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                          {t("Score Distribution")}
                        </p>
                        <div className="space-y-2">
                          {cycleReviews.map((r) => {
                            const score = avgScore(r);
                            return (
                              <div
                                key={r.id}
                                className="flex items-center gap-3"
                              >
                                <span className="text-xs text-muted-foreground w-32 truncate shrink-0">
                                  {employeeMap[r.employeeId]}
                                </span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-primary transition-smooth"
                                    style={{ width: `${(score / 5) * 100}%` }}
                                  />
                                </div>
                                <span className="text-xs font-semibold text-foreground w-8 text-right">
                                  {score.toFixed(1)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <EmptyState
                        variant="default"
                        title={t("No reviews in this cycle")}
                        description={t(
                          "Create a review for this cycle to see results here.",
                        )}
                        actionLabel={isAdmin ? t("Create Review") : undefined}
                        onAction={
                          isAdmin ? () => setShowReviewForm(true) : undefined
                        }
                      />
                    );
                  })()}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center gap-2">
                  <TrendingUp className="h-8 w-8 text-muted-foreground/40" />
                  <p className="text-muted-foreground text-sm">
                    {t("Select a review cycle to view details.")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ── Reviews Tab ─────────────────────────────────── */}
        <TabsContent value="reviews" className="mt-5 space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("Search employee or cycle...")}
                className="pl-9 bg-background/60 h-9 text-sm"
                data-ocid="performance.reviews.search_input"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              <Select value={cycleFilter} onValueChange={setCycleFilter}>
                <SelectTrigger
                  className="h-9 w-36 bg-background/60 text-sm"
                  data-ocid="performance.reviews.cycle_filter"
                >
                  <SelectValue placeholder={t("All Cycles")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("All Cycles")}</SelectItem>
                  {cycles.map((c) => (
                    <SelectItem key={c.id} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={empFilter} onValueChange={setEmpFilter}>
                <SelectTrigger
                  className="h-9 w-40 bg-background/60 text-sm"
                  data-ocid="performance.reviews.emp_filter"
                >
                  <SelectValue placeholder={t("All Employees")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("All Employees")}</SelectItem>
                  {employees.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      {e.firstName} {e.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {reviewsLoading || empLoading ? (
            <LoadingSkeleton variant="table" rows={5} />
          ) : (
            <ReviewsTable
              reviews={filteredReviews}
              employeeMap={employeeMap}
              onViewDetails={setDetailReview}
            />
          )}
        </TabsContent>

        {/* ── My Performance Tab ──────────────────────────── */}
        <TabsContent value="my-performance" className="mt-5">
          <MyPerformanceTab
            reviews={reviews}
            employeeName={currentUser?.name ?? "You"}
            isLoading={reviewsLoading || empLoading}
          />
        </TabsContent>
      </Tabs>

      {/* ── Create Cycle Dialog ─────────────────────────── */}
      <CreateCycleDialog
        open={showCreateCycle}
        onClose={() => setShowCreateCycle(false)}
        onSave={(cycle) => {
          setCycles((prev) => [cycle, ...prev]);
          toast.success(t("Review cycle created."));
        }}
      />

      {/* ── New Review Modal ────────────────────────────── */}
      <Dialog
        open={showReviewForm}
        onOpenChange={(v) => !v && setShowReviewForm(false)}
      >
        <DialogContent
          className="glass-card sm:max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin"
          data-ocid="performance.review_form.dialog"
        >
          <DialogHeader>
            <DialogTitle>{t("Create Performance Review")}</DialogTitle>
          </DialogHeader>
          <div className="mt-2">
            {empLoading ? (
              <LoadingSkeleton variant="form" rows={3} />
            ) : (
              <ReviewForm
                cycles={cycles}
                employees={employees}
                onSubmit={handleCreateReview}
                onCancel={() => setShowReviewForm(false)}
                isSubmitting={createReview.isPending}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Review Detail Modal ─────────────────────────── */}
      <ReviewDetailModal
        review={detailReview}
        employeeName={detailEmployee}
        onClose={() => setDetailReview(null)}
      />
    </div>
  );
}
