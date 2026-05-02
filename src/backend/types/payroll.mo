// types/payroll.mo — Payroll domain types
import CommonTypes "common";
import EmployeeTypes "employee";

module {
  public type PayrollId = Nat;

  public type PayrollStatus = { #draft; #finalized };

  public type PayrollRecord = {
    id : PayrollId;
    employeeId : EmployeeTypes.EmployeeId;
    month : CommonTypes.MonthText; // "YYYYMM"
    grossSalary : Nat;
    totalDeductions : Nat;
    netSalary : Nat;
    status : PayrollStatus;
    generatedAt : CommonTypes.Timestamp;
  };

  public type PayslipDetail = {
    record_ : PayrollRecord;
    structure : EmployeeTypes.SalaryStructure;
    employeeName : Text;
    department : Text;
    designation : Text;
  };
};
