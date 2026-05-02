import { useCreateDepartment, useListDepartments } from "@/api/department-api";
import type { DepartmentInput } from "@/api/department-api";
import {
  useBenchedEmployees,
  useEmployees,
  useUpdateEmployee,
} from "@/api/employee-api";
import {
  useAssignViewerDepartment,
  useListViewerAccounts,
} from "@/api/viewer-department-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useCurrentUser, useIsAdmin } from "@/store/auth-store";
import type { Department, Employee, ViewerInfo } from "@/types";
import {
  AlertCircle,
  Briefcase,
  Building2,
  Clock,
  Mail,
  Plus,
  Shield,
  UserCircle2,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

// ─── Inline Dept Creation Modal ───────────────────────────────────────────────

interface DeptFormData {
  name: string;
  description: string;
}

// ─── Viewer Profile Card (viewer-only view) ────────────────────────────────────

function ViewerProfileCard() {
  const currentUser = useCurrentUser();
  const { data: departments = [] } = useListDepartments();
  const { data: employeesPage } = useEmployees();
  const { data: benchedList = [] } = useBenchedEmployees();
  const employees = employeesPage?.data ?? [];

  const dept = currentUser?.department
    ? departments.find((d) => String(d.id) === currentUser.department)
    : null;

  // Check if this viewer's corresponding employee record is benched
  const myEmployee = employees.find(
    (e) => e.email?.toLowerCase() === currentUser?.email?.toLowerCase(),
  );
  const isBenched = myEmployee
    ? benchedList.some((b) => b.employee.id === myEmployee.id)
    : false;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        <Card
          data-ocid="departments.viewer_profile_card"
          className="glass-card border-border/60 overflow-hidden"
        >
          <div className="h-24 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20" />
          <CardContent className="-mt-10 flex flex-col items-center gap-4 pb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border-4 border-card flex items-center justify-center shadow-lg">
              <span className="text-2xl font-display font-bold text-primary">
                {currentUser?.name?.charAt(0).toUpperCase() ?? "?"}
              </span>
            </div>
            <div className="text-center">
              <h2 className="font-display font-semibold text-xl text-foreground">
                {currentUser?.name}
              </h2>
              <p className="text-muted-foreground text-sm mt-0.5">
                {currentUser?.email}
              </p>
            </div>

            {isBenched && (
              <div
                data-ocid="departments.viewer_benched_notice"
                className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400"
              >
                <Clock className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold">
                    Your account is currently benched
                  </p>
                  <p className="text-xs opacity-75 mt-0.5">
                    Your records will be retained for 3 months. Contact your
                    admin for details.
                  </p>
                </div>
              </div>
            )}

            <div className="w-full space-y-2.5 mt-1">
              <ProfileRow
                icon={<Mail className="w-4 h-4" />}
                label="Email"
                value={currentUser?.email ?? "—"}
              />
              <ProfileRow
                icon={<Building2 className="w-4 h-4" />}
                label="Department"
                value={dept?.name ?? "Not assigned"}
              />
              <ProfileRow
                icon={<Shield className="w-4 h-4" />}
                label="Role"
                value={
                  <Badge
                    variant="outline"
                    className="text-xs capitalize border-secondary/30 bg-secondary/10 text-secondary"
                  >
                    {currentUser?.role ?? "viewer"}
                  </Badge>
                }
              />
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Contact your admin to update your information.
        </p>
      </motion.div>
    </div>
  );
}

function ProfileRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/40">
      <div className="text-muted-foreground shrink-0">{icon}</div>
      <span className="text-xs text-muted-foreground w-20 shrink-0">
        {label}
      </span>
      <div className="text-sm font-medium text-foreground min-w-0 truncate">
        {value}
      </div>
    </div>
  );
}

// ─── Employee Row (inline dept reassign) ──────────────────────────────────────

