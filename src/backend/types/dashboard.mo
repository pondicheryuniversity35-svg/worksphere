// types/dashboard.mo — Dashboard & Reports domain types
module {
  public type DashboardStats = {
    totalEmployees : Nat;
    activeEmployees : Nat;
    inactiveEmployees : Nat;
    totalDepartments : Nat;
    attendanceRateToday : Nat; // 0–100 percent
    leavesThisMonth : Nat;
    pendingPayrollCount : Nat;
    overdueTasksCount : Nat;
    expiringDocumentsCount : Nat; // expiring within 30 days
  };
};
