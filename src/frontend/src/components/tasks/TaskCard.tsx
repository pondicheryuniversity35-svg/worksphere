import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsAdmin } from "@/store/auth-store";
import type { Task } from "@/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AlertCircle, Clock, Edit2 } from "lucide-react";
import { motion } from "motion/react";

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

interface TaskCardProps {
  task: Task;
  employeeMap: Record<string, string>;
  isAdmin: boolean;
  currentUserId: string;
  draggable?: boolean;
  isDragging?: boolean;
  index?: number;
  onTaskClick: (id: string) => void;
  onEditTask: (task: Task) => void;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TaskCard({
  task,
  employeeMap,
  currentUserId,
  draggable = false,
  isDragging = false,
  index,
  onTaskClick,
  onEditTask,
}: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id, disabled: !draggable });

  const adminCheck = useIsAdmin();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const today = new Date().toISOString().slice(0, 10);
  const isOverdue =
    task.dueDate && task.dueDate < today && task.status !== "done";
  const priority = PRIORITY_CONFIG[task.priority];

  // Show up to 3 assignee avatars
  const assigneeIds = [task.assigneeId].filter(Boolean);
  const shownIds = assigneeIds.slice(0, 3);
  const extraCount = assigneeIds.length - shownIds.length;

  const canEdit = adminCheck || task.assigneeId === currentUserId;

  function handleEdit(e: React.MouseEvent) {
    e.stopPropagation();
    onEditTask(task);
  }

  function handleEditKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.stopPropagation();
      onEditTask(task);
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-ocid={`tasks.kanban.item.${index ?? 1}`}
    >
      <motion.div
        {...(draggable ? { ...attributes, ...listeners } : {})}
        animate={
          isDragging ? { scale: 1.04, rotate: 1 } : { scale: 1, rotate: 0 }
        }
        className={cn(
          "relative rounded-lg p-3 border cursor-pointer group select-none",
          "transition-smooth hover:border-primary/40 hover:shadow-md",
          isSortableDragging
            ? "opacity-30 pointer-events-none"
            : isDragging
              ? "glass-card shadow-2xl border-primary/60 ring-2 ring-primary/30 opacity-100"
              : "glass-card",
          draggable && !isDragging && "hover:-translate-y-0.5",
          !draggable && "cursor-default",
        )}
        onClick={() => !isDragging && onTaskClick(task.id)}
      >
        {/* Overdue indicator */}
        {isOverdue && (
          <span className="absolute top-2 right-2 flex items-center gap-0.5 text-[10px] font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-full px-1.5 py-0.5">
            <AlertCircle className="h-2.5 w-2.5" />
            Overdue
          </span>
        )}

        {/* Title */}
        <p className="text-sm font-medium text-foreground leading-snug line-clamp-2 pr-12 mb-2">
          {task.title}
        </p>

        {/* Description excerpt */}
        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2.5">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2.5">
            {task.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/40"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
          {/* Assignee avatars */}
          <div className="flex items-center -space-x-1.5">
            {shownIds.map((id) => (
              <Avatar
                key={id}
                className="h-5 w-5 ring-1 ring-background text-[9px]"
              >
                <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
                  {getInitials(employeeMap[id] ?? id)}
                </AvatarFallback>
              </Avatar>
            ))}
            {extraCount > 0 && (
              <span className="h-5 w-5 rounded-full ring-1 ring-background bg-muted text-[9px] flex items-center justify-center text-muted-foreground">
                +{extraCount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            {/* Priority badge */}
            <Badge
              className={cn(
                "text-[10px] px-1.5 py-0 h-4 font-medium border",
                priority.class,
              )}
            >
              {priority.label}
            </Badge>

            {/* Due date */}
            {task.dueDate && (
              <span
                className={cn(
                  "flex items-center gap-0.5 text-[10px]",
                  isOverdue ? "text-red-400" : "text-muted-foreground",
                )}
              >
                <Clock className="h-2.5 w-2.5" />
                {task.dueDate}
              </span>
            )}
          </div>
        </div>

        {/* Hover actions */}
        {canEdit && (
          <div
            className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="presentation"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-5 w-5 rounded"
              onClick={handleEdit}
              onKeyDown={handleEditKeyDown}
              data-ocid={`tasks.kanban.edit_button.${index ?? 1}`}
              aria-label="Edit task"
            >
              <Edit2 className="h-3 w-3" />
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
