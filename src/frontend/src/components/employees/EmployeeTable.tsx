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
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Employee, EmploymentStatus } from "@/types";
import {
  ArrowDownUp,
  Edit2,
  MoreHorizontal,
  Trash2,
  XCircle,
} from "lucide-react";

type SortField = "name" | "joinDate" | "department";
type SortDir = "asc" | "desc";

interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
  isAdmin: boolean;
  onRowClick: (e: Employee) => void;
  onEdit: (e: Employee) => void;
  onDelete: (e: Employee) => void;
  onStatusToggle: (e: Employee) => void;
  onTerminate?: (e: Employee) => void;
  sortField: SortField;
  sortDir: SortDir;
  onToggleSort: (f: SortField) => void;
}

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

function SortableHeader({
  field,
  label,
  sortField,
  sortDir,
  onToggle,
}: {
  field: SortField;
  label: string;
  sortField: SortField;
  sortDir: SortDir;
  onToggle: (f: SortField) => void;
}) {
  const isActive = sortField === field;
  return (
    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
      <button
        type="button"
        onClick={() => onToggle(field)}
        className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer select-none group w-full"
      >
        {label}
        <ArrowDownUp
          className={cn(
            "h-3.5 w-3.5 transition-opacity",
            isActive
              ? "opacity-100 text-primary"
              : "opacity-0 group-hover:opacity-50",
          )}
          style={{
            transform:
              isActive && sortDir === "desc" ? "scaleY(-1)" : undefined,
          }}
        />
      </button>
    </th>
  );
}

export function EmployeeTable({
  employees,
  isLoading,
  isAdmin,
  onRowClick,
  onEdit,
  onDelete,
  onStatusToggle,
  onTerminate,
  sortField,
  sortDir,
  onToggleSort,
}: EmployeeTableProps) {
  const { t } = useTranslation();

  if (isLoading) return <LoadingSkeleton variant="table" rows={5} />;

  if (!employees.length) {
    return (
      <EmptyState
        variant={isAdmin ? "employees" : "search"}
        actionLabel={isAdmin ? t("employees.add") || "Add Employee" : undefined}
        data-ocid="employees.empty_state"
      />
    );
  }

  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[800px]">
          <thead className="border-b border-border/50 bg-muted/30">
            <tr>
              <SortableHeader
                field="name"
                label="Employee"
                sortField={sortField}
                sortDir={sortDir}
                onToggle={onToggleSort}
              />
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                ID
              </th>
              <SortableHeader
                field="department"
                label="Department"
                sortField={sortField}
                sortDir={sortDir}
                onToggle={onToggleSort}
              />
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Designation
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Status
              </th>
              <SortableHeader
                field="joinDate"
                label="Hire Date"
                sortField={sortField}
                sortDir={sortDir}
                onToggle={onToggleSort}
              />
              {isAdmin && (
                <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide w-12">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {employees.map((emp, idx) => {
              const status = STATUS_CONFIG[emp.status];
              const initials =
                `${emp.firstName[0]}${emp.lastName[0]}`.toUpperCase();
              return (
                <tr
                  key={emp.id}
                  className="hover:bg-muted/20 transition-colors cursor-pointer group"
                  onClick={() => onRowClick(emp)}
                  onKeyDown={(e) => e.key === "Enter" && onRowClick(emp)}
                  tabIndex={0}
                  data-ocid={`employees.item.${idx + 1}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 shrink-0">
                        <AvatarImage
                          src={emp.avatar}
                          alt={`${emp.firstName} ${emp.lastName}`}
                        />
                        <AvatarFallback className="text-xs font-semibold bg-primary/20 text-primary">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">
                          {emp.firstName} {emp.lastName}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {emp.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-mono text-muted-foreground">
                      {emp.employeeId}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">
                      {emp.department}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">
                      {emp.designation}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs cursor-pointer border select-none",
                        status.className,
                      )}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isAdmin) onStatusToggle(emp);
                      }}
                      title={isAdmin ? "Click to toggle status" : undefined}
                      data-ocid={`employees.status_badge.${idx + 1}`}
                    >
                      {status.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-muted-foreground">
                      {new Date(emp.joinDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </td>
                  {isAdmin && (
                    <td
                      className="px-4 py-3 text-right"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            data-ocid={`employees.actions.${idx + 1}`}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem
                            onClick={() => onEdit(emp)}
                            data-ocid={`employees.edit_button.${idx + 1}`}
                          >
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          {onTerminate && (
                            <DropdownMenuItem
                              onClick={() => onTerminate(emp)}
                              className="text-amber-500 focus:text-amber-500"
                              data-ocid={`employees.terminate_button.${idx + 1}`}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Terminate
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(emp)}
                            className="text-destructive focus:text-destructive"
                            data-ocid={`employees.delete_button.${idx + 1}`}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
