import { EmptyState } from "@/components/shared/EmptyState";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus } from "@/types";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { TaskCard } from "./TaskCard";

const COLOR_MAP: Record<string, string> = {
  blue: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  amber: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  purple: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
};

const DOT_MAP: Record<string, string> = {
  blue: "bg-blue-400",
  amber: "bg-amber-400",
  purple: "bg-purple-400",
  emerald: "bg-emerald-400",
};

interface KanbanColumnProps {
  column: { id: TaskStatus; label: string; color: string };
  tasks: Task[];
  employeeMap: Record<string, string>;
  isAdmin: boolean;
  currentUserId: string;
  canDragTask: (task: Task) => boolean;
  onTaskClick: (id: string) => void;
  onEditTask: (task: Task) => void;
}

export function KanbanColumn({
  column,
  tasks,
  employeeMap,
  isAdmin,
  currentUserId,
  canDragTask,
  onTaskClick,
  onEditTask,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      data-ocid={`tasks.kanban.column.${column.id}`}
      className={cn(
        "flex flex-col w-72 min-w-[17rem] rounded-xl border transition-smooth",
        "glass-card",
        isOver
          ? "border-primary/50 ring-1 ring-primary/30 bg-primary/5"
          : "border-border/40",
      )}
    >
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2 w-2 rounded-full shrink-0",
              DOT_MAP[column.color] ?? "bg-muted-foreground",
            )}
          />
          <span className="text-sm font-semibold text-foreground">
            {column.label}
          </span>
        </div>
        <Badge
          className={cn(
            "text-xs px-2 py-0 h-5 font-mono border",
            COLOR_MAP[column.color] ??
              "bg-muted text-muted-foreground border-border",
          )}
        >
          {tasks.length}
        </Badge>
      </div>

      {/* Cards */}
      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 flex flex-col gap-2.5 p-3 overflow-y-auto scrollbar-thin min-h-[200px]",
          "transition-colors duration-150",
          isOver && "bg-primary/3",
        )}
      >
        <SortableContext
          id={column.id}
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <EmptyState
              variant="tasks"
              className="py-8"
              title="No tasks"
              description="Drop a task here or create a new one."
            />
          ) : (
            tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                employeeMap={employeeMap}
                isAdmin={isAdmin}
                currentUserId={currentUserId}
                draggable={canDragTask(task)}
                index={index + 1}
                onTaskClick={onTaskClick}
                onEditTask={onEditTask}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}
