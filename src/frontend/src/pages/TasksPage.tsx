import { useEmployees } from "@/api/employee-api";
import { useDeleteTask, useTasks, useUpdateTask } from "@/api/task-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { KanbanBoard } from "@/components/tasks/KanbanBoard";
import { TaskDetailModal } from "@/components/tasks/TaskDetailModal";
import { TaskFormModal } from "@/components/tasks/TaskFormModal";
import { TaskListView } from "@/components/tasks/TaskListView";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks/use-translation";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { Task, TaskStatus } from "@/types";
import {
  CheckSquare,
  ChevronDown,
  Download,
  KanbanSquare,
  List,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type ViewMode = "kanban" | "list";

export interface TaskFilters {
  search: string;
  assigneeId: string;
  priority: string;
  status: string;
  overdueOnly: boolean;
}

function exportTasksToCSV(tasks: Task[], employees: Record<string, string>) {
  const header = [
    "ID",
    "Title",
    "Assignee",
    "Priority",
    "Status",
    "Due Date",
    "Created",
  ];
  const rows = tasks.map((t) => [
    t.id,
    `"${t.title.replace(/"/g, '""')}"`,
    employees[t.assigneeId] ?? t.assigneeId,
    t.priority,
    t.status,
    t.dueDate ?? "",
    t.createdAt,
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tasks-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function TasksPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const [viewMode, setViewMode] = useState<ViewMode>("kanban");
  const [filters, setFilters] = useState<TaskFilters>({
    search: "",
    assigneeId: "all",
    priority: "all",
    status: "all",
    overdueOnly: false,
  });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [formOpen, setFormOpen] = useState(false);
  const [detailTaskId, setDetailTaskId] = useState<string | null>(null);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const { data: tasks = [], isLoading } = useTasks();
  const { data: empData } = useEmployees();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();

  const employees = empData?.data ?? [];
  const employeeMap: Record<string, string> = useMemo(
    () =>
      Object.fromEntries(
        employees.map((e) => [e.id, `${e.firstName} ${e.lastName}`]),
      ),
    [employees],
  );

  const today = new Date().toISOString().slice(0, 10);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (
        filters.search &&
        !task.title.toLowerCase().includes(filters.search.toLowerCase())
      )
        return false;
      if (
        filters.assigneeId !== "all" &&
        task.assigneeId !== filters.assigneeId
      )
        return false;
      if (filters.priority !== "all" && task.priority !== filters.priority)
        return false;
      if (filters.status !== "all" && task.status !== filters.status)
        return false;
      if (
        filters.overdueOnly &&
        (!task.dueDate || task.dueDate >= today || task.status === "done")
      )
        return false;
      return true;
    });
  }, [tasks, filters, today]);

  const detailTask = useMemo(
    () =>
      detailTaskId ? (tasks.find((t) => t.id === detailTaskId) ?? null) : null,
    [detailTaskId, tasks],
  );

  const overdueCount = useMemo(
    () =>
      tasks.filter((t) => t.dueDate && t.dueDate < today && t.status !== "done")
        .length,
    [tasks, today],
  );

  function handleBulkDelete() {
    const ids = Array.from(selectedIds);
    for (const id of ids) deleteTask.mutate(id);
    setSelectedIds(new Set());
    setBulkDeleteOpen(false);
    toast.success(
      t("tasks.bulkDeleteSuccess") || `Deleted ${ids.length} tasks`,
    );
  }

  function handleBulkStatus(status: TaskStatus) {
    const ids = Array.from(selectedIds);
    for (const id of ids) updateTask.mutate({ id, data: { status } });
    setSelectedIds(new Set());
    toast.success(
      t("tasks.bulkStatusSuccess") || `Updated ${ids.length} tasks`,
    );
  }

  function handleExport() {
    exportTasksToCSV(filteredTasks, employeeMap);
    toast.success(t("tasks.exportSuccess") || "Tasks exported to CSV");
  }

  return (
    <div data-ocid="tasks.page" className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="glass-topbar px-6 py-4 flex-shrink-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-xl font-display font-bold text-foreground leading-tight">
                {t("nav.tasks") || "Task Management"}
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                {filteredTasks.length} {t("tasks.total") || "tasks"}
                {overdueCount > 0 && (
                  <span className="ml-2 text-destructive font-medium">
                    · {overdueCount} {t("tasks.overdue") || "overdue"}
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-muted-foreground"
              onClick={handleExport}
              data-ocid="tasks.export_button"
            >
              <Download className="h-3.5 w-3.5" />
              {t("common.export") || "Export"}
            </Button>
            {isAdmin && (
              <Button
                size="sm"
                className="gap-1.5"
                onClick={() => {
                  setEditTask(null);
                  setFormOpen(true);
                }}
                data-ocid="tasks.add_button"
              >
                <Plus className="h-4 w-4" />
                {t("tasks.newTask") || "New Task"}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-border/50 bg-background flex-shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder={t("common.search") || "Search tasks…"}
              value={filters.search}
              onChange={(e) =>
                setFilters((f) => ({ ...f, search: e.target.value }))
              }
              className="pl-8 h-8 text-sm bg-muted/40"
              data-ocid="tasks.search_input"
            />
          </div>

          {/* Assignee filter */}
          <Select
            value={filters.assigneeId}
            onValueChange={(v) => setFilters((f) => ({ ...f, assigneeId: v }))}
          >
            <SelectTrigger
              className="h-8 text-xs w-36"
              data-ocid="tasks.filter.assignee"
            >
              <SelectValue placeholder={t("tasks.assignee") || "Assignee"} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {t("common.all") || "All Assignees"}
              </SelectItem>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.firstName} {e.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Priority filter */}
          <Select
            value={filters.priority}
            onValueChange={(v) => setFilters((f) => ({ ...f, priority: v }))}
          >
            <SelectTrigger
              className="h-8 text-xs w-28"
              data-ocid="tasks.filter.priority"
            >
              <SelectValue placeholder={t("tasks.priority") || "Priority"} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all") || "All"}</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>

          {/* Status filter */}
          <Select
            value={filters.status}
            onValueChange={(v) => setFilters((f) => ({ ...f, status: v }))}
          >
            <SelectTrigger
              className="h-8 text-xs w-32"
              data-ocid="tasks.filter.status"
            >
              <SelectValue placeholder={t("tasks.status") || "Status"} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all") || "All"}</SelectItem>
              <SelectItem value="todo">To Do</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>

          {/* Overdue toggle */}
          <label
            htmlFor="overdue-toggle"
            className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none"
          >
            <Checkbox
              id="overdue-toggle"
              checked={filters.overdueOnly}
              onCheckedChange={(v) =>
                setFilters((f) => ({ ...f, overdueOnly: !!v }))
              }
              data-ocid="tasks.filter.overdue"
              className="h-3.5 w-3.5"
            />
            {t("tasks.overdueOnly") || "Overdue only"}
          </label>

          <div className="ml-auto flex items-center gap-2">
            {/* Bulk actions */}
            {isAdmin && selectedIds.size > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5"
              >
                <Badge variant="secondary" className="text-xs">
                  {selectedIds.size} selected
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs gap-1"
                      data-ocid="tasks.bulk.dropdown"
                    >
                      <CheckSquare className="h-3 w-3" />
                      Bulk <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {(
                      ["todo", "in_progress", "review", "done"] as TaskStatus[]
                    ).map((s) => (
                      <DropdownMenuItem
                        key={s}
                        onClick={() => handleBulkStatus(s)}
                        data-ocid={`tasks.bulk.status.${s}`}
                      >
                        Mark as {s.replace("_", " ")}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => setBulkDeleteOpen(true)}
                      data-ocid="tasks.bulk.delete_button"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                      Delete selected
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </motion.div>
            )}

            {/* View toggle */}
            <Tabs
              value={viewMode}
              onValueChange={(v) => setViewMode(v as ViewMode)}
            >
              <TabsList className="h-7 bg-muted/50">
                <TabsTrigger
                  value="kanban"
                  className="h-5 px-2 text-xs gap-1"
                  data-ocid="tasks.view.kanban"
                >
                  <KanbanSquare className="h-3 w-3" />
                  {t("tasks.kanban") || "Kanban"}
                </TabsTrigger>
                <TabsTrigger
                  value="list"
                  className="h-5 px-2 text-xs gap-1"
                  data-ocid="tasks.view.list"
                >
                  <List className="h-3 w-3" />
                  {t("tasks.list") || "List"}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {isLoading ? (
          <div className="p-6">
            <LoadingSkeleton variant="card" rows={6} />
          </div>
        ) : viewMode === "kanban" ? (
          <KanbanBoard
            tasks={filteredTasks}
            employeeMap={employeeMap}
            isAdmin={isAdmin}
            currentUserId={currentUser?.id ?? ""}
            onTaskClick={(id) => setDetailTaskId(id)}
            onEditTask={(task) => {
              setEditTask(task);
              setFormOpen(true);
            }}
          />
        ) : (
          <TaskListView
            tasks={filteredTasks}
            employeeMap={employeeMap}
            isAdmin={isAdmin}
            currentUserId={currentUser?.id ?? ""}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            onTaskClick={(id) => setDetailTaskId(id)}
            onEditTask={(task) => {
              setEditTask(task);
              setFormOpen(true);
            }}
          />
        )}
      </div>

      {/* Modals */}
      <TaskFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditTask(null);
        }}
        editTask={editTask}
        employees={employees}
      />

      {detailTask && (
        <TaskDetailModal
          open={!!detailTaskId}
          onClose={() => setDetailTaskId(null)}
          task={detailTask}
          employeeMap={employeeMap}
          isAdmin={isAdmin}
          currentUserId={currentUser?.id ?? ""}
          onEdit={() => {
            setEditTask(detailTask);
            setFormOpen(true);
            setDetailTaskId(null);
          }}
        />
      )}

      <AlertDialog open={bulkDeleteOpen} onOpenChange={setBulkDeleteOpen}>
        <AlertDialogContent data-ocid="tasks.bulk_delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {selectedIds.size} tasks?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. All selected tasks will be
              permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="tasks.bulk_delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="tasks.bulk_delete.confirm_button"
            >
              Delete all
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
