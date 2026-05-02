import { createActor } from "@/backend";
import type {
  TaskPriority as BEPriority,
  TaskStatus as BEStatus,
} from "@/backend";
import type { Task, TaskComment } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendTask = import("@/backend").Task;
type BackendComment = import("@/backend").TaskComment;

function mapTask(t: BackendTask): Task {
  const statusMap: Record<string, Task["status"]> = {
    toDo: "todo",
    inProgress: "in_progress",
    done: "done",
  };
  const priorityMap: Record<string, Task["priority"]> = {
    low: "low",
    medium: "medium",
    high: "high",
    urgent: "critical",
  };
  return {
    id: String(t.id),
    title: t.title,
    description: t.description,
    assigneeId: t.assigneeIds[0]?.toString() ?? "",
    creatorId: "",
    status: statusMap[t.status] ?? "todo",
    priority: priorityMap[t.priority] ?? "medium",
    dueDate: t.deadline ?? undefined,
    tags: [],
    attachments: [],
    comments: [],
    createdAt: new Date(Number(t.createdAt) / 1_000_000).toISOString(),
    updatedAt: t.completedAt
      ? new Date(Number(t.completedAt) / 1_000_000).toISOString()
      : new Date(Number(t.createdAt) / 1_000_000).toISOString(),
  };
}

function mapComment(c: BackendComment): TaskComment {
  return {
    id: String(c.id),
    authorId: c.userId.toString(),
    content: c.content,
    createdAt: new Date(Number(c.timestamp) / 1_000_000).toISOString(),
  };
}

async function getStatusEnums() {
  const { TaskStatus, TaskPriority } = await import("@/backend");
  const statusMap: Record<string, BEStatus> = {
    todo: TaskStatus.toDo,
    in_progress: TaskStatus.inProgress,
    review: TaskStatus.inProgress,
    done: TaskStatus.done,
  };
  const priorityMap: Record<string, BEPriority> = {
    low: TaskPriority.low,
    medium: TaskPriority.medium,
    high: TaskPriority.high,
    critical: TaskPriority.urgent,
  };
  return { TaskStatus, TaskPriority, statusMap, priorityMap };
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useTasks(assigneeId?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Task[]>({
    queryKey: ["tasks", assigneeId],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.listTasks();
      if (assigneeId) {
        return all
          .filter((t) =>
            t.assigneeIds.some((uid) => uid.toString() === assigneeId),
          )
          .map(mapTask);
      }
      return all.map(mapTask);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useTasksByStatus(status?: Task["status"]) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Task[]>({
    queryKey: ["tasks-by-status", status],
    queryFn: async () => {
      if (!actor) return [];
      if (status) {
        const { statusMap } = await getStatusEnums();
        const beStatus = statusMap[status];
        if (beStatus) {
          const raw = await actor.getTasksByStatus(beStatus);
          return raw.map(mapTask);
        }
      }
      return (await actor.listTasks()).map(mapTask);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useCreateTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Task>) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { statusMap, priorityMap, TaskStatus, TaskPriority } =
        await getStatusEnums();
      const id = await actor.createTask({
        title: data.title ?? "",
        description: data.description ?? "",
        deadline: data.dueDate ?? undefined,
        assigneeIds: [],
        status: statusMap[data.status ?? "todo"] ?? TaskStatus.toDo,
        priority: priorityMap[data.priority ?? "medium"] ?? TaskPriority.medium,
      });
      return { ...data, id: String(id) } as Task;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useUpdateTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Task>;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { statusMap, priorityMap, TaskStatus, TaskPriority } =
        await getStatusEnums();
      await actor.updateTask(BigInt(id), {
        title: data.title ?? "",
        description: data.description ?? "",
        deadline: data.dueDate ?? undefined,
        assigneeIds: [],
        status: statusMap[data.status ?? "todo"] ?? TaskStatus.toDo,
        priority: priorityMap[data.priority ?? "medium"] ?? TaskPriority.medium,
      });
      return { id, ...data } as Task;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useUpdateTaskStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
      completionNotes,
    }: {
      id: string;
      status: Task["status"];
      completionNotes?: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { statusMap, TaskStatus } = await getStatusEnums();
      await actor.updateTaskStatus(
        BigInt(id),
        statusMap[status] ?? TaskStatus.toDo,
        completionNotes ?? null,
      );
      return { id, status };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useDeleteTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.deleteTask(BigInt(id));
      return id;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useTaskComments(taskId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TaskComment[]>({
    queryKey: ["task-comments", taskId],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getTaskComments(BigInt(taskId));
      return raw.map(mapComment);
    },
    enabled: !!actor && !isFetching && !!taskId,
    staleTime: 60 * 1000,
  });
}

export function useAddTaskComment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      taskId,
      content,
    }: {
      taskId: string;
      content: string;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const id = await actor.addTaskComment({
        taskId: BigInt(taskId),
        content,
      });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["task-comments", vars.taskId],
      });
    },
  });
}
