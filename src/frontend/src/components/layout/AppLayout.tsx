import { ActorLoadingOverlay } from "@/components/shared/ActorLoadingOverlay";
import { cn } from "@/lib/utils";
import { useAuthStore, useGroupPermissions } from "@/store/auth-store";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const currentUser = useAuthStore((s) => s.currentUser);
  const groupPermissions = useGroupPermissions();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <ActorLoadingOverlay />

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          onKeyUp={(e) => e.key === "Escape" && setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar — desktop always visible, mobile drawer */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex lg:relative lg:z-auto transition-transform duration-300",
          mobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        )}
      >
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          onMobileClose={() => setMobileSidebarOpen(false)}
          groupPermissions={
            currentUser?.role === "viewer" && currentUser.groupId
              ? groupPermissions
              : null
          }
        />
      </div>

      <div
        className={cn(
          "flex flex-col flex-1 min-w-0 transition-all duration-300",
        )}
      >
        <Topbar onMobileMenuToggle={() => setMobileSidebarOpen((v) => !v)} />
        <main className="flex-1 overflow-y-auto scrollbar-thin animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
