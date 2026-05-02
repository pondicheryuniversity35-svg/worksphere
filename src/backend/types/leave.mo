// types/leave.mo — Leave Management domain types
import CommonTypes "common";
import EmployeeTypes "employee";

module {
  public type LeaveTypeId = Nat;
  public type LeaveRequestId = Nat;

  public type LeaveType = {
    id : LeaveTypeId;
    name : Text;
    annualQuota : Nat;
  };

  public type LeaveStatus = { #pending; #approved; #rejected };

  public type LeaveRequest = {
    id : LeaveRequestId;
    employeeId : EmployeeTypes.EmployeeId;
    leaveTypeId : LeaveTypeId;
    startDate : CommonTypes.DateText;
    endDate : CommonTypes.DateText;
    days : Nat;
    reason : Text;
    status : LeaveStatus;
    approvalNote : ?Text;
    appliedAt : CommonTypes.Timestamp;
  };

  public type LeaveRequestInput = {
    employeeId : EmployeeTypes.EmployeeId;
    leaveTypeId : LeaveTypeId;
    startDate : CommonTypes.DateText;
    endDate : CommonTypes.DateText;
    days : Nat;
    reason : Text;
  };

  public type LeaveBalance = {
    employeeId : EmployeeTypes.EmployeeId;
    leaveTypeId : LeaveTypeId;
    leaveTypeName : Text;
    annualQuota : Nat;
    usedDays : Nat;
    remainingDays : Nat;
  };
};
