// types/attendance.mo — Attendance domain types
import CommonTypes "common";
import EmployeeTypes "employee";

module {
  public type AttendanceStatus = { #present; #absent; #leave; #halfDay };

  public type AttendanceRecord = {
    id : Nat;
    employeeId : EmployeeTypes.EmployeeId;
    date : CommonTypes.DateText;
    status : AttendanceStatus;
    arrivalTime : ?Text; // "HH:MM" optional
    notes : ?Text;
    isLate : Bool; // arrival after 09:00
  };

  public type AttendanceInput = {
    employeeId : EmployeeTypes.EmployeeId;
    date : CommonTypes.DateText;
    status : AttendanceStatus;
    arrivalTime : ?Text;
    notes : ?Text;
  };

  public type MonthlySummary = {
    employeeId : EmployeeTypes.EmployeeId;
    month : CommonTypes.MonthText;
    presentCount : Nat;
    absentCount : Nat;
    leaveCount : Nat;
    halfDayCount : Nat;
    attendancePercent : Nat; // 0–100
  };
};
