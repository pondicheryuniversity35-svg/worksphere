import { useDeleteTask, useUpdateTask } from "@/api/task-api";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus } from "@/types";
import {
  AlertCircle,
  ArrowUpDown,
  Clock,
  Edit2,
  MoreHorizontal,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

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

type SortField = "title" | "priority" | "status" | "dueDate" | "createdAt";
type SortDir = "asc" | "desc";

const PRIORITY_ORDER = { low: 0, medium: 1, high: 2, critical: 3 };
const STATUS_ORDER: Record<TaskStatus, number> = {
  todo: 0,
  in_progress: 1,
  review: 2,
  done: 3,
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

interface TaskListViewProps {
  tasks: Task[];
  employeeMap: Record<string, string>;
  isAdmin: boolean;
  currentUserId: string;
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  onTaskClick: (id: string) => void;
  onEditTask: (task: Task) => void;
}

export function TaskListView({
  tasks,
  employeeMap,
  isAdmin,
  currentUserId,
  selectedIds,
  onSelectionChange,
  onTaskClick,
  onEditTask,
}: TaskListViewProps) {
  useTranslation();
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const today = new Date().toISOString().slice(0, 10);

  const sorted = [...tasks].sort((a, b) => {
    let cmp = 0;
    switch (sortField) {
      case "title":
        cmp = a.title.localeCompare(b.title);
        break;
      case "priority":
        cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        break;
      case "status":
        cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
        break;
      case "dueDate":
        cmp = (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999");
        break;
      case "createdAt":
        cmp = a.createdAt.localeCompare(b.createdAt);
        break;
    }
    return sortDir === "asc" ? cmp : -cmp;
  });

  function toggleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  function toggleAll(checked: boolean) {
    onSelectionChange(checked ? new Set(sorted.map((t) => t.id)) : new Set());
  }

  function toggleOne(id: string, checked: boolean) {
    const next = new Set(selectedIds);
    if (checked) next.add(id);
    else next.delete(id);
    onSelectionChange(next);
  }

  function handleStatusChange(id: string, status: TaskStatus) {
    updateTask.mutate({ id, data: { status } });
  }

  function handleDelete(id: string) {
    deleteTask.mutate(id, {
      onSuccess: () => {
        toast.success("Task deleted");
        setDeleteTarget(null);
      },
    });
  }

  const canEdit = (task: Task) => isAdmin || task.assigneeId === currentUserId;

  const SortHeader = ({
    field,
    label,
  }: { field: SortField; label: string }) => (
    <button
      type="button"
      className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      onClick={() => toggleSort(field)}
      data-ocid={`tasks.list.sort.${field}`}
    >
      {label}
      <ArrowUpDown
        className={cn("h-3 w-3", sortField === field && "text-primary")}
      />
    </button>
  );

  if (sorted.length === 0) {
    return <EmptyState variant="tasks" className="py-20" />;
  }

  return (
    <div
      data-ocid="tasks.list.table"
      className="flex flex-col h-full overflow-hidden"
    >
      {/* Table header */}
      <div className="sticky top-0 z-10 bg-muted/50 backdrop-blur-sm border-b border-border/50 px-6 py-2 flex items-center gap-3">
        {isAdmin && (
          <Checkbox
            checked={selectedIds.size === sorted.length && sorted.length > 0}
            onCheckedChange={toggleAll}
            className="h-3.5 w-3.5"
            data-ocid="tasks.list.select_all"
          />
        )}
        <div className="flex-1 min-w-0 flex items-center gap-6">
          <div className="flex-1 min-w-[200px]">
            <SortHeader field="title" label="Task" />
          </div>
          <div className="w-32 hidden md:block">
            <SortHeader field="priority" label="Priority" />
          </div>
          <div className="w-36 hidden lg:block">
            <SortHeader field="status" label="Status" />
          </div>
          <div className="w-28 hidden sm:block">
            <SortHeader field="dueDate" label="Due Date" />
          </div>
          <div className="w-20 text-xs font-semibold text-muted-foreground hidden xl:block">
            Assignee
          </div>
        </div>
        <div className="w-8" />
      </div>

      {/* Table body */}
      <div className="flex-1 overflow-y-auto scrollbar-thin divide-y divide-border/30">
        {sorted.map((task, idx) => {
          const isOverdue =
            task.dueDate && task.dueDate < today && task.status !== "done";
          const p = PRIORITY_CONFIG[task.priority];
          const s = STATUS_CONFIG[task.status];

          return (
            <motion.div
              key={task.id}
              data-ocid={`tasks.list.item.${idx + 1}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className={cn(
                "flex items-center gap-3 px-6 py-2.5 hover:bg-muted/30 transition-colors group cursor-pointer",
                selectedIds.has(task.id) && "bg-primary/5",
              )}
              onClick={() => onTaskClick(task.id)}
            >
              {isAdmin && (
                <Checkbox
                  checked={selectedIds.has(task.id)}
                  onCheckedChange={(v) => toggleOne(task.id, !!v)}
                  onClick={(e) => e.stopPropagation()}
                  className="h-3.5 w-3.5 shrink-0"
                  data-ocid={`tasks.list.checkbox.${idx + 1}`}
                />
              )}

              <div className="flex-1 min-w-0 flex items-center gap-6">
                {/* Title */}
                <div className="flex-1 min-w-[200px] flex items-center gap-2 min-w-0">
                  {isOverdue && (
                    <AlertCircle className="h-3.5 w-3.5 text-red-400 shrink-0" />
                  )}
                  <span className="text-sm font-medium text-foreground truncate">
                    {task.title}
                  </span>
                  {task.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="hidden lg:inline text-[10px] px-1.5 py-0.5 rounded bg-muted/70 text-muted-foreground border border-border/40 shrink-0"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Priority */}
                <div className="w-32 hidden md:block">
                  <Badge
                    className={cn("text-[10px] px-2 py-0 h-5 border", p.class)}
                  >
                    {p.label}
                  </Badge>
                </div>

                {/* Status inline dropdown */}
                <div
                  className="w-36 hidden lg:block"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  role="presentation"
                >
                  <Select
                    value={task.status}
                    onValueChange={(v) =>
                      canEdit(task) &&
                      handleStatusChange(task.id, v as TaskStatus)
                    }
                    disabled={!canEdit(task)}
                  >
                    <SelectTrigger
                      className={cn(
                        "h-6 text-[11px] px-2 w-full border",
                        s.class,
                      )}
                      data-ocid={`tasks.list.status.${idx + 1}`}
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
                </div>

                {/* Due date */}
                <div className="w-28 hidden sm:flex items-center gap-1">
                  {task.dueDate ? (
                    <>
                      <Clock
                        className={cn(
                          "h-3 w-3 shrink-0",
                          isOverdue ? "text-red-400" : "text-muted-foreground",
                        )}
                      />
                      <span
                        className={cn(
                          "text-xs",
                          isOverdue
                            ? "text-red-400 font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {task.dueDate}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground/50">—</span>
                  )}
                </div>

                {/* Assignee */}
                <div className="w-20 hidden xl:flex items-center gap-1.5">
                  <Avatar className="h-5 w-5">
                    <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
                      {getInitials(employeeMap[task.assigneeId] ?? "?")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground truncate">
                    {(employeeMap[task.assigneeId] ?? "Unknown").split(" ")[0]}
                  </span>
                </div>
              </div>

              {/* Row actions */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  asChild
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    data-ocid={`tasks.list.actions.${idx + 1}`}
                  >
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {canEdit(task) && (
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditTask(task);
                      }}
                      data-ocid={`tasks.list.edit_button.${idx + 1}`}
                    >
                      <Edit2 className="h-3.5 w-3.5 mr-2" />
                      Edit
                    </DropdownMenuItem>
                  )}
                  {isAdmin && (
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget(task.id);
                      }}
                      data-ocid={`tasks.list.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          );
        })}
      </div>

      {/* Delete confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={() => setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="tasks.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete task?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="tasks.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && handleDelete(deleteTarget)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="tasks.delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
