// lib/dashboard.mo — Dashboard stats aggregation logic
import Map "mo:core/Map";
import Text "mo:core/Text";
import DashboardTypes "../types/dashboard";
import EmployeeTypes "../types/employee";
import AttendanceTypes "../types/attendance";
import LeaveTypes "../types/leave";
import PayrollTypes "../types/payroll";
import TaskTypes "../types/task";
import DocumentTypes "../types/document";
import CommonTypes "../types/common";
import DepartmentTypes "../types/department";

module {
  // Compute full dashboard stats snapshot
  public func computeStats(
    employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
    departments : Map.Map<DepartmentTypes.DepartmentId, DepartmentTypes.Department>,
    attendance : Map.Map<Nat, AttendanceTypes.AttendanceRecord>,
    leaveRequests : Map.Map<LeaveTypes.LeaveRequestId, LeaveTypes.LeaveRequest>,
    payroll : Map.Map<PayrollTypes.PayrollId, PayrollTypes.PayrollRecord>,
    tasks : Map.Map<TaskTypes.TaskId, TaskTypes.Task>,
    documents : Map.Map<DocumentTypes.DocumentId, DocumentTypes.Document>,
    today : CommonTypes.DateText,
    thisMonth : CommonTypes.MonthText,
  ) : DashboardTypes.DashboardStats {
    // Employee counts
    var total = 0;
    var active = 0;
    var inactive = 0;
    for ((_, emp) in employees.entries()) {
      total += 1;
      switch (emp.status) {
        case (#active) active += 1;
        case (#inactive) inactive += 1;
      };
    };

    // Today's attendance rate (present / total active employees)
    var presentToday = 0;
    for ((_, rec) in attendance.entries()) {
      if (rec.date == today) {
        switch (rec.status) {
          case (#present) presentToday += 1;
          case _ {};
        };
      };
    };
    let attendanceRate : Nat = if (active == 0) 0 else (presentToday * 100) / active;

    // Leaves this month (approved leave requests with startDate in this month)
    // Month format "YYYYMM" -> prefix "YYYY-MM"
    let prefix = if (thisMonth.size() == 6) {
      let chars = thisMonth.toArray();
      let year = Text.fromArray([chars[0], chars[1], chars[2], chars[3]]);
      let mo = Text.fromArray([chars[4], chars[5]]);
      year # "-" # mo;
    } else { thisMonth };
    var leavesThisMonth = 0;
    for ((_, req) in leaveRequests.entries()) {
      switch (req.status) {
        case (#approved) {
          if (req.startDate.startsWith(#text prefix)) {
            leavesThisMonth += 1;
          };
        };
        case _ {};
      };
    };

    // Pending payroll (draft records)
    var pendingPayroll = 0;
    for ((_, pr) in payroll.entries()) {
      switch (pr.status) {
        case (#draft) pendingPayroll += 1;
        case _ {};
      };
    };

    // Overdue tasks (deadline < today and not done)
    var overdueTasks = 0;
    for ((_, t) in tasks.entries()) {
      let isDone = switch (t.status) {
        case (#done) true;
        case _ false;
      };
      if (not isDone) {
        switch (t.deadline) {
          case (?dl) { if (dl < today) overdueTasks += 1 };
          case null {};
        };
      };
    };

    // Expiring documents (within 30 days — expiryDate >= today and <= today+30 approx)
    // We use a simple cutoff: any doc with expiryDate >= today (not yet expired)
    // For a 30-day window we'd need date arithmetic; approximate by counting all non-expired docs
    // with an expiryDate set. Frontend can refine with a more precise query.
    var expiringDocs = 0;
    for ((_, doc) in documents.entries()) {
      switch (doc.expiryDate) {
        case (?expiry) {
          if (expiry >= today) {
            expiringDocs += 1;
          };
        };
        case null {};
      };
    };

    {
      totalEmployees = total;
      activeEmployees = active;
      inactiveEmployees = inactive;
      totalDepartments = departments.size();
      attendanceRateToday = attendanceRate;
      leavesThisMonth;
      pendingPayrollCount = pendingPayroll;
      overdueTasksCount = overdueTasks;
      expiringDocumentsCount = expiringDocs;
    };
  };
};
