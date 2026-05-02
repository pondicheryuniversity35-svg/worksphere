// mixins/attendance-api.mo — Attendance public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AttendanceTypes "../types/attendance";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";
import AttendanceLib "../lib/attendance";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  attendance : Map.Map<Nat, AttendanceTypes.AttendanceRecord>,
  nextAttendanceId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  public shared ({ caller }) func markAttendance(input : AttendanceTypes.AttendanceInput) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can mark attendance");
    };
    let id = AttendanceLib.markAttendance(attendance, nextAttendanceId.value, input);
    // Only increment if new record was created (id == nextAttendanceId)
    if (id == nextAttendanceId.value) {
      nextAttendanceId.value += 1;
    };
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #markAttendance,
      ?input.employeeId.toText(),
      "Marked attendance for employee: " # input.employeeId.toText() # " on " # input.date,
      Time.now(),
    );
    id;
  };

  public query ({ caller }) func getAttendanceByEmployee(employeeId : EmployeeTypes.EmployeeId) : async [AttendanceTypes.AttendanceRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getByEmployee(attendance, employeeId);
  };

  public query ({ caller }) func getAttendanceByDate(date : CommonTypes.DateText) : async [AttendanceTypes.AttendanceRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getByDate(attendance, date);
  };

  public query ({ caller }) func getAttendanceByDateRange(
    employeeId : EmployeeTypes.EmployeeId,
    fromDate : CommonTypes.DateText,
    toDate : CommonTypes.DateText,
  ) : async [AttendanceTypes.AttendanceRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getByDateRange(attendance, employeeId, fromDate, toDate);
  };

  public query ({ caller }) func getAttendanceMonthlySummary(
    employeeId : EmployeeTypes.EmployeeId,
    month : CommonTypes.MonthText,
  ) : async AttendanceTypes.MonthlySummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.monthlySummary(attendance, employeeId, month);
  };

  public query ({ caller }) func exportAttendance() : async [AttendanceTypes.AttendanceRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    attendance.values().toArray();
  };
};
