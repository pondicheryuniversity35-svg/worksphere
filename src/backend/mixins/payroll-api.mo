// mixins/payroll-api.mo — Payroll public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import PayrollTypes "../types/payroll";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";
import PayrollLib "../lib/payroll";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  payrollRecords : Map.Map<PayrollTypes.PayrollId, PayrollTypes.PayrollRecord>,
  employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
  salaryStructures : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>,
  nextPayrollId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  public shared ({ caller }) func generateMonthlyPayroll(month : CommonTypes.MonthText) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can generate payroll");
    };
    let allEmployees = employees.values().toArray();
    let newNextId = PayrollLib.generateMonthlyPayroll(
      payrollRecords, nextPayrollId.value, allEmployees, salaryStructures, month, Time.now()
    );
    let generated : Nat = if (newNextId >= nextPayrollId.value) (newNextId - nextPayrollId.value : Nat) else 0;
    nextPayrollId.value := newNextId;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #generatePayroll,
      null, "Generated payroll for month: " # month # " (" # generated.toText() # " records)", Time.now(),
    );
    generated;
  };

  public shared ({ caller }) func finalizePayrollMonth(month : CommonTypes.MonthText) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can finalize payroll");
    };
    let count = PayrollLib.finalizeMonth(payrollRecords, month);
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #finalizePayroll,
      null, "Finalized payroll for month: " # month # " (" # count.toText() # " records)", Time.now(),
    );
    count;
  };

  public query ({ caller }) func getPayslip(
    employeeId : EmployeeTypes.EmployeeId,
    month : CommonTypes.MonthText,
  ) : async ?PayrollTypes.PayslipDetail {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PayrollLib.getPayslip(payrollRecords, salaryStructures, employees, employeeId, month);
  };

  public query ({ caller }) func getPayrollByMonth(month : CommonTypes.MonthText) : async [PayrollTypes.PayrollRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PayrollLib.getByMonth(payrollRecords, month);
  };

  public query ({ caller }) func getSalaryHistory(employeeId : EmployeeTypes.EmployeeId) : async [PayrollTypes.PayrollRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PayrollLib.salaryHistory(payrollRecords, employeeId);
  };

  public query ({ caller }) func exportPayroll() : async [PayrollTypes.PayrollRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    payrollRecords.values().toArray();
  };
};
