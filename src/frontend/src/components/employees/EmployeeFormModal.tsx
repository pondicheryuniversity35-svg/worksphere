import { useCreateEmployee, useUpdateEmployee } from "@/api/employee-api";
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
import type {
  Employee,
  EmploymentStatus,
  EmploymentType,
  Gender,
} from "@/types";
import { Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface EmployeeFormModalProps {
  open: boolean;
  onClose: () => void;
  employee?: Employee;
  departments: string[];
}

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employmentType: EmploymentType;
  status: EmploymentStatus;
  gender: Gender;
  dateOfBirth: string;
  joinDate: string;
  salary: string;
  address: string;
};

export function EmployeeFormModal({
  open,
  onClose,
  employee,
  departments,
}: EmployeeFormModalProps) {
  const { t } = useTranslation();
  const isEdit = !!employee;
  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    employee?.avatar ?? null,
  );
  const fileRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      firstName: employee?.firstName ?? "",
      lastName: employee?.lastName ?? "",
      email: employee?.email ?? "",
      phone: employee?.phone ?? "",
      department: employee?.department ?? "",
      designation: employee?.designation ?? "",
      employmentType: employee?.employmentType ?? "full_time",
      status: employee?.status ?? "active",
      gender: employee?.gender ?? "prefer_not_to_say",
      dateOfBirth: employee?.dateOfBirth ?? "",
      joinDate: employee?.joinDate ?? "",
      salary: employee?.salary ? String(employee.salary) : "",
      address: employee?.address ?? "",
    },
  });

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function onSubmit(data: FormData) {
    const payload: Partial<Employee> = {
      ...employee,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      designation: data.designation,
      employmentType: data.employmentType,
      status: data.status,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth,
      joinDate: data.joinDate,
      salary: data.salary ? Number(data.salary) : undefined,
      address: data.address,
      avatar: avatarPreview ?? undefined,
      skills: employee?.skills ?? [],
    };

    if (isEdit && employee) {
      updateEmployee.mutate(
        { id: employee.id, data: payload },
        {
          onSuccess: () => {
            toast.success("Employee updated successfully");
            onClose();
          },
          onError: (err) =>
            toast.error(
              err instanceof Error ? err.message : "Failed to update employee",
            ),
        },
      );
    } else {
      createEmployee.mutate(payload, {
        onSuccess: () => {
          toast.success("Employee added successfully");
          onClose();
        },
        onError: (err) =>
          toast.error(
            err instanceof Error ? err.message : "Failed to add employee",
          ),
      });
    }
  }

  const isPending = createEmployee.isPending || updateEmployee.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-thin"
        data-ocid="employees.form_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            {isEdit
              ? t("employees.edit") || "Edit Employee"
              : t("employees.add") || "Add New Employee"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 py-2">
          {/* Avatar Upload */}
          <div className="flex items-center gap-4">
            <div
              className="relative h-20 w-20 rounded-full border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer overflow-hidden flex items-center justify-center bg-muted/30"
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
            >
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Upload className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Profile Photo
              </p>
              <p className="text-xs text-muted-foreground">
                Upload JPG/PNG, max 2MB
              </p>
              {avatarPreview && (
                <button
                  type="button"
                  onClick={() => setAvatarPreview(null)}
                  className="text-xs text-destructive mt-1 hover:underline"
                >
                  Remove photo
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
              data-ocid="employees.form.avatar_upload"
            />
          </div>

          {/* Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                {...register("firstName", { required: true })}
                className={cn(errors.firstName && "border-destructive")}
                data-ocid="employees.form.firstname_input"
              />
              {errors.firstName && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="employees.form.firstname_field_error"
                >
                  Required
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                {...register("lastName", { required: true })}
                className={cn(errors.lastName && "border-destructive")}
                data-ocid="employees.form.lastname_input"
              />
              {errors.lastName && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="employees.form.lastname_field_error"
                >
                  Required
                </p>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register("email", { required: true })}
                className={cn(errors.email && "border-destructive")}
                data-ocid="employees.form.email_input"
              />
              {errors.email && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="employees.form.email_field_error"
                >
                  Required
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                {...register("phone")}
                data-ocid="employees.form.phone_input"
              />
            </div>
          </div>

          {/* Department & Designation */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Department *</Label>
              <Select
                value={watch("department")}
                onValueChange={(v) => setValue("department", v)}
              >
                <SelectTrigger
                  data-ocid="employees.form.department_select"
                  className={cn(errors.department && "border-destructive")}
                >
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="designation">Designation *</Label>
              <Input
                id="designation"
                {...register("designation", { required: true })}
                className={cn(errors.designation && "border-destructive")}
                data-ocid="employees.form.designation_input"
              />
            </div>
          </div>

          {/* Employment Details */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label>Employment Type</Label>
              <Select
                value={watch("employmentType")}
                onValueChange={(v) =>
                  setValue("employmentType", v as EmploymentType)
                }
              >
                <SelectTrigger data-ocid="employees.form.emptype_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full_time">Full Time</SelectItem>
                  <SelectItem value="part_time">Part Time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="intern">Intern</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={watch("status")}
                onValueChange={(v) => setValue("status", v as EmploymentStatus)}
              >
                <SelectTrigger data-ocid="employees.form.status_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="on_leave">On Leave</SelectItem>
                  <SelectItem value="terminated">Terminated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Gender</Label>
              <Select
                value={watch("gender")}
                onValueChange={(v) => setValue("gender", v as Gender)}
              >
                <SelectTrigger data-ocid="employees.form.gender_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer_not_to_say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Dates & Salary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="joinDate">Hire Date *</Label>
              <Input
                id="joinDate"
                type="date"
                {...register("joinDate", { required: true })}
                className={cn(errors.joinDate && "border-destructive")}
                data-ocid="employees.form.joindate_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                {...register("dateOfBirth")}
                data-ocid="employees.form.dob_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="salary">Monthly Salary (₹)</Label>
              <Input
                id="salary"
                type="text"
                inputMode="numeric"
                placeholder="e.g. 50000"
                {...register("salary")}
                data-ocid="employees.form.salary_input"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-1.5">
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              rows={2}
              {...register("address")}
              className="resize-none"
              data-ocid="employees.form.address_textarea"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="employees.form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="employees.form.submit_button"
            >
              {isPending ? "Saving…" : isEdit ? "Save Changes" : "Add Employee"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
