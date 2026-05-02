// main.mo — WorkSphere HR canister composition root
import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";

import EmployeeTypes "types/employee";
import AttendanceTypes "types/attendance";
import LeaveTypes "types/leave";
import PayrollTypes "types/payroll";
import PerformanceTypes "types/performance";
import TaskTypes "types/task";
import DocumentTypes "types/document";
import SecurityTypes "types/security";
import CommonTypes "types/common";
import DepartmentTypes "types/department";

import SecurityLib "lib/security";


import EmployeeApi "mixins/employee-api";
import AttendanceApi "mixins/attendance-api";
import LeaveApi "mixins/leave-api";
import PayrollApi "mixins/payroll-api";
import PerformanceApi "mixins/performance-api";
import TaskApi "mixins/task-api";
import DocumentApi "mixins/document-api";
import SecurityApi "mixins/security-api";
import DashboardApi "mixins/dashboard-api";
import DepartmentApi "mixins/department-api";
import ViewerDepartmentApi "mixins/viewer-department-api";
import EmployeeLib "lib/employee";


actor {

  // --- Authorization (must be first) ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include MixinObjectStorage();

  // --- Shared activity log (cross-cutting) ---
  let activityLog : SecurityLib.ActivityLogList = List.empty<SecurityTypes.ActivityLogEntry>();
  let nextLogId : { var value : Nat } = { var value = 0 };

  // --- Department state ---
  let departments = Map.empty<DepartmentTypes.DepartmentId, DepartmentTypes.Department>();
  let nextDepartmentId : { var value : Nat } = { var value = 1 };

  // --- Employee state ---
  let employees = Map.empty<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>();
  // Bench records stored separately to avoid schema migration on Employee type
  let benchRecords = Map.empty<EmployeeTypes.EmployeeId, EmployeeTypes.BenchRecord>();
  let salaryStructures = Map.empty<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>();
  let nextEmployeeId : { var value : Nat } = { var value = 1 };

  // --- Attendance state ---
  let attendance = Map.empty<Nat, AttendanceTypes.AttendanceRecord>();
  let nextAttendanceId : { var value : Nat } = { var value = 1 };

  // --- Leave state ---
  let leaveTypes = Map.empty<LeaveTypes.LeaveTypeId, LeaveTypes.LeaveType>();
  let leaveRequests = Map.empty<LeaveTypes.LeaveRequestId, LeaveTypes.LeaveRequest>();
  let nextLeaveTypeId : { var value : Nat } = { var value = 1 };
  let nextLeaveRequestId : { var value : Nat } = { var value = 1 };

  // --- Payroll state ---
  let payrollRecords = Map.empty<PayrollTypes.PayrollId, PayrollTypes.PayrollRecord>();
  let nextPayrollId : { var value : Nat } = { var value = 1 };

  // --- Performance state ---
  let reviewCycles = Map.empty<PerformanceTypes.ReviewCycleId, PerformanceTypes.ReviewCycle>();
  let performanceReviews = Map.empty<PerformanceTypes.PerformanceReviewId, PerformanceTypes.PerformanceReview>();
  let nextCycleId : { var value : Nat } = { var value = 1 };
  let nextReviewId : { var value : Nat } = { var value = 1 };

  // --- Task state ---
  let tasks = Map.empty<TaskTypes.TaskId, TaskTypes.Task>();
  let taskComments = Map.empty<Nat, TaskTypes.TaskComment>();
  let nextTaskId : { var value : Nat } = { var value = 1 };
  let nextCommentId : { var value : Nat } = { var value = 1 };

  // --- Document state ---
  let documents = Map.empty<DocumentTypes.DocumentId, DocumentTypes.Document>();
  let documentVersions = Map.empty<Nat, DocumentTypes.DocumentVersion>();
  let nextDocumentId : { var value : Nat } = { var value = 1 };
  let nextDocVersionId : { var value : Nat } = { var value = 1 };

  // --- Security state ---
  let viewers = Map.empty<Text, SecurityTypes.ViewerAccount>();
  let pins = Map.empty<CommonTypes.UserId, SecurityTypes.PinRecord>();

  // --- Auto-cleanup: remove benched employees older than 90 days on heartbeat ---
  // Heartbeat fires roughly every ~2 seconds; the cleanup itself is cheap (O(n) scan)
  // and idempotent — calling it frequently is safe.
  var _heartbeatTick : Nat = 0;
  let _CLEANUP_INTERVAL : Nat = 1800; // ~1 hour at ~2 s/beat

  system func heartbeat() : async () {
    _heartbeatTick += 1;
    if (_heartbeatTick % _CLEANUP_INTERVAL == 0) {
      let _ = EmployeeLib.cleanupBenchedEmployees(employees, benchRecords);
    };
  };

  // --- Mixins ---
  include EmployeeApi(accessControlState, employees, benchRecords, salaryStructures, nextEmployeeId, activityLog, nextLogId);
  include AttendanceApi(accessControlState, attendance, nextAttendanceId, activityLog, nextLogId);
  include LeaveApi(accessControlState, leaveTypes, leaveRequests, nextLeaveTypeId, nextLeaveRequestId, activityLog, nextLogId);
  include PayrollApi(accessControlState, payrollRecords, employees, salaryStructures, nextPayrollId, activityLog, nextLogId);
  include PerformanceApi(accessControlState, reviewCycles, performanceReviews, nextCycleId, nextReviewId, activityLog, nextLogId);
  include TaskApi(accessControlState, tasks, taskComments, nextTaskId, nextCommentId, activityLog, nextLogId);
  include DocumentApi(accessControlState, documents, documentVersions, nextDocumentId, nextDocVersionId, activityLog, nextLogId);
  include SecurityApi(accessControlState, activityLog, nextLogId, pins);
  include ViewerDepartmentApi(accessControlState, viewers);
  include DepartmentApi(accessControlState, departments, employees, nextDepartmentId);
  include DashboardApi(accessControlState, employees, departments, attendance, leaveRequests, payrollRecords, tasks, documents);
};
