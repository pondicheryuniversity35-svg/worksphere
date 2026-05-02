import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Employee, EmploymentStatus } from "@/types";
import {
  Briefcase,
  Calendar,
  DollarSign,
  Edit2,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";

const STATUS_CONFIG: Record<
  EmploymentStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  },
  inactive: {
    label: "Inactive",
    className: "bg-border/60 text-muted-foreground border-border",
  },
  on_leave: {
    label: "On Leave",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  },
  terminated: {
    label: "Terminated",
    className: "bg-destructive/15 text-destructive border-destructive/20",
  },
};

interface InfoRowProps {
  icon: React.ElementType;
  label: string;
  value?: string | null;
}
function InfoRow({ icon: Icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-1.5 rounded-md bg-muted/50 shrink-0 mt-0.5">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm text-foreground font-medium truncate">
          {value || "—"}
        </div>
      </div>
    </div>
  );
}

interface EmployeeDetailDrawerProps {
  employee: Employee;
  open: boolean;
  onClose: () => void;
  onEdit?: (e: Employee) => void;
  isAdmin?: boolean;
}

export function EmployeeDetailDrawer({
  employee: emp,
  open,
  onClose,
  onEdit,
  isAdmin = false,
}: EmployeeDetailDrawerProps) {
  const status = STATUS_CONFIG[emp.status];
  const initials =
    `${emp.firstName[0] ?? ""}${emp.lastName[0] ?? ""}`.toUpperCase();

  const salaryDisplay =
    emp.salary != null && !Number.isNaN(emp.salary) && emp.salary > 0
      ? `₹${emp.salary.toLocaleString("en-IN")} / month`
      : "Not set";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        className="w-full sm:w-[480px] sm:max-w-[480px] p-0 flex flex-col overflow-hidden"
        data-ocid="employees.detail_drawer"
      >
        {/* Header */}
        <div className="p-6 border-b border-border/50 bg-card">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 shrink-0 ring-2 ring-primary/20">
                <AvatarImage
                  src={emp.avatar}
                  alt={`${emp.firstName} ${emp.lastName}`}
                />
                <AvatarFallback className="text-lg font-bold bg-primary/20 text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <SheetTitle className="text-lg font-display font-semibold text-foreground truncate">
                  {emp.firstName} {emp.lastName}
                </SheetTitle>
                <p className="text-sm text-muted-foreground truncate">
                  {emp.designation}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge
                    variant="outline"
                    className={cn("text-xs border", status.className)}
                  >
                    {status.label}
                  </Badge>
                  <span className="text-xs font-mono text-muted-foreground">
                    {emp.employeeId}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {onEdit && isAdmin && (
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onEdit(emp)}
                  data-ocid="employees.drawer.edit_button"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={onClose}
                data-ocid="employees.drawer.close_button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: "Department", value: emp.department || "—" },
              {
                label: "Type",
                value: emp.employmentType.replace(/_/g, " "),
              },
              {
                label: "Joined",
                value: emp.joinDate
                  ? new Date(emp.joinDate).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
                  : "—",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="glass-card rounded-lg p-3 text-center"
              >
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <div className="text-sm font-semibold text-foreground mt-0.5 capitalize">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="profile" className="flex-1 flex flex-col min-h-0">
          <TabsList
            className="w-full rounded-none border-b border-border/50 bg-card h-auto p-0"
            data-ocid="employees.drawer.tabs"
          >
            {["profile", "attendance", "leave"].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="flex-1 rounded-none py-2.5 text-sm capitalize data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                data-ocid={`employees.drawer.tab_${tab}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Profile Tab */}
          <TabsContent
            value="profile"
            className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5 mt-0"
          >
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Contact Information
              </h3>
              <InfoRow icon={Mail} label="Email" value={emp.email} />
              <InfoRow icon={Phone} label="Phone" value={emp.phone} />
              <InfoRow icon={MapPin} label="Address" value={emp.address} />
            </div>
            <Separator />
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Employment Details
              </h3>
              <InfoRow
                icon={Briefcase}
                label="Designation"
                value={emp.designation}
              />
              <InfoRow
                icon={User}
                label="Gender"
                value={emp.gender?.replace(/_/g, " ")}
              />
              <InfoRow
                icon={Calendar}
                label="Date of Birth"
                value={
                  emp.dateOfBirth
                    ? new Date(emp.dateOfBirth).toLocaleDateString()
                    : "—"
                }
              />
              {/* Salary — admin only */}
              {isAdmin && (
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-md bg-muted/50 shrink-0 mt-0.5">
                    <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">
                      Monthly Salary
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      {salaryDisplay}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {emp.skills?.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {emp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-full glass-card border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          {/* Attendance Tab */}
          <TabsContent
            value="attendance"
            className="flex-1 overflow-y-auto scrollbar-thin p-6 mt-0"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              This Month&apos;s Summary
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Present Days", value: 0, color: "text-emerald-400" },
                { label: "Absent Days", value: 0, color: "text-destructive" },
                { label: "Late Arrivals", value: 0, color: "text-amber-400" },
                { label: "Total Hours", value: "0h", color: "text-primary" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4">
                  <div
                    className={cn(
                      "text-2xl font-display font-bold",
                      stat.color,
                    )}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-xs text-muted-foreground text-center">
                Full attendance calendar available in the Attendance module
              </p>
            </div>
          </TabsContent>

          {/* Leave Tab */}
          <TabsContent
            value="leave"
            className="flex-1 overflow-y-auto scrollbar-thin p-6 mt-0"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Leave Balance — {new Date().getFullYear()}
            </h3>
            <div className="space-y-3">
              {[
                {
                  type: "Annual Leave",
                  total: 0,
                  used: 0,
                  color: "bg-primary",
                },
                {
                  type: "Sick Leave",
                  total: 0,
                  used: 0,
                  color: "bg-amber-400",
                },
                {
                  type: "Personal Leave",
                  total: 0,
                  used: 0,
                  color: "bg-secondary",
                },
              ].map((leave) => (
                <div
                  key={leave.type}
                  className="glass-card rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">
                      {leave.type}
                    </span>
                    <span className="text-muted-foreground">
                      {leave.used}/{leave.total} days used
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", leave.color)}
                      style={{ width: "0%" }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {leave.total} days remaining
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-xs text-muted-foreground text-center">
                Full leave history available in the Leave module
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
