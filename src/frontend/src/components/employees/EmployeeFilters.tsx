import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { EmployeeFilters, EmploymentStatus } from "@/types";
import { ArrowDownUp, LayoutGrid, LayoutList, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type SortField = "name" | "joinDate" | "department";
type SortDir = "asc" | "desc";
type ViewMode = "table" | "card";

interface EmployeeFiltersPanelProps {
  filters: EmployeeFilters;
  onFiltersChange: (f: EmployeeFilters) => void;
  departments: string[];
  sortField: SortField;
  sortDir: SortDir;
  onToggleSort: (field: SortField) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
}

const SORT_OPTIONS: { label: string; value: SortField }[] = [
  { label: "Name", value: "name" },
  { label: "Join Date", value: "joinDate" },
  { label: "Department", value: "department" },
];

export function EmployeeFiltersPanel({
  filters,
  onFiltersChange,
  departments,
  sortField,
  sortDir,
  onToggleSort,
  viewMode,
  onViewModeChange,
}: EmployeeFiltersPanelProps) {
  const { t } = useTranslation();
  // Local state for debounced search
  const [searchValue, setSearchValue] = useState(filters.search ?? "");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync local search if parent filter changes externally (e.g. clear)
  useEffect(() => {
    setSearchValue(filters.search ?? "");
  }, [filters.search]);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setSearchValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onFiltersChange({ ...filters, search: val || undefined });
    }, 300);
  }

  function clearSearch() {
    setSearchValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onFiltersChange({ ...filters, search: undefined });
  }

  const hasActiveFilters =
    filters.search || filters.department || filters.status;

  function clearFilters() {
    setSearchValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onFiltersChange({});
  }

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 sm:px-6 py-3 border-b border-border/50 bg-muted/20">
      {/* Search with debounce */}
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder={
            t("employees.searchPlaceholder") || "Search by name or email…"
          }
          value={searchValue}
          onChange={handleSearchChange}
          className="pl-9 h-9 text-sm bg-background"
          data-ocid="employees.search_input"
        />
        {searchValue && (
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Department Filter */}
      <Select
        value={filters.department ?? "all"}
        onValueChange={(v) =>
          onFiltersChange({
            ...filters,
            department: v === "all" ? undefined : v,
          })
        }
      >
        <SelectTrigger
          className="h-9 w-40 text-sm bg-background"
          data-ocid="employees.department_select"
        >
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Departments</SelectItem>
          {departments.map((d) => (
            <SelectItem key={d} value={d}>
              {d}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Status Filter */}
      <Select
        value={filters.status ?? "all"}
        onValueChange={(v) =>
          onFiltersChange({
            ...filters,
            status: v === "all" ? undefined : (v as EmploymentStatus),
          })
        }
      >
        <SelectTrigger
          className="h-9 w-36 text-sm bg-background"
          data-ocid="employees.status_select"
        >
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
          <SelectItem value="on_leave">On Leave</SelectItem>
          <SelectItem value="terminated">Terminated</SelectItem>
        </SelectContent>
      </Select>

      {/* Sort */}
      <div className="flex items-center gap-1 border border-border rounded-md bg-background overflow-hidden h-9">
        {SORT_OPTIONS.map((opt) => (
          <button
            type="button"
            key={opt.value}
            onClick={() => onToggleSort(opt.value)}
            className={cn(
              "px-3 h-full text-xs font-medium transition-colors flex items-center gap-1",
              sortField === opt.value
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
            )}
            data-ocid={`employees.sort_${opt.value}`}
          >
            {opt.label}
            {sortField === opt.value && (
              <ArrowDownUp
                className="h-3 w-3"
                style={{
                  transform: sortDir === "desc" ? "scaleY(-1)" : undefined,
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="h-9 text-xs gap-1"
          data-ocid="employees.clear_filters"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </Button>
      )}

      {/* View toggle — pushed right */}
      <div className="ml-auto flex items-center border border-border rounded-md overflow-hidden h-9 bg-background">
        <button
          type="button"
          onClick={() => onViewModeChange("table")}
          className={cn(
            "px-3 h-full transition-colors",
            viewMode === "table"
              ? "bg-primary/15 text-primary"
              : "text-muted-foreground hover:text-foreground",
          )}
          aria-label="Table view"
          data-ocid="employees.view_table"
        >
          <LayoutList className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange("card")}
          className={cn(
            "px-3 h-full transition-colors",
            viewMode === "card"
              ? "bg-primary/15 text-primary"
              : "text-muted-foreground hover:text-foreground",
          )}
          aria-label="Card view"
          data-ocid="employees.view_card"
        >
          <LayoutGrid className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
