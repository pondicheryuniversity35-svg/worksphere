import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Employee, EmploymentStatus } from "@/types";
import {
  Edit2,
  Mail,
  MoreHorizontal,
  Phone,
  Trash2,
  XCircle,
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

interface EmployeeCardProps {
  employee: Employee;
  isAdmin: boolean;
  onClick: (e: Employee) => void;
  onEdit: (e: Employee) => void;
  onDelete: (e: Employee) => void;
  onStatusToggle: (e: Employee) => void;
  onTerminate?: (e: Employee) => void;
  index: number;
}

export function EmployeeCard({
  employee: emp,
  isAdmin,
  onClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate,
  index,
}: EmployeeCardProps) {
  const status = STATUS_CONFIG[emp.status];
  const initials =
    `${emp.firstName[0] ?? ""}${emp.lastName[0] ?? ""}`.toUpperCase();

  return (
    <div
      className="glass-card rounded-xl p-5 cursor-pointer hover:border-primary/30 transition-all group flex flex-col gap-4"
      onClick={() => onClick(emp)}
      onKeyDown={(e) => e.key === "Enter" && onClick(emp)}
      data-ocid={`employees.card.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="h-11 w-11 shrink-0">
            <AvatarImage
              src={emp.avatar}
              alt={`${emp.firstName} ${emp.lastName}`}
            />
            <AvatarFallback className="text-sm font-semibold bg-primary/20 text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">
              {emp.firstName} {emp.lastName}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {emp.designation}
            </div>
          </div>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "text-xs shrink-0 border cursor-pointer",
            status.className,
          )}
          onClick={(e) => {
            e.stopPropagation();
            if (isAdmin) onStatusToggle(emp);
          }}
          data-ocid={`employees.card_status.${index + 1}`}
        >
          {status.label}
        </Badge>
      </div>

      {/* Department */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium px-2 py-0.5 rounded-full accent-employee">
          {emp.department || "Unassigned"}
        </span>
        <span className="text-xs text-muted-foreground font-mono">
          {emp.employeeId}
        </span>
      </div>

      {/* Contact */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{emp.email}</span>
        </div>
        {emp.phone && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{emp.phone}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border/40">
        <span className="text-xs text-muted-foreground">
          Joined{" "}
          {emp.joinDate
            ? new Date(emp.joinDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
              })
            : "—"}
        </span>
        {isAdmin && (
          <div
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  aria-label="Employee actions"
                  data-ocid={`employees.card_actions.${index + 1}`}
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem
                  onClick={() => onEdit(emp)}
                  data-ocid={`employees.card_edit.${index + 1}`}
                >
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                {onTerminate && (
                  <DropdownMenuItem
                    onClick={() => onTerminate(emp)}
                    className="text-amber-500 focus:text-amber-500"
                    data-ocid={`employees.card_terminate.${index + 1}`}
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Terminate
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onDelete(emp)}
                  className="text-destructive focus:text-destructive"
                  data-ocid={`employees.card_delete.${index + 1}`}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  );
}

interface EmployeeCardGridProps {
  employees: Employee[];
  isLoading: boolean;
  isAdmin: boolean;
  onCardClick: (e: Employee) => void;
  onEdit: (e: Employee) => void;
  onDelete: (e: Employee) => void;
  onStatusToggle: (e: Employee) => void;
  onTerminate?: (e: Employee) => void;
}

export function EmployeeCardGrid({
  employees,
  isLoading,
  isAdmin,
  onCardClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate,
}: EmployeeCardGridProps) {
  if (isLoading) return <LoadingSkeleton variant="card" rows={6} />;
  if (!employees.length)
    return (
      <EmptyState
        variant={isAdmin ? "employees" : "search"}
        data-ocid="employees.empty_state"
      />
    );

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {employees.map((emp, idx) => (
        <EmployeeCard
          key={emp.id}
          employee={emp}
          isAdmin={isAdmin}
          onClick={onCardClick}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusToggle={onStatusToggle}
          onTerminate={onTerminate}
          index={idx}
        />
      ))}
    </div>
  );
}
