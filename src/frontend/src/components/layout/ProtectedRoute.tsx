import { SessionWarningModal } from "@/components/shared/SessionWarningModal";
import { useSessionTimeout } from "@/hooks/use-session-timeout";
import { useAuthStore, useGroupPermissions } from "@/store/auth-store";
import type { GroupPermissions } from "@/types";
import { Navigate, Outlet, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { toast } from "sonner";
import { AppLayout } from "./AppLayout";

// Map route paths to GroupPermissions keys
const ROUTE_PERMISSION_MAP: Record<string, keyof GroupPermissions> = {
  "/employees": "employees",
  "/attendance": "attendance",
  "/leave": "leave",
  "/payroll": "payroll",
  "/performance": "performance",
  "/tasks": "tasks",
  "/documents": "documents",
  "/dashboard": "dashboard",
};

function getRoutePermissionKey(
  pathname: string,
): keyof GroupPermissions | null {
  for (const [route, key] of Object.entries(ROUTE_PERMISSION_MAP)) {
    if (pathname === route || pathname.startsWith(`${route}/`)) {
      return key;
    }
  }
  return null;
}

function RouteGuard() {
  const currentUser = useAuthStore((s) => s.currentUser);
  const groupPermissions = useGroupPermissions();
  const location = useLocation();

  useEffect(() => {
    if (
      currentUser?.role === "viewer" &&
      currentUser.groupId &&
      groupPermissions
    ) {
      const permKey = getRoutePermissionKey(location.pathname);
      if (permKey && !groupPermissions[permKey]) {
        toast.error("Access restricted by your group permissions.", {
          id: "access-restricted",
        });
      }
    }
  }, [location.pathname, currentUser, groupPermissions]);

  // Redirect if viewer with group tries to access restricted route
  if (
    currentUser?.role === "viewer" &&
    currentUser.groupId &&
    groupPermissions
  ) {
    const permKey = getRoutePermissionKey(location.pathname);
    if (permKey && !groupPermissions[permKey]) {
      return <Navigate to="/dashboard" />;
    }
  }

  return <Outlet />;
}

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  useSessionTimeout();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <AppLayout>
        <RouteGuard />
      </AppLayout>
      <SessionWarningModal />
    </>
  );
}
