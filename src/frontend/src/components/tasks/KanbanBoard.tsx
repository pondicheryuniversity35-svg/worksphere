import { useUpdateTask } from "@/api/task-api";
import type { Task, TaskStatus } from "@/types";
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import { KanbanColumn } from "./KanbanColumn";
import { TaskCard } from "./TaskCard";

const COLUMNS: { id: TaskStatus; label: string; color: string }[] = [
  { id: "todo", label: "To Do", color: "blue" },
  { id: "in_progress", label: "In Progress", color: "amber" },
  { id: "review", label: "In Review", color: "purple" },
  { id: "done", label: "Done", color: "emerald" },
];

interface KanbanBoardProps {
  tasks: Task[];
  employeeMap: Record<string, string>;
  isAdmin: boolean;
  currentUserId: string;
  onTaskClick: (id: string) => void;
  onEditTask: (task: Task) => void;
}

export function KanbanBoard({
  tasks,
  employeeMap,
  isAdmin,
  currentUserId,
  onTaskClick,
  onEditTask,
}: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [localTasks, setLocalTasks] = useState<Task[]>(tasks);
  const updateTask = useUpdateTask();

  // Sync local state when tasks prop changes (filters/refresh) and not actively dragging
  if (tasks !== localTasks && !activeTask) {
    setLocalTasks(tasks);
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function getTasksByStatus(status: TaskStatus) {
    return localTasks.filter((t) => t.status === status);
  }

  function handleDragStart(event: DragStartEvent) {
    const task = localTasks.find((t) => t.id === event.active.id);
    setActiveTask(task ?? null);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeTaskId = active.id as string;
    const overId = over.id as string;

    const overIsColumn = COLUMNS.some((c) => c.id === overId);
    const newStatus: TaskStatus | undefined = overIsColumn
      ? (overId as TaskStatus)
      : (localTasks.find((t) => t.id === overId)?.status as
          | TaskStatus
          | undefined);

    if (!newStatus) return;

    setLocalTasks((prev) =>
      prev.map((t) =>
        t.id === activeTaskId ? { ...t, status: newStatus } : t,
      ),
    );
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;
    const overIsColumn = COLUMNS.some((c) => c.id === overId);
    const newStatus: TaskStatus | undefined = overIsColumn
      ? (overId as TaskStatus)
      : (localTasks.find((t) => t.id === overId)?.status as
          | TaskStatus
          | undefined);

    if (!newStatus) return;
    const original = tasks.find((t) => t.id === taskId);
    if (original && original.status !== newStatus) {
      updateTask.mutate({ id: taskId, data: { status: newStatus } });
    }
  }

  const canDrag = (task: Task) => isAdmin || task.assigneeId === currentUserId;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        data-ocid="tasks.kanban.board"
        className="flex gap-4 h-full px-6 py-4 overflow-x-auto scrollbar-thin"
      >
        {COLUMNS.map((col) => {
          const colTasks = getTasksByStatus(col.id);
          return (
            <KanbanColumn
              key={col.id}
              column={col}
              tasks={colTasks}
              employeeMap={employeeMap}
              isAdmin={isAdmin}
              currentUserId={currentUserId}
              canDragTask={canDrag}
              onTaskClick={onTaskClick}
              onEditTask={onEditTask}
            />
          );
        })}
      </div>

      <DragOverlay>
        {activeTask && (
          <TaskCard
            task={activeTask}
            employeeMap={employeeMap}
            isAdmin={isAdmin}
            currentUserId={currentUserId}
            isDragging
            onTaskClick={() => {}}
            onEditTask={() => {}}
          />
        )}
      </DragOverlay>
    </DndContext>
  );
}
