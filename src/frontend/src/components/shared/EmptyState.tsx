import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  FolderOpen,
  Inbox,
  PlusCircle,
  Search,
  Users,
} from "lucide-react";

type EmptyVariant =
  | "default"
  | "search"
  | "employees"
  | "tasks"
  | "documents"
  | "error";

interface EmptyStateProps {
  variant?: EmptyVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

const VARIANTS: Record<
  EmptyVariant,
  { icon: React.ElementType; title: string; description: string; color: string }
> = {
  default: {
    icon: Inbox,
    title: "Nothing here yet",
    description: "No items found. Get started by adding one.",
    color: "text-muted-foreground",
  },
  search: {
    icon: Search,
    title: "No results found",
    description: "Try adjusting your search or filters.",
    color: "text-muted-foreground",
  },
  employees: {
    icon: Users,
    title: "No employees found",
    description: "Add your first employee to get started.",
    color: "text-blue-400",
  },
  tasks: {
    icon: Inbox,
    title: "No tasks assigned",
    description: "All caught up! New tasks will appear here.",
    color: "text-orange-400",
  },
  documents: {
    icon: FolderOpen,
    title: "No documents yet",
    description: "Upload your first document to the repository.",
    color: "text-rose-400",
  },
  error: {
    icon: AlertCircle,
    title: "Something went wrong",
    description: "Unable to load data. Please try again.",
    color: "text-destructive",
  },
};

export function EmptyState({
  variant = "default",
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  const config = VARIANTS[variant];
  const Icon = config.icon;

  return (
    <div
      data-ocid="empty_state"
      className={cn(
        "flex flex-col items-center justify-center py-16 px-8 text-center",
        className,
      )}
    >
      <div className={cn("p-4 rounded-2xl bg-muted/50 mb-4", config.color)}>
        <Icon className="h-10 w-10" />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">
        {title ?? config.title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        {description ?? config.description}
      </p>
      {onAction && actionLabel && (
        <Button
          onClick={onAction}
          variant="outline"
          size="sm"
          className="mt-5 gap-2"
          data-ocid="empty_state.primary_button"
        >
          <PlusCircle className="h-4 w-4" />
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
