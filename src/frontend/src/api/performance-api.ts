import { createActor } from "@/backend";
import type { ReviewType as BEReviewType } from "@/backend";
import type { PerformanceGoal, PerformanceReview } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendReview = import("@/backend").PerformanceReview;

function mapReview(r: BackendReview): PerformanceReview {
  const raw = Number(r.overallScore);
  // backend overallScore is 0-100; map to 1-5 rating scale
  const overallRating = (Math.min(5, Math.max(1, Math.round(raw / 20))) ||
    3) as PerformanceReview["overallRating"];
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    reviewerId: r.reviewerId.toString(),
    reviewCycle: String(r.cycleId),
    period: "",
    overallRating,
    categories: r.competencyScores.map((c) => ({
      name: c.name,
      rating: (Math.min(5, Math.max(1, Number(c.score))) ||
        3) as PerformanceReview["overallRating"],
    })),
    strengths: [],
    improvements: [],
    goals: [],
    status: r.status === "completed" ? "completed" : "in_progress",
    comments: r.feedback,
    createdAt: new Date(Number(r.createdAt) / 1_000_000).toISOString(),
    completedAt:
      r.status === "completed"
        ? new Date(Number(r.updatedAt) / 1_000_000).toISOString()
        : undefined,
  };
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useReviewCycles() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["review-cycles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listReviewCycles();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCreateReviewCycle() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      name: string;
      reviewType: string;
      startDate: string;
      endDate: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { ReviewType } = await import("@/backend");
      const typeMap: Record<string, BEReviewType> = {
        annual: ReviewType.annual,
        midYear: ReviewType.midYear,
        quarterly: ReviewType.quarterly,
        probation: ReviewType.probation,
      };
      return actor.createReviewCycle({
        name: input.name,
        reviewType: typeMap[input.reviewType] ?? ReviewType.annual,
        startDate: input.startDate,
        endDate: input.endDate,
      });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["review-cycles"] }),
  });
}

export function usePerformanceReviews(employeeId?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PerformanceReview[]>({
    queryKey: ["performance-reviews", employeeId],
    queryFn: async () => {
      if (!actor) return [];
      if (employeeId) {
        const raw = await actor.getReviewsByEmployee(BigInt(employeeId));
        return raw.map(mapReview);
      }
      const raw = await actor.exportPerformanceReviews();
      return raw.map(mapReview);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreatePerformanceReview() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      employeeId: string;
      cycleId: bigint;
      feedback: string;
      overallScore: number;
      competencyScores?: Array<{ name: string; score: number }>;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { ReviewStatus } = await import("@/backend");
      const id = await actor.createPerformanceReview({
        employeeId: BigInt(data.employeeId),
        cycleId: data.cycleId,
        overallScore: BigInt(data.overallScore),
        feedback: data.feedback,
        status: ReviewStatus.draft,
        competencyScores: (data.competencyScores ?? []).map((c) => ({
          name: c.name,
          score: BigInt(c.score),
        })),
      });
      return String(id);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["performance-reviews"] }),
  });
}

export function useUpdatePerformanceReview() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: {
        employeeId: string;
        cycleId: bigint;
        feedback: string;
        overallScore: number;
        status?: string;
        competencyScores?: Array<{ name: string; score: number }>;
      };
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { ReviewStatus } = await import("@/backend");
      await actor.updatePerformanceReview(BigInt(id), {
        employeeId: BigInt(data.employeeId),
        cycleId: data.cycleId,
        overallScore: BigInt(data.overallScore),
        feedback: data.feedback,
        status:
          data.status === "completed"
            ? ReviewStatus.completed
            : ReviewStatus.draft,
        competencyScores: (data.competencyScores ?? []).map((c) => ({
          name: c.name,
          score: BigInt(c.score),
        })),
      });
      return id;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["performance-reviews"] }),
  });
}

/** @deprecated Use useCreatePerformanceReview */
export function useCreateReview() {
  return useCreatePerformanceReview();
}

/** @deprecated */
export function useUpdateGoal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      reviewId,
      goal,
    }: {
      reviewId: string;
      goal: PerformanceGoal;
    }) => ({ reviewId, goal }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["performance-reviews"] }),
  });
}
