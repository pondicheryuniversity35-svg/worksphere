import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import {
  Navigate,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import React, { Suspense } from "react";

// ─── Lazy-loaded pages ───────────────────────────────────────────────────────────────
const DashboardPage = React.lazy(() =>
  import("./pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const EmployeesPage = React.lazy(() =>
  import("./pages/EmployeesPage").then((m) => ({ default: m.EmployeesPage })),
);
const AttendancePage = React.lazy(() =>
  import("./pages/AttendancePage").then((m) => ({ default: m.AttendancePage })),
);
const LeavePage = React.lazy(() =>
  import("./pages/LeavePage").then((m) => ({ default: m.LeavePage })),
);
const PayrollPage = React.lazy(() =>
  import("./pages/PayrollPage").then((m) => ({ default: m.PayrollPage })),
);
const PerformancePage = React.lazy(() =>
  import("./pages/PerformancePage").then((m) => ({
    default: m.PerformancePage,
  })),
);
const TasksPage = React.lazy(() => import("./pages/TasksPage"));
const DocumentsPage = React.lazy(() =>
  import("./pages/DocumentsPage").then((m) => ({ default: m.DocumentsPage })),
);
const SettingsPage = React.lazy(() =>
  import("./pages/SettingsPage").then((m) => ({ default: m.SettingsPage })),
);
const DepartmentsPage = React.lazy(() =>
  import("./pages/DepartmentsPage").then((m) => ({
    default: m.DepartmentsPage,
  })),
);
const LoginPage = React.lazy(() =>
  import("./pages/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const SetupPage = React.lazy(() =>
  import("./pages/SetupPage").then((m) => ({ default: m.SetupPage })),
);
const NotFoundPage = React.lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

// ─── Page loading spinner ────────────────────────────────────────────────────────────────
function PageLoadingSpinner() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground font-medium">Loading…</p>
      </div>
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoadingSpinner />}>{children}</Suspense>;
}

// ─── Route definitions ────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  notFoundComponent: () => (
    <SuspenseWrapper>
      <NotFoundPage />
    </SuspenseWrapper>
  ),
});

const setupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/setup",
  component: () => (
    <SuspenseWrapper>
      <SetupPage />
    </SuspenseWrapper>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <SuspenseWrapper>
      <LoginPage />
    </SuspenseWrapper>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" />,
});

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedRoute,
});

function lazy(C: React.ComponentType) {
  return () => (
    <SuspenseWrapper>
      <C />
    </SuspenseWrapper>
  );
}

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: lazy(DashboardPage),
});

const employeesRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/employees",
  component: lazy(EmployeesPage),
});

const attendanceRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/attendance",
  component: lazy(AttendancePage),
});

const leaveRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/leave",
  component: lazy(LeavePage),
});

const payrollRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/payroll",
  component: lazy(PayrollPage),
});

const performanceRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/performance",
  component: lazy(PerformancePage),
});

const tasksRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/tasks",
  component: lazy(TasksPage),
});

const documentsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/documents",
  component: lazy(DocumentsPage),
});

const settingsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/settings",
  component: lazy(SettingsPage),
});
const departmentsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/departments",
  component: lazy(DepartmentsPage),
});

// ─── Router ───────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  indexRoute,
  setupRoute,
  loginRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    employeesRoute,
    attendanceRoute,
    leaveRoute,
    payrollRoute,
    performanceRoute,
    tasksRoute,
    documentsRoute,
    settingsRoute,
    departmentsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="worksphere-theme"
    >
      <RouterProvider router={router} />
      <Toaster position="bottom-right" richColors closeButton />
    </ThemeProvider>
  );
}
