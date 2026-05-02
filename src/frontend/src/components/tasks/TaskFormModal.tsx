import { useCreateTask, useUpdateTask } from "@/api/task-api";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/store/auth-store";
import type { Employee, Task, TaskPriority, TaskStatus } from "@/types";
import { Loader2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface TaskFormModalProps {
  open: boolean;
  onClose: () => void;
  editTask?: Task | null;
  employees: Employee[];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const DEFAULT_FORM = {
  title: "",
  description: "",
  assigneeId: "",
  priority: "medium" as TaskPriority,
  status: "todo" as TaskStatus,
  dueDate: "",
  tags: "",
};

export function TaskFormModal({
  open,
  onClose,
  editTask,
  employees,
}: TaskFormModalProps) {
  const { t } = useTranslation();
  const currentUser = useCurrentUser();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<typeof DEFAULT_FORM>>({});

  useEffect(() => {
    if (open) {
      if (editTask) {
        setForm({
          title: editTask.title,
          description: editTask.description ?? "",
          assigneeId: editTask.assigneeId,
          priority: editTask.priority,
          status: editTask.status,
          dueDate: editTask.dueDate ?? "",
          tags: editTask.tags.join(", "),
        });
      } else {
        setForm(DEFAULT_FORM);
      }
      setErrors({});
    }
  }, [open, editTask]);

  function validate() {
    const e: Partial<typeof DEFAULT_FORM> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.assigneeId) e.assigneeId = "Assignee is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    const payload: Partial<Task> = {
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      assigneeId: form.assigneeId,
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || undefined,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      creatorId: currentUser?.id ?? "1",
    };

    if (editTask) {
      updateTask.mutate(
        { id: editTask.id, data: payload },
        {
          onSuccess: () => {
            toast.success(t("tasks.updated") || "Task updated");
            onClose();
          },
          onError: () => toast.error("Failed to update task"),
        },
      );
    } else {
      createTask.mutate(
        {
          ...payload,
          attachments: [],
          comments: [],
          createdAt: new Date().toISOString().slice(0, 10),
          updatedAt: new Date().toISOString().slice(0, 10),
        },
        {
          onSuccess: () => {
            toast.success(t("tasks.created") || "Task created");
            onClose();
          },
          onError: () => toast.error("Failed to create task"),
        },
      );
    }
  }

  const isLoading = createTask.isPending || updateTask.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-lg glass-surface border-border/50"
        data-ocid="tasks.form.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {editTask
              ? t("tasks.editTask") || "Edit Task"
              : t("tasks.newTask") || "New Task"}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-1">
          <div className="space-y-4 py-1 pr-3">
            {/* Title */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium" htmlFor="task-title">
                {t("tasks.title") || "Title"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="task-title"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Task title…"
                className={cn(
                  "h-9 text-sm",
                  errors.title && "border-destructive",
                )}
                data-ocid="tasks.form.title_input"
              />
              {errors.title && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="tasks.form.title.field_error"
                >
                  {errors.title}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium" htmlFor="task-desc">
                {t("tasks.description") || "Description"}
              </Label>
              <Textarea
                id="task-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="What needs to be done?"
                rows={3}
                className="text-sm resize-none"
                data-ocid="tasks.form.description_textarea"
              />
            </div>

            {/* Assignee */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                {t("tasks.assignee") || "Assignee"}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.assigneeId}
                onValueChange={(v) => setForm((f) => ({ ...f, assigneeId: v }))}
              >
                <SelectTrigger
                  className={cn(
                    "h-9 text-sm",
                    errors.assigneeId && "border-destructive",
                  )}
                  data-ocid="tasks.form.assignee_select"
                >
                  <SelectValue placeholder="Select assignee…" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((e) => (
                    <SelectItem key={e.id} value={e.id}>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5 shrink-0">
                          <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
                            {getInitials(`${e.firstName} ${e.lastName}`)}
                          </AvatarFallback>
                        </Avatar>
                        <span>
                          {e.firstName} {e.lastName}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          · {e.department}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.assigneeId && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="tasks.form.assignee.field_error"
                >
                  {errors.assigneeId}
                </p>
              )}
            </div>

            {/* Priority + Status row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">
                  {t("tasks.priority") || "Priority"}
                </Label>
                <Select
                  value={form.priority}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, priority: v as TaskPriority }))
                  }
                >
                  <SelectTrigger
                    className="h-9 text-sm"
                    data-ocid="tasks.form.priority_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium">
                  {t("tasks.status") || "Status"}
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, status: v as TaskStatus }))
                  }
                >
                  <SelectTrigger
                    className="h-9 text-sm"
                    data-ocid="tasks.form.status_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">To Do</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Deadline */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium" htmlFor="task-due">
                {t("tasks.dueDate") || "Due Date"}
              </Label>
              <Input
                id="task-due"
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, dueDate: e.target.value }))
                }
                className="h-9 text-sm"
                data-ocid="tasks.form.duedate_input"
              />
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium" htmlFor="task-tags">
                {t("tasks.tags") || "Tags"}{" "}
                <span className="text-muted-foreground font-normal">
                  (comma-separated)
                </span>
              </Label>
              <Input
                id="task-tags"
                value={form.tags}
                onChange={(e) =>
                  setForm((f) => ({ ...f, tags: e.target.value }))
                }
                placeholder="design, ux, frontend"
                className="h-9 text-sm"
                data-ocid="tasks.form.tags_input"
              />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            data-ocid="tasks.form.cancel_button"
          >
            {t("common.cancel") || "Cancel"}
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            data-ocid="tasks.form.submit_button"
          >
            {isLoading && (
              <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
            )}
            {editTask
              ? t("common.save") || "Save Changes"
              : t("tasks.createTask") || "Create Task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
