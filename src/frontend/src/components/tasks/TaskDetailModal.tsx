import { useUpdateTask } from "@/api/task-api";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus } from "@/types";
import {
  CalendarDays,
  CircleDot,
  Clock,
  Edit2,
  Flag,
  History,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { TaskComments } from "./TaskComments";

const PRIORITY_CONFIG = {
  low: {
    label: "Low",
    class: "bg-muted text-muted-foreground border-border/50",
  },
  medium: {
    label: "Medium",
    class: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  high: {
    label: "High",
    class: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  },
  critical: {
    label: "Critical",
    class: "bg-red-500/15 text-red-400 border-red-500/20",
  },
};

const STATUS_CONFIG: Record<TaskStatus, { label: string; class: string }> = {
  todo: {
    label: "To Do",
    class: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  in_progress: {
    label: "In Progress",
    class: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  },
  review: {
    label: "Review",
    class: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  },
  done: {
    label: "Done",
    class: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

interface TaskDetailModalProps {
  open: boolean;
  onClose: () => void;
  task: Task;
  employeeMap: Record<string, string>;
  isAdmin: boolean;
  currentUserId: string;
  onEdit: () => void;
}

export function TaskDetailModal({
  open,
  onClose,
  task,
  employeeMap,
  isAdmin,
  currentUserId,
  onEdit,
}: TaskDetailModalProps) {
  const { t } = useTranslation();
  const updateTask = useUpdateTask();

  const today = new Date().toISOString().slice(0, 10);
  const isOverdue =
    task.dueDate && task.dueDate < today && task.status !== "done";
  const p = PRIORITY_CONFIG[task.priority];
  const s = STATUS_CONFIG[task.status];
  const canEdit = isAdmin || task.assigneeId === currentUserId;

  function handleStatusChange(status: TaskStatus) {
    updateTask.mutate(
      { id: task.id, data: { status } },
      {
        onSuccess: () => toast.success("Status updated"),
      },
    );
  }

  const assigneeName = employeeMap[task.assigneeId] ?? "Unknown";
  const creatorName = employeeMap[task.creatorId] ?? "Unknown";

  // Mock history entries based on task data
  const history = [
    {
      id: "created",
      label: "Task created",
      date: task.createdAt,
      user: creatorName,
    },
    ...(task.updatedAt !== task.createdAt
      ? [
          {
            id: "updated",
            label: "Task updated",
            date: task.updatedAt,
            user: creatorName,
          },
        ]
      : []),
    ...(task.status === "done"
      ? [
          {
            id: "done",
            label: "Marked as Done",
            date: task.updatedAt,
            user: assigneeName,
          },
        ]
      : []),
  ];

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-2xl glass-surface border-border/50 p-0 overflow-hidden"
        data-ocid="tasks.detail.dialog"
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-border/50">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <Badge className={cn("text-xs px-2 py-0 h-5 border", p.class)}>
                  <Flag className="h-2.5 w-2.5 mr-1" />
                  {p.label}
                </Badge>
                {isOverdue && (
                  <Badge className="text-xs px-2 py-0 h-5 bg-red-500/15 text-red-400 border border-red-500/20">
                    <Clock className="h-2.5 w-2.5 mr-1" />
                    Overdue
                  </Badge>
                )}
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/40"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-lg font-display font-bold text-foreground leading-tight">
                {task.title}
              </h2>
            </div>
            {canEdit && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 shrink-0"
                onClick={onEdit}
                data-ocid="tasks.detail.edit_button"
              >
                <Edit2 className="h-3.5 w-3.5" />
                {t("common.edit") || "Edit"}
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-[70vh]">
          <div className="px-6 py-4 space-y-5">
            {/* Meta grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Status */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <CircleDot className="h-2.5 w-2.5" /> Status
                </p>
                {canEdit ? (
                  <Select
                    value={task.status}
                    onValueChange={(v) => handleStatusChange(v as TaskStatus)}
                  >
                    <SelectTrigger
                      className={cn("h-7 text-xs px-2 border", s.class)}
                      data-ocid="tasks.detail.status_select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(
                        Object.entries(STATUS_CONFIG) as [
                          TaskStatus,
                          { label: string; class: string },
                        ][]
                      ).map(([k, v]) => (
                        <SelectItem key={k} value={k} className="text-xs">
                          {v.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge
                    className={cn("text-xs px-2 py-0 h-6 border", s.class)}
                  >
                    {s.label}
                  </Badge>
                )}
              </div>

              {/* Assignee */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <User className="h-2.5 w-2.5" /> Assignee
                </p>
                <div className="flex items-center gap-1.5">
                  <Avatar className="h-5 w-5">
                    <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
                      {getInitials(assigneeName)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-foreground font-medium truncate">
                    {assigneeName}
                  </span>
                </div>
              </div>

              {/* Due date */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <CalendarDays className="h-2.5 w-2.5" /> Due Date
                </p>
                <span
                  className={cn(
                    "text-xs font-medium",
                    isOverdue ? "text-red-400" : "text-foreground",
                  )}
                >
                  {task.dueDate ?? "—"}
                </span>
              </div>

              {/* Created */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <CalendarDays className="h-2.5 w-2.5" /> Created
                </p>
                <span className="text-xs text-muted-foreground">
                  {task.createdAt}
                </span>
              </div>
            </div>

            <Separator className="bg-border/40" />

            {/* Description */}
            {task.description && (
              <>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Description
                  </p>
                  <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {task.description}
                  </p>
                </div>
                <Separator className="bg-border/40" />
              </>
            )}

            {/* History timeline */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <History className="h-3 w-3" />
                History
              </p>
              <div className="relative pl-4 space-y-3">
                {history.map((entry, i) => (
                  <div
                    key={entry.id}
                    className="relative"
                    data-ocid={`tasks.detail.history.${i + 1}`}
                  >
                    <span className="absolute -left-4 top-1 h-2 w-2 rounded-full bg-border ring-2 ring-background" />
                    {i < history.length - 1 && (
                      <span className="absolute -left-[13px] top-3 bottom-0 w-px bg-border/40" />
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-foreground">
                        {entry.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground shrink-0">
                        {entry.date}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      by {entry.user}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-border/40" />

            {/* Comments */}
            <TaskComments
              task={task}
              employeeMap={employeeMap}
              currentUserId={currentUserId}
            />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
