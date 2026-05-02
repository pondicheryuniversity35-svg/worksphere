import { AboutSection } from "@/components/settings/AboutSection";
import { ActivityLogView } from "@/components/settings/ActivityLogView";
import { BackupRestore } from "@/components/settings/BackupRestore";
import { DepartmentSettings } from "@/components/settings/DepartmentSettings";
import { GeneralSettings } from "@/components/settings/GeneralSettings";
import { GroupManagementSettings } from "@/components/settings/GroupManagementSettings";
import { SecuritySettings } from "@/components/settings/SecuritySettings";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import {
  Activity,
  Building2,
  Database,
  Info,
  Lock,
  Settings,
  Shield,
  UsersRound,
} from "lucide-react";
import { useState } from "react";

type SettingsSection =
  | "general"
  | "security"
  | "groups"
  | "departments"
  | "activity"
  | "backup"
  | "about";

interface NavItem {
  id: SettingsSection;
  label: string;
  icon: React.ElementType;
  adminOnly: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "general",
    label: "settings.general",
    icon: Settings,
    adminOnly: false,
  },
  { id: "security", label: "settings.security", icon: Shield, adminOnly: true },
  {
    id: "groups",
    label: "Group Management",
    icon: UsersRound,
    adminOnly: true,
  },
  {
    id: "departments",
    label: "Departments",
    icon: Building2,
    adminOnly: true,
  },
  {
    id: "activity",
    label: "settings.activity_log",
    icon: Activity,
    adminOnly: true,
  },
  {
    id: "backup",
    label: "settings.backup_restore",
    icon: Database,
    adminOnly: true,
  },
  { id: "about", label: "settings.about", icon: Info, adminOnly: false },
];

export function SettingsPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("general");

  const renderContent = () => {
    const item = NAV_ITEMS.find((n) => n.id === activeSection);
    if (item?.adminOnly && !isAdmin) {
      return (
        <div
          data-ocid="settings.restricted_state"
          className="flex flex-col items-center justify-center h-full min-h-[400px] gap-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
            <Lock className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="text-center max-w-xs">
            <h3 className="font-display font-semibold text-foreground text-lg mb-1">
              {t("settings.admin_only_title")}
            </h3>
            <p className="text-muted-foreground text-sm">
              {t("settings.admin_only_desc")}
            </p>
          </div>
          <Badge variant="outline" className="text-muted-foreground">
            <Lock className="w-3 h-3 mr-1.5" />
            {t("settings.admin_only_badge")}
          </Badge>
        </div>
      );
    }

    switch (activeSection) {
      case "general":
        return <GeneralSettings />;
      case "security":
        return <SecuritySettings />;
      case "groups":
        return <GroupManagementSettings />;
      case "departments":
        return <DepartmentSettings />;
      case "activity":
        return <ActivityLogView />;
      case "backup":
        return <BackupRestore />;
      case "about":
        return <AboutSection />;
    }
  };

  // Only show admin-only tabs to admins in the nav
  const visibleNavItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || isAdmin,
  );

  return (
    <div data-ocid="settings.page" className="flex h-full min-h-0">
      {/* Settings sidebar nav */}
      <aside className="w-56 shrink-0 border-r border-border bg-card/40 backdrop-blur-sm flex flex-col py-4 gap-1">
        <p className="px-4 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {t("settings.title")}
        </p>
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              type="button"
              key={item.id}
              data-ocid={`settings.nav.${item.id}`}
              onClick={() => setActiveSection(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-smooth rounded-none
                ${active ? "nav-item-active" : "nav-item"}
              `}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate min-w-0">
                {item.id === "groups" || item.id === "departments"
                  ? item.label
                  : t(item.label)}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-y-auto scrollbar-thin p-6">
        {renderContent()}
      </main>
    </div>
  );
}