function EmployeeRow({
  employee,
  departments,
  index,
}: {
  employee: Employee;
  departments: Department[];
  index: number;
}) {
  const updateEmployee = useUpdateEmployee();

  const handleReassign = (deptName: string) => {
    updateEmployee.mutate(
      { id: employee.id, data: { department: deptName } },
      {
        onSuccess: () =>
          toast.success(
            `${employee.firstName} ${employee.lastName} moved to ${deptName || "Unassigned"}`,
          ),
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Failed to update"),
      },
    );
  };

  const statusColors: Record<string, string> = {
    active: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    inactive: "text-muted-foreground bg-muted/30 border-border/40",
    on_leave: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    terminated: "text-destructive bg-destructive/10 border-destructive/20",
  };

  return (
    <div
      data-ocid={`departments.employee_row.${index}`}
      className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/40 bg-muted/10 hover:bg-muted/20 transition-smooth"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
          <span className="text-primary text-xs font-semibold">
            {employee.firstName.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">
            {employee.firstName} {employee.lastName}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {employee.designation || "—"}
          </p>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-2">
        <Badge
          variant="outline"
          className={cn(
            "text-xs capitalize hidden sm:flex",
            statusColors[employee.status] ?? statusColors.inactive,
          )}
        >
          {employee.status.replace("_", " ")}
        </Badge>
        <Select
          value={employee.department}
          onValueChange={handleReassign}
          disabled={updateEmployee.isPending}
        >
          <SelectTrigger
            data-ocid={`departments.reassign_emp_select.${index}`}
            className="h-7 text-xs w-36 bg-muted/30"
          >
            <SelectValue placeholder="Move to dept…" />
          </SelectTrigger>
          <SelectContent className="glass-card border-border/60">
            {departments.map((d) => (
              <SelectItem key={String(d.id)} value={d.name}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// ─── Viewer Member Row ────────────────────────────────────────────────────────

function DeptMemberRow({
  viewer,
  departments,
  index,
}: {
  viewer: ViewerInfo;
  departments: Department[];
  index: number;
}) {
  const assign = useAssignViewerDepartment();
  const currentDeptName = viewer.department
    ? (departments.find((d) => String(d.id) === viewer.department)?.name ??
      viewer.department)
    : "None";

  const handleAssign = (deptId: string) => {
    const dept = departments.find((d) => String(d.id) === deptId);
    assign.mutate(
      { viewerId: viewer.id, department: deptId || null },
      {
        onSuccess: () =>
          toast.success(`${viewer.name} assigned to ${dept?.name ?? deptId}`),
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Failed to assign"),
      },
    );
  };

  return (
    <div
      data-ocid={`departments.member_row.${index}`}
      className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-border/40 bg-muted/20 hover:bg-muted/30 transition-smooth"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
          <span className="text-secondary text-xs font-semibold">
            {viewer.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{viewer.name}</p>
          <p className="text-xs text-muted-foreground truncate">
            {viewer.email}
          </p>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-2">
        <span className="text-xs text-muted-foreground hidden sm:block">
          {currentDeptName}
        </span>
        <Select value={viewer.department ?? ""} onValueChange={handleAssign}>
          <SelectTrigger
            data-ocid={`departments.assign_dept_select.${index}`}
            className="h-7 text-xs w-36 bg-muted/30"
          >
            <SelectValue placeholder="Assign dept…" />
          </SelectTrigger>
          <SelectContent className="glass-card border-border/60">
            {departments.map((d) => (
              <SelectItem key={String(d.id)} value={String(d.id)}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// ─── Department Card ──────────────────────────────────────────────────────────

function DepartmentCard({
  dept,
  viewers,
  employees,
  allDepts,
  index,
}: {
  dept: Department;
  viewers: ViewerInfo[];
  employees: Employee[];
  allDepts: Department[];
  index: number;
}) {
  const deptViewers = viewers.filter((v) => v.department === String(dept.id));
  const deptEmployees = employees.filter(
    (e) =>
      e.department?.trim().toLowerCase() === dept.name.trim().toLowerCase(),
  );
  const totalCount = deptEmployees.length + deptViewers.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
    >
      <Card
        data-ocid={`departments.dept_card.${index + 1}`}
        className="glass-card border-border/60 hover:border-primary/30 transition-smooth"
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <CardTitle className="text-base font-semibold font-display truncate">
                  {dept.name}
                </CardTitle>
                {dept.description && (
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {dept.description}
                  </p>
                )}
              </div>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 text-xs border-primary/20 bg-primary/5 text-primary gap-1"
            >
              <Users className="w-3 h-3" />
              {totalCount}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Employees sub-section */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 mb-2">
              <Briefcase className="w-3.5 h-3.5 text-primary/70" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Employees ({deptEmployees.length})
              </span>
            </div>
            {deptEmployees.length === 0 ? (
              <p
                data-ocid={`departments.dept_no_employees.${index + 1}`}
                className="text-xs text-muted-foreground py-2 text-center bg-muted/10 rounded-lg border border-dashed border-border/40"
              >
                No employees in this department
              </p>
            ) : (
              <div className="space-y-1.5">
                {deptEmployees.map((emp, ei) => (
                  <EmployeeRow
                    key={emp.id}
                    employee={emp}
                    departments={allDepts}
                    index={ei + 1}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Team Members (Viewers) sub-section */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 mb-2">
              <UserCircle2 className="w-3.5 h-3.5 text-secondary/70" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Team Members ({deptViewers.length})
              </span>
            </div>
            {deptViewers.length === 0 ? (
              <p
                data-ocid={`departments.dept_empty.${index + 1}`}
                className="text-xs text-muted-foreground py-2 text-center bg-muted/10 rounded-lg border border-dashed border-border/40"
              >
                No viewers assigned yet
              </p>
            ) : (
              <div className="space-y-1.5">
                {deptViewers.map((v, vi) => (
                  <DeptMemberRow
                    key={v.id}
                    viewer={v}
                    departments={allDepts}
                    index={vi + 1}
                  />
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── New Department Form (inline modal) ───────────────────────────────────────

function NewDeptForm({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const create = useCreateDepartment();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DeptFormData>({
    defaultValues: { name: "", description: "" },
  });

  function onSubmit(data: DeptFormData) {
    const input: DepartmentInput = {
      name: data.name.trim(),
      description: data.description.trim() || undefined,
    };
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
      <DialogContent
        className="max-w-md"
        data-ocid="departments.new_dept_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">New Department</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-1">
          <div className="space-y-1.5">
            <Label htmlFor="new-dept-name">Department Name *</Label>
            <Input
              id="new-dept-name"
              {...register("name", { required: "Name is required" })}
              placeholder="e.g. Engineering"
              className={cn(errors.name && "border-destructive")}
              data-ocid="departments.new_dept.name_input"
            />
            {errors.name && (
              <p
                className="text-xs text-destructive"
                data-ocid="departments.new_dept.name_field_error"
              >
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="new-dept-desc">Description</Label>
            <Textarea
              id="new-dept-desc"
              {...register("description")}
              placeholder="Optional — briefly describe this department"
              rows={3}
              className="resize-none"
              data-ocid="departments.new_dept.description_textarea"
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
              data-ocid="departments.new_dept.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={create.isPending}
              data-ocid="departments.new_dept.submit_button"
            >
              {create.isPending ? "Creating…" : "Create Department"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Admin View ───────────────────────────────────────────────────────────────

function AdminDepartmentsView() {
  const { data: departments = [], isLoading: deptsLoading } =
    useListDepartments();
  const { data: viewers = [], isLoading: viewersLoading } =
    useListViewerAccounts();
  const { data: employeesPage, isLoading: empLoading } = useEmployees();
  const employees = employeesPage?.data ?? [];

  const [newDeptOpen, setNewDeptOpen] = useState(false);

  const isLoading = deptsLoading || viewersLoading || empLoading;

  // Employees not in any known department
  const deptNames = new Set(departments.map((d) => d.name));
  const unassignedEmployees = employees.filter(
    (e) => !e.department || !deptNames.has(e.department),
  );
  const unassignedViewers = viewers.filter((v) => !v.department);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-semibold text-2xl text-foreground">
            Departments
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Organise employees and team members across departments.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant="outline"
            className="border-border/50 gap-1.5 text-sm font-medium"
          >
            <Building2 className="w-3.5 h-3.5" />
            {departments.length} dept{departments.length !== 1 ? "s" : ""}
          </Badge>
          <Badge
            variant="outline"
            className="border-border/50 gap-1.5 text-sm font-medium"
          >
            <Briefcase className="w-3.5 h-3.5" />
            {employees.length} emp{employees.length !== 1 ? "s" : ""}
          </Badge>
          <Button
            size="sm"
            className="gap-1.5 glow-primary"
            onClick={() => setNewDeptOpen(true)}
            data-ocid="departments.new_dept_button"
          >
            <Plus className="w-4 h-4" />
            New Department
          </Button>
        </div>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div
          data-ocid="departments.loading_state"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {[1, 2, 3].map((n) => (
            <Card key={n} className="glass-card border-border/50">
              <CardHeader>
                <Skeleton className="h-5 w-32" />
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && departments.length === 0 && (
        <Card
          data-ocid="departments.empty_state"
          className="glass-card border-border/60"
        >
          <CardContent className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
              <Building2 className="w-8 h-8 text-muted-foreground opacity-50" />
            </div>
            <div className="text-center">
              <h3 className="font-display font-semibold text-foreground mb-1">
                No departments yet
              </h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Create your first department to organise your workforce.
              </p>
            </div>
            <Button
              size="sm"
              className="gap-1.5 mt-1"
              onClick={() => setNewDeptOpen(true)}
              data-ocid="departments.empty_new_dept_button"
            >
              <Plus className="w-4 h-4" />
              Create First Department
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Departments grid */}
      {!isLoading && departments.length > 0 && (
        <AnimatePresence>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {departments.map((dept, i) => (
              <DepartmentCard
                key={String(dept.id)}
                dept={dept}
                viewers={viewers}
                employees={employees}
                allDepts={departments}
                index={i}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* Unassigned Employees */}
      {!isLoading && unassignedEmployees.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card
            data-ocid="departments.unassigned_employees_section"
            className="glass-card border-amber-500/25"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold font-display flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Unassigned Employees ({unassignedEmployees.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-3">
                These employees are not assigned to any department. Use the
                dropdown on each row to assign them.
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {unassignedEmployees.map((emp, i) => (
                  <EmployeeRow
                    key={emp.id}
                    employee={emp}
                    departments={departments}
                    index={200 + i + 1}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Unassigned Viewers */}
      {!isLoading && unassignedViewers.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <Card
            data-ocid="departments.unassigned_section"
            className="glass-card border-border/60 border-violet-500/20"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold font-display flex items-center gap-2">
                <UserCircle2 className="w-4 h-4 text-violet-400" />
                Unassigned Viewers ({unassignedViewers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground mb-3">
                These viewers are not assigned to any department yet.
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {unassignedViewers.map((v, i) => (
                  <DeptMemberRow
                    key={v.id}
                    viewer={v}
                    departments={departments}
                    index={100 + i + 1}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* New Department Modal */}
      <NewDeptForm open={newDeptOpen} onClose={() => setNewDeptOpen(false)} />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function DepartmentsPage() {
  const isAdmin = useIsAdmin();

  return (
    <main
      data-ocid="departments.page"
      className="flex-1 overflow-y-auto p-6 bg-background"
    >
      {isAdmin ? <AdminDepartmentsView /> : <ViewerProfileCard />}
    </main>
  );
}
