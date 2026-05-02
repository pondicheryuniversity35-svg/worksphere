import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { useIsAdmin } from "@/store/auth-store";
import type { GroupPermissions } from "@/types";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Building2,
  CalendarOff,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  DollarSign,
  FileText,
  LayoutDashboard,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onMobileClose?: () => void;
  groupPermissions?: GroupPermissions | null;
}

type PermissionKey = keyof GroupPermissions;

const NAV_ITEMS: {
  path: string;
  icon: React.ElementType;
  labelKey: string;
  accentClass: string;
  adminOnly: boolean;
  permKey?: PermissionKey;
}[] = [
  {
    path: "/dashboard",
    icon: LayoutDashboard,
    labelKey: "nav.dashboard",
    accentClass: "accent-dashboard",
    adminOnly: false,
    permKey: "dashboard",
  },
  {
    path: "/employees",
    icon: Users,
    labelKey: "nav.employees",
    accentClass: "accent-employee",
    adminOnly: false,
    permKey: "employees",
  },
  {
    path: "/attendance",
    icon: Clock,
    labelKey: "nav.attendance",
    accentClass: "accent-attendance",
    adminOnly: false,
    permKey: "attendance",
  },
  {
    path: "/leave",
    icon: CalendarOff,
    labelKey: "nav.leave",
    accentClass: "accent-leave",
    adminOnly: false,
    permKey: "leave",
  },
  {
    path: "/payroll",
    icon: DollarSign,
    labelKey: "nav.payroll",
    accentClass: "accent-payroll",
    adminOnly: true,
    permKey: "payroll",
  },
  {
    path: "/performance",
    icon: TrendingUp,
    labelKey: "nav.performance",
    accentClass: "accent-performance",
    adminOnly: false,
    permKey: "performance",
  },
  {
    path: "/tasks",
    icon: CheckSquare,
    labelKey: "nav.tasks",
    accentClass: "accent-tasks",
    adminOnly: false,
    permKey: "tasks",
  },
  {
    path: "/documents",
    icon: FileText,
    labelKey: "nav.documents",
    accentClass: "accent-documents",
    adminOnly: false,
    permKey: "documents",
  },
  {
    path: "/departments",
    icon: Building2,
    labelKey: "nav.departments",
    accentClass: "accent-departments",
    adminOnly: false,
  },
];

export function Sidebar({
  collapsed,
  onToggle,
  onMobileClose,
  groupPermissions,
}: SidebarProps) {
  const location = useLocation();
  const isAdmin = useIsAdmin();
  const { t } = useTranslation();

  const visibleItems = NAV_ITEMS.filter((item) => {
    // Hide admin-only items from non-admins
    if (item.adminOnly && !isAdmin) return false;
    // Hide items blocked by group permissions (viewers with a group assigned)
    if (!isAdmin && groupPermissions && item.permKey) {
      return groupPermissions[item.permKey];
    }
    return true;
  });

  const renderLink = (item: (typeof NAV_ITEMS)[number]) => {
    const isActive =
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`);
    const Icon = item.icon;
    const ocid = `sidebar.${item.path.replace("/", "")}.link`;

    if (collapsed) {
      return (
        <Tooltip key={item.path}>
          <TooltipTrigger asChild>
            <Link
              to={item.path}
              onClick={onMobileClose}
              data-ocid={ocid}
              className={cn(
                "flex items-center justify-center h-10 w-10 rounded-lg mx-auto transition-smooth",
                isActive ? "nav-item-active" : "nav-item",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
            </Link>
          </TooltipTrigger>
          <TooltipContent
            side="right"
            className="glass-card border-border/50 text-xs"
          >
            {t(item.labelKey)}
          </TooltipContent>
        </Tooltip>
      );
    }

    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={onMobileClose}
        data-ocid={ocid}
        className={cn(
          "flex items-center gap-3 h-10 px-3 rounded-lg text-sm font-medium transition-smooth",
          isActive ? "nav-item-active" : "nav-item",
        )}
      >
        <div
          className={cn(
            "flex-shrink-0 p-1 rounded-md",
            isActive ? "bg-primary/20 text-primary" : "text-muted-foreground",
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <span className="truncate min-w-0">{t(item.labelKey)}</span>
      </Link>
    );
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        data-ocid="sidebar"
        className={cn(
          "flex flex-col glass-sidebar transition-all duration-300 shrink-0",
          collapsed ? "w-16" : "w-60",
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex items-center gap-3 px-4 py-5 border-b border-sidebar-border",
            collapsed && "justify-center px-2",
          )}
        >
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center glow-primary">
            <span className="text-primary font-display font-bold text-sm">
              W
            </span>
          </div>
          {!collapsed && (
            <span className="font-display font-semibold text-foreground truncate">
              WorkSphere
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 space-y-0.5 px-2">
          {visibleItems.map(renderLink)}
        </nav>

        {/* Settings + Toggle */}
        <div className="border-t border-sidebar-border px-2 py-3 space-y-0.5">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  to="/settings"
                  data-ocid="sidebar.settings.link"
                  className={cn(
                    "flex items-center justify-center h-10 w-10 rounded-lg mx-auto transition-smooth",
                    location.pathname === "/settings"
                      ? "nav-item-active"
                      : "nav-item",
                  )}
                >
                  <Settings className="h-5 w-5" />
                </Link>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="glass-card border-border/50 text-xs"
              >
                {t("nav.settings")}
              </TooltipContent>
            </Tooltip>
          ) : (
            <Link
              to="/settings"
              data-ocid="sidebar.settings.link"
              className={cn(
                "flex items-center gap-3 h-10 px-3 rounded-lg text-sm font-medium transition-smooth",
                location.pathname === "/settings"
                  ? "nav-item-active"
                  : "nav-item",
              )}
            >
              <div
                className={cn(
                  "flex-shrink-0 p-1 rounded-md",
                  location.pathname === "/settings"
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground",
                )}
              >
                <Settings className="h-4 w-4" />
              </div>
              <span>{t("nav.settings")}</span>
            </Link>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            data-ocid="sidebar.collapse_toggle"
            className={cn(
              "w-full transition-smooth text-muted-foreground hover:text-foreground hover:bg-muted/60",
              collapsed ? "justify-center px-0" : "justify-start gap-3",
            )}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span className="text-xs">Collapse</span>
              </>
            )}
          </Button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
