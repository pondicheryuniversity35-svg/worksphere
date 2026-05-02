import {
  useCreateDepartment,
  useDeleteDepartment,
  useListDepartments,
  useUpdateDepartment,
} from "@/api/department-api";
import type { Department } from "@/api/department-api";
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface DeptFormData {
  name: string;
  description: string;
}

interface DeptFormModalProps {
  open: boolean;
  onClose: () => void;
  dept?: Department;
}

function DeptFormModal({ open, onClose, dept }: DeptFormModalProps) {
  const isEdit = !!dept;
  const create = useCreateDepartment();
  const update = useUpdateDepartment();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DeptFormData>({
    defaultValues: {
      name: dept?.name ?? "",
      description: dept?.description ?? "",
    },
  });

  function onSubmit(data: DeptFormData) {
    const input = {
      name: data.name.trim(),
      description: data.description.trim() || undefined,
    };
    if (isEdit && dept) {
      update.mutate(
        { id: dept.id, input },
        {
          onSuccess: () => {
            toast.success("Department updated");
            reset();
            onClose();
          },
          onError: (e) =>
            toast.error(e instanceof Error ? e.message : "Failed to update"),
        },
      );
    } else {
      create.mutate(input, {
        onSuccess: () => {
          toast.success("Department created");
          reset();
          onClose();
        },
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Failed to create"),
      });
    }
  }

  const isPending = create.isPending || update.isPending;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          reset();
          onClose();
        }
      }}
    >
      <DialogContent className="max-w-md" data-ocid="departments.form_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {isEdit ? "Edit Department" : "New Department"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-1">
          <div className="space-y-1.5">
            <Label htmlFor="dept-name">Department Name *</Label>
            <Input
              id="dept-name"
              {...register("name", { required: "Name is required" })}
              placeholder="e.g. Engineering"
              className={cn(errors.name && "border-destructive")}
              data-ocid="departments.form.name_input"
            />
            {errors.name && (
              <p
                className="text-xs text-destructive"
                data-ocid="departments.form.name_field_error"
              >
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dept-desc">Description</Label>
            <Textarea
              id="dept-desc"
              {...register("description")}
              placeholder="Optional — briefly describe this department"
              rows={3}
              className="resize-none"
              data-ocid="departments.form.description_textarea"
            />
          </div>
          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reset();
                onClose();
              }}
              data-ocid="departments.form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="departments.form.submit_button"
            >
              {isPending
                ? "Saving…"
                : isEdit
                  ? "Save Changes"
                  : "Create Department"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function DepartmentSettings() {
  const { data: departments, isLoading } = useListDepartments();
  const deleteDept = useDeleteDepartment();

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Department | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Department | undefined>();
  // Triple-step: 0=closed 1=warning 2=type-confirm 3=final
  const [deleteStep, setDeleteStep] = useState(0);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  function openCreate() {
    setEditTarget(undefined);
    setFormOpen(true);
  }

  function openEdit(d: Department) {
    setEditTarget(d);
    setFormOpen(true);
  }

  function openDeleteDialog(d: Department) {
    setDeleteTarget(d);
    setDeleteStep(1);
    setDeleteConfirmText("");
  }

  function closeDeleteDialog() {
    setDeleteTarget(undefined);
    setDeleteStep(0);
    setDeleteConfirmText("");
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteDept.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success(`"${deleteTarget.name}" deleted`);
        closeDeleteDialog();
      },
      onError: (e) =>
        toast.error(e instanceof Error ? e.message : "Failed to delete"),
    });
  }

  return (
    <div data-ocid="departments.section" className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-display font-semibold text-foreground">
            Departments
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage company departments and team structure
          </p>
        </div>
        <Button
          size="sm"
          className="gap-2 glow-primary"
          onClick={openCreate}
          data-ocid="departments.add_button"
        >
          <Plus className="h-4 w-4" />
          New Department
        </Button>
      </div>

      {/* Department list */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : !departments?.length ? (
          <div
            data-ocid="departments.empty_state"
            className="flex flex-col items-center justify-center py-16 gap-3 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
              <Building2 className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-foreground">No departments yet</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Create your first department to organise your workforce.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="gap-2 mt-1"
              onClick={openCreate}
              data-ocid="departments.empty_add_button"
            >
              <Plus className="h-4 w-4" />
              New Department
            </Button>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="px-5 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Department
                </th>
                <th className="px-5 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell">
                  Description
                </th>
                <th className="px-5 py-3 text-right font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {departments.map((dept, idx) => (
                  <motion.tr
                    key={String(dept.id)}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-smooth"
                    data-ocid={`departments.item.${idx + 1}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">
                          {dept.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground max-w-xs hidden sm:table-cell">
                      <span className="truncate block">
                        {dept.description ?? (
                          <span className="italic text-muted-foreground/50">
                            No description
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                          onClick={() => openEdit(dept)}
                          aria-label={`Edit ${dept.name}`}
                          data-ocid={`departments.edit_button.${idx + 1}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                          onClick={() => openDeleteDialog(dept)}
                          aria-label={`Delete ${dept.name}`}
                          data-ocid={`departments.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {departments && departments.length > 0 && (
        <p className="text-xs text-muted-foreground">
          <Badge variant="outline" className="text-xs mr-2">
            {departments.length}
          </Badge>
          department{departments.length !== 1 ? "s" : ""} total
        </p>
      )}

      {/* Create / Edit modal */}
      <DeptFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        dept={editTarget}
      />

      {/* Triple-Step Delete Dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && closeDeleteDialog()}
      >
        <AlertDialogContent data-ocid="departments.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {deleteStep === 1 && "Delete Department \u2014 Step 1 of 3"}
              {deleteStep === 2 &&
                "Confirm by typing the name \u2014 Step 2 of 3"}
              {deleteStep === 3 && "Final confirmation \u2014 Step 3 of 3"}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                {deleteStep === 1 && (
                  <p>
                    Are you sure you want to delete{" "}
                    <strong>&ldquo;{deleteTarget?.name}&rdquo;</strong>?
                    Employees assigned here will become unassigned. This action
                    cannot be undone.
                  </p>
                )}
                {deleteStep === 2 && (
                  <div className="space-y-3">
                    <p>
                      Type{" "}
                      <strong className="text-foreground">
                        {deleteTarget?.name}
                      </strong>{" "}
                      to confirm.
                    </p>
                    <input
                      type="text"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      placeholder="Type department name here\u2026"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      data-ocid="departments.delete_dialog.name_input"
                    />
                  </div>
                )}
                {deleteStep === 3 && (
                  <p className="text-destructive font-medium">
                    This action is irreversible. Click &ldquo;Confirm
                    Deletion&rdquo; to permanently delete this department.
                  </p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={closeDeleteDialog}
              data-ocid="departments.delete_cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            {deleteStep === 1 && (
              <AlertDialogAction
                onClick={() => setDeleteStep(2)}
                className="bg-amber-600 hover:bg-amber-700 text-white"
                data-ocid="departments.delete_dialog.step1_button"
              >
                Continue
              </AlertDialogAction>
            )}
            {deleteStep === 2 && (
              <AlertDialogAction
                onClick={() => setDeleteStep(3)}
                disabled={
                  deleteConfirmText.trim().toLowerCase() !==
                  (deleteTarget?.name ?? "").toLowerCase()
                }
                className="bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40"
                data-ocid="departments.delete_dialog.step2_button"
              >
                I understand, proceed
              </AlertDialogAction>
            )}
            {deleteStep === 3 && (
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-ocid="departments.delete_confirm_button"
              >
                Confirm Deletion
              </AlertDialogAction>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
