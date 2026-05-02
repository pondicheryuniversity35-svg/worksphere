// mixins/dashboard-api.mo — Dashboard & Reports public API
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import DashboardTypes "../types/dashboard";
import EmployeeTypes "../types/employee";
import AttendanceTypes "../types/attendance";
import LeaveTypes "../types/leave";
import PayrollTypes "../types/payroll";
import TaskTypes "../types/task";
import DocumentTypes "../types/document";
import CommonTypes "../types/common";
import DashboardLib "../lib/dashboard";
import DepartmentTypes "../types/department";

mixin (
  accessControlState : AccessControl.AccessControlState,
  employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
  departments : Map.Map<DepartmentTypes.DepartmentId, DepartmentTypes.Department>,
  attendance : Map.Map<Nat, AttendanceTypes.AttendanceRecord>,
  leaveRequests : Map.Map<LeaveTypes.LeaveRequestId, LeaveTypes.LeaveRequest>,
  payrollRecords : Map.Map<PayrollTypes.PayrollId, PayrollTypes.PayrollRecord>,
  tasks : Map.Map<TaskTypes.TaskId, TaskTypes.Task>,
  documents : Map.Map<DocumentTypes.DocumentId, DocumentTypes.Document>,
) {
  public query ({ caller }) func getDashboardStats(today : CommonTypes.DateText, thisMonth : CommonTypes.MonthText) : async DashboardTypes.DashboardStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DashboardLib.computeStats(
      employees, departments, attendance, leaveRequests, payrollRecords, tasks, documents, today, thisMonth
    );
  };
};
