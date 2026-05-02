// types/employee.mo — Employee Management domain types
import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";

module {
  public type EmployeeId = Nat;

  public type EmployeeStatus = { #active; #inactive };

  public type Employee = {
    id : EmployeeId;
    name : Text;
    email : Text;
    phone : Text;
    department : Text;
    designation : Text;
    hireDate : CommonTypes.DateText;
    salary : Nat; // base salary
    status : EmployeeStatus;
    address : Text;
    bankAccount : Text;
    profileImageAsset : ?Storage.ExternalBlob;
  };

  // Input type for create/update (no id)
  public type EmployeeInput = {
    name : Text;
    email : Text;
    phone : Text;
    department : Text;
    designation : Text;
    hireDate : CommonTypes.DateText;
    salary : Nat;
    status : EmployeeStatus;
    address : Text;
    bankAccount : Text;
    profileImageAsset : ?Storage.ExternalBlob;
  };

  // Bench metadata stored separately (avoids schema migration of Employee)
  public type BenchRecord = {
    employeeId : EmployeeId;
    benchDate : Int;       // nanosecond timestamp when benched
    reason : ?Text;        // termination reason
  };

  // Public-safe view for viewers: only non-sensitive fields
  public type EmployeePublicInfo = {
    id : EmployeeId;
    name : Text;
    department : Text;
    status : EmployeeStatus;
    isBenched : Bool;
  };

  public type EmployeeFilter = {
    name : ?Text;
    email : ?Text;
    department : ?Text;
    status : ?EmployeeStatus;
    includeBenched : Bool; // when true, include #benched employees in results
  };

  public type SalaryStructure = {
    employeeId : EmployeeId;
    base : Nat;
    hra : Nat;
    da : Nat;
    otherAllowances : Nat;
    taxDeduction : Nat;
    insuranceDeduction : Nat;
    loanDeduction : Nat;
    otherDeductions : Nat;
  };
};
