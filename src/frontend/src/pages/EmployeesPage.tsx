import {
  useBenchEmployee,
  useBenchedEmployees,
  useDeleteEmployee,
  useDepartments,
  useEmployees,
  useRestoreEmployee,
  useUpdateEmployee,
} from "@/api/employee-api";
import { BulkImportModal } from "@/components/employees/BulkImportModal";
import { EmployeeCardGrid } from "@/components/employees/EmployeeCard";
import { EmployeeDetailDrawer } from "@/components/employees/EmployeeDetailDrawer";
import { EmployeeFiltersPanel } from "@/components/employees/EmployeeFilters";
import { EmployeeFormModal } from "@/components/employees/EmployeeFormModal";
import { EmployeeTable } from "@/components/employees/EmployeeTable";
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import type {
  BenchedEmployee,
  Employee,
  EmployeeFilters,
  EmploymentStatus,
} from "@/types";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  LayoutGrid,
  LayoutList,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  Users,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type ViewMode = "table" | "card";
type SortField = "name" | "joinDate" | "department";
type SortDir = "asc" | "desc";

// ─── Terminate (Bench) Confirmation Dialog ────────────────────────────────────

function TerminateDialog({
  employee,
  open,
  onClose,
  onConfirm,
  isPending,
}: {
  employee: Employee | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isPending: boolean;
}) {
  const [reason, setReason] = useState("");

  function handleConfirm() {
    onConfirm(reason.trim() || "No reason provided");
    setReason("");
  }

  function handleClose() {
    setReason("");
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-md"
        data-ocid="employees.terminate_dialog"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            Terminate Employee
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-1">
          <p className="text-sm text-muted-foreground">
            You are terminating{" "}
            <strong className="text-foreground">
              {employee?.firstName} {employee?.lastName}
            </strong>
            . Their data will be retained in a{" "}
            <span className="text-orange-400 font-semibold">benched</span> state
            for 3 months before permanent deletion.
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="terminate-reason">Reason for Termination</Label>
            <Textarea
              id="terminate-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Contract ended, restructuring, performance…"
              rows={3}
              className="resize-none"
              data-ocid="employees.terminate_dialog.reason_textarea"
            />
          </div>
          <div className="flex items-start gap-2 px-3 py-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400">
            <Clock className="h-4 w-4 mt-0.5 shrink-0" />
            <p className="text-xs">
              Data retention: 3 months from today. After that, the employee
              record will be permanently deleted.
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            data-ocid="employees.terminate_dialog.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isPending}
            className="bg-amber-600 hover:bg-amber-700 text-white"
            onClick={handleConfirm}
            data-ocid="employees.terminate_dialog.confirm_button"
          >
            {isPending ? "Terminating…" : "Terminate Employee"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Benched Employee Row ─────────────────────────────────────────────────────

function BenchedEmployeeRow({
  item,
  index,
  onRestore,
  onHardDelete,
}: {
  item: BenchedEmployee;
  index: number;
  onRestore: (item: BenchedEmployee) => void;
  onHardDelete: (item: BenchedEmployee) => void;
}) {
  const { employee: emp, bench } = item;
  const benchDate = bench.benchDate
    ? new Date(bench.benchDate).toLocaleDateString()
    : "—";

  const expiryDate = bench.benchDate
    ? (() => {
        const d = new Date(bench.benchDate);
        d.setMonth(d.getMonth() + 3);
        return d.toLocaleDateString();
      })()
    : "—";

  return (
    <div
      data-ocid={`employees.benched_row.${index}`}
      className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-xl border border-orange-500/20 bg-orange-500/5 hover:bg-orange-500/10 transition-smooth"
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-full bg-orange-500/15 flex items-center justify-center shrink-0">
          <span className="text-orange-400 text-sm font-semibold">
            {emp.firstName.charAt(0)}
          </span>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-foreground truncate">
              {emp.firstName} {emp.lastName}
            </p>
            <Badge
              variant="outline"
              className="text-xs border-orange-500/30 bg-orange-500/10 text-orange-400 shrink-0"
            >
              Benched
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {emp.designation} · {emp.department}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 text-xs">
        <div className="space-y-0.5">
          <p className="text-muted-foreground">Terminated</p>
          <p className="font-medium text-foreground">{benchDate}</p>
        </div>
        <div className="space-y-0.5">
          <p className="text-muted-foreground">Auto-delete</p>
          <p className="font-medium text-amber-400">{expiryDate}</p>
        </div>
        {bench.reason && (
          <div className="col-span-2 sm:max-w-48 space-y-0.5">
            <p className="text-muted-foreground">Reason</p>
            <p
              className="font-medium text-foreground truncate"
              title={bench.reason}
            >
              {bench.reason}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 sm:ml-2 shrink-0">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
          onClick={() => onRestore(item)}
          data-ocid={`employees.benched_restore_button.${index}`}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Restore
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={() => onHardDelete(item)}
          aria-label={`Permanently delete ${emp.firstName} ${emp.lastName}`}
          data-ocid={`employees.benched_delete_button.${index}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

// ─── Benched Employees Panel (admin only) ─────────────────────────────────────

function BenchedEmployeesPanel({
  employees,
  onRestore,
  onHardDelete,
}: {
  employees: BenchedEmployee[];
  onRestore: (item: BenchedEmployee) => void;
  onHardDelete: (item: BenchedEmployee) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="border border-orange-500/25 rounded-2xl overflow-hidden bg-orange-500/5">
        <CollapsibleTrigger
          asChild
          data-ocid="employees.benched_section_toggle"
        >
          <button
            type="button"
            className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-orange-500/10 transition-smooth text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-orange-500/15">
                <XCircle className="h-4 w-4 text-orange-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Benched Employees
                </p>
                <p className="text-xs text-muted-foreground">
                  Data retained for 3 months before auto-deletion
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Badge
                variant="outline"
                className="border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs"
              >
                {employees.length}
              </Badge>
              {open ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-4 pb-4 space-y-2">
            {employees.length === 0 ? (
              <p
                data-ocid="employees.benched_empty_state"
                className="text-xs text-muted-foreground text-center py-6"
              >
                No benched employees
              </p>
            ) : (
              employees.map((item, i) => (
                <BenchedEmployeeRow
                  key={item.employee.id}
                  item={item}
                  index={i + 1}
                  onRestore={onRestore}
                  onHardDelete={onHardDelete}
                />
              ))
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function EmployeesPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();

  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [filters, setFilters] = useState<EmployeeFilters>({});
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);

  // Triple-step delete state
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);
  const [deleteStep, setDeleteStep] = useState(0);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  // Terminate (bench) dialog state
  const [terminateTarget, setTerminateTarget] = useState<Employee | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkImport, setShowBulkImport] = useState(false);

  const { data, isLoading } = useEmployees(filters);
  const { data: departments } = useDepartments();
  const { data: benchedEmployees = [] } = useBenchedEmployees();
  const deleteEmployee = useDeleteEmployee();
  const benchEmployee = useBenchEmployee();
  const restoreEmployee = useRestoreEmployee();
  const updateEmployee = useUpdateEmployee();

  // Active employees (non-benched) from the main list
  const allEmployees = data?.data ?? [];
  // Apply client-side filtering for statuses the backend doesn't filter
  // (on_leave, terminated) and search/department when not already filtered server-side
  const activeEmployees = useMemo(() => {
    let list = allEmployees;
    // Status filter — applied client-side since backend only knows active/inactive
    if (filters.status) {
      list = list.filter((e) => e.status === filters.status);
    }
    // Client-side search fallback (name / email)
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (e) =>
          `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q),
      );
    }
    // Client-side department fallback
    if (filters.department) {
      list = list.filter((e) => e.department === filters.department);
    }
    return list;
  }, [allEmployees, filters]);
  // Benched employees come from dedicated hook (admin only)
  const benchedList = isAdmin ? benchedEmployees : [];

  const sorted = useMemo(() => {
    const list = [...activeEmployees];
    list.sort((a, b) => {
      let av = "";
      let bv = "";
      if (sortField === "name") {
        av = `${a.firstName} ${a.lastName}`;
        bv = `${b.firstName} ${b.lastName}`;
      }
      if (sortField === "joinDate") {
        av = a.joinDate;
        bv = b.joinDate;
      }
      if (sortField === "department") {
        av = a.department;
        bv = b.department;
      }
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
    return list;
  }, [activeEmployees, sortField, sortDir]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  function handleToggleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  function handleStatusToggle(emp: Employee) {
    if (!isAdmin) return;
    const next: EmploymentStatus =
      emp.status === "active" ? "inactive" : "active";
    updateEmployee.mutate(
      { id: emp.id, data: { status: next } },
      {
        onSuccess: () =>
          toast.success(`${emp.firstName} marked ${next.replace("_", " ")}`),
      },
    );
  }

  function openDeleteDialog(emp: Employee) {
    setDeleteTarget(emp);
    setDeleteStep(1);
    setDeleteConfirmText("");
  }

  function closeDeleteDialog() {
    setDeleteTarget(null);
    setDeleteStep(0);
    setDeleteConfirmText("");
  }

  function handleTerminate(emp: Employee) {
    setTerminateTarget(emp);
  }

  function confirmTerminate(reason: string) {
    if (!terminateTarget) return;
    benchEmployee.mutate(
      { id: terminateTarget.id, reason },
      {
        onSuccess: () => {
          toast.success(
            `${terminateTarget.firstName} ${terminateTarget.lastName} has been benched`,
          );
          setTerminateTarget(null);
        },
        onError: (e) =>
          toast.error(
            e instanceof Error ? e.message : "Failed to bench employee",
          ),
      },
    );
  }

  function handleRestoreBenched(item: BenchedEmployee) {
    restoreEmployee.mutate(item.employee.id, {
      onSuccess: () =>
        toast.success(
          `${item.employee.firstName} ${item.employee.lastName} restored to active`,
        ),
      onError: (e) =>
        toast.error(e instanceof Error ? e.message : "Failed to restore"),
    });
  }

  function handleHardDeleteBenched(item: BenchedEmployee) {
    openDeleteDialog(item.employee);
  }

  function handleExportCSV() {
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Status",
      "Join Date",
      "Salary",
    ];
    const rows = sorted.map((e) => [
      e.employeeId,
      `${e.firstName} ${e.lastName}`,
      e.email,
      e.phone,
      e.department,
      e.designation,
      e.status,
      e.joinDate,
      e.salary,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported to employees.csv");
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Page Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-card">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg accent-employee">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-display font-semibold text-foreground">
              {t("employees.title") || "Employees"}
            </h1>
            <p className="text-xs text-muted-foreground">
              {sorted.length} {t("employees.total") || "total employees"}
              {benchedList.length > 0 && isAdmin && (
                <span className="ml-2 text-orange-400">
                  · {benchedList.length} benched
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2 h-9"
            onClick={handleExportCSV}
            data-ocid="employees.export_button"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">
              {t("employees.export") || "Export CSV"}
            </span>
          </Button>
          {isAdmin && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 h-9"
                onClick={() => setShowBulkImport(true)}
                data-ocid="employees.import_button"
              >
                <Upload className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {t("employees.import") || "Import"}
                </span>
              </Button>
              <Button
                size="sm"
                className="gap-2 h-9"
                onClick={() => setShowAddModal(true)}
                data-ocid="employees.add_button"
              >
                <Plus className="h-4 w-4" />
                {t("employees.add") || "Add Employee"}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <EmployeeFiltersPanel
        filters={filters}
        onFiltersChange={(f) => {
          setFilters(f);
          setPage(1);
        }}
        departments={departments?.map((d) => d.name) ?? []}
        sortField={sortField}
        sortDir={sortDir}
        onToggleSort={handleToggleSort}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {/* Content */}
      <div className="flex-1 overflow-auto scrollbar-thin p-4 sm:p-6 space-y-5">
        {viewMode === "table" ? (
          <EmployeeTable
            employees={paginated}
            isLoading={isLoading}
            isAdmin={isAdmin ?? false}
            onRowClick={setSelectedEmployee}
            onEdit={(e) => setEditEmployee(e)}
            onDelete={openDeleteDialog}
            onStatusToggle={handleStatusToggle}
            onTerminate={isAdmin ? handleTerminate : undefined}
            sortField={sortField}
            sortDir={sortDir}
            onToggleSort={handleToggleSort}
          />
        ) : (
          <EmployeeCardGrid
            employees={paginated}
            isLoading={isLoading}
            isAdmin={isAdmin ?? false}
            onCardClick={setSelectedEmployee}
            onEdit={(e) => setEditEmployee(e)}
            onDelete={openDeleteDialog}
            onStatusToggle={handleStatusToggle}
            onTerminate={isAdmin ? handleTerminate : undefined}
          />
        )}

        {/* Pagination */}
        {!isLoading && sorted.length > 0 && (
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Rows per page:</span>
              <Select
                value={String(pageSize)}
                onValueChange={(v) => {
                  setPageSize(Number(v));
                  setPage(1);
                }}
              >
                <SelectTrigger
                  className="h-8 w-16"
                  data-ocid="employees.pagesize_select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[10, 25, 50].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span>
                {(page - 1) * pageSize + 1}–
                {Math.min(page * pageSize, sorted.length)} of {sorted.length}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                data-ocid="employees.pagination_prev"
              >
                ‹ Prev
              </Button>
              <span className="px-3 text-sm text-muted-foreground">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                data-ocid="employees.pagination_next"
              >
                Next ›
              </Button>
            </div>
          </div>
        )}

        {/* Benched Employees Panel — admin only */}
        {isAdmin && (
          <BenchedEmployeesPanel
            employees={benchedList}
            onRestore={handleRestoreBenched}
            onHardDelete={handleHardDeleteBenched}
          />
        )}
      </div>

      {/* Modals & Drawers */}
      {showAddModal && (
        <EmployeeFormModal
          open={showAddModal}
          onClose={() => setShowAddModal(false)}
          departments={departments?.map((d) => d.name) ?? []}
        />
      )}
      {editEmployee && (
        <EmployeeFormModal
          open={!!editEmployee}
          employee={editEmployee}
          onClose={() => setEditEmployee(null)}
          departments={departments?.map((d) => d.name) ?? []}
        />
      )}
      {selectedEmployee && (
        <EmployeeDetailDrawer
          employee={selectedEmployee}
          open={!!selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          isAdmin={isAdmin ?? false}
          onEdit={
            isAdmin
              ? (e) => {
                  setSelectedEmployee(null);
                  setEditEmployee(e);
                }
              : undefined
          }
        />
      )}
      {showBulkImport && (
        <BulkImportModal
          open={showBulkImport}
          onClose={() => setShowBulkImport(false)}
          departments={departments?.map((d) => d.name) ?? []}
        />
      )}

      {/* Terminate (Bench) Dialog */}
      <TerminateDialog
        employee={terminateTarget}
        open={!!terminateTarget}
        onClose={() => setTerminateTarget(null)}
        onConfirm={confirmTerminate}
        isPending={benchEmployee.isPending}
      />

      {/* Triple-Step Delete Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && closeDeleteDialog()}
      >
        <AlertDialogContent data-ocid="employees.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {deleteStep === 1 && "Delete Employee — Step 1 of 3"}
              {deleteStep === 2 && "Confirm by typing the name — Step 2 of 3"}
              {deleteStep === 3 && "Final confirmation — Step 3 of 3"}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                {deleteStep === 1 && (
                  <p>
                    This will permanently remove{" "}
                    <strong>
                      {deleteTarget?.firstName} {deleteTarget?.lastName}
                    </strong>{" "}
                    ({deleteTarget?.employeeId}). All records will be
                    irrecoverably deleted. This action cannot be undone.
                  </p>
                )}
                {deleteStep === 2 && (
                  <div className="space-y-3">
                    <p>
                      Type{" "}
                      <strong className="text-foreground">
                        {deleteTarget?.firstName} {deleteTarget?.lastName}
                      </strong>{" "}
                      to confirm.
                    </p>
                    <input
                      type="text"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      placeholder="Type full name here…"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      data-ocid="employees.delete_dialog.name_input"
                    />
                  </div>
                )}
                {deleteStep === 3 && (
                  <p className="text-destructive font-medium">
                    This action cannot be undone. Click &ldquo;Delete
                    permanently&rdquo; to confirm.
                  </p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={closeDeleteDialog}
              data-ocid="employees.delete_dialog.cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            {deleteStep === 1 && (
              <AlertDialogAction
                onClick={() => setDeleteStep(2)}
                className="bg-amber-600 hover:bg-amber-700 text-white"
                data-ocid="employees.delete_dialog.step1_button"
              >
                Continue
              </AlertDialogAction>
            )}
            {deleteStep === 2 && (
              <AlertDialogAction
                onClick={() => setDeleteStep(3)}
                disabled={
                  deleteConfirmText.trim().toLowerCase() !==
                  `${deleteTarget?.firstName} ${deleteTarget?.lastName}`.toLowerCase()
                }
                className="bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40"
                data-ocid="employees.delete_dialog.step2_button"
              >
                I understand, proceed
              </AlertDialogAction>
            )}
            {deleteStep === 3 && (
              <AlertDialogAction
                onClick={() => {
                  if (!deleteTarget) return;
                  deleteEmployee.mutate(deleteTarget.id, {
                    onSuccess: () => {
                      toast.success(
                        `${deleteTarget.firstName} ${deleteTarget.lastName} permanently deleted`,
                      );
                      closeDeleteDialog();
                    },
                  });
                }}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-ocid="employees.delete_dialog.confirm_button"
              >
                Delete permanently
              </AlertDialogAction>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
