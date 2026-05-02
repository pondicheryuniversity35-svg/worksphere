// lib/payroll.mo — Payroll domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import PayrollTypes "../types/payroll";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";

module {
  public type PayrollMap = Map.Map<PayrollTypes.PayrollId, PayrollTypes.PayrollRecord>;

  // Compute payroll figures from salary structure
  func computePayroll(s : EmployeeTypes.SalaryStructure) : (Nat, Nat, Nat) {
    let gross = s.base + s.hra + s.da + s.otherAllowances;
    let deductions = s.taxDeduction + s.insuranceDeduction + s.loanDeduction + s.otherDeductions;
    let net : Nat = if (deductions >= gross) 0 else (gross - deductions : Nat);
    (gross, deductions, net);
  };

  // Generate payroll entries for all active employees for a given month
  // Returns new nextId after all inserts
  public func generateMonthlyPayroll(
    payrollMap : PayrollMap,
    nextId : Nat,
    employees : [EmployeeTypes.Employee],
    structures : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>,
    month : CommonTypes.MonthText,
    now : CommonTypes.Timestamp,
  ) : Nat {
    var currentId = nextId;
    for (emp in employees.values()) {
      switch (emp.status) {
        case (#active) {
          // Skip if record already exists for this employee+month
          var exists = false;
          for ((_, pr) in payrollMap.entries()) {
            if (pr.employeeId == emp.id and pr.month == month) {
              exists := true;
            };
          };
          if (not exists) {
            let (gross, deductions, net) = switch (structures.get(emp.id)) {
              case (?s) computePayroll(s);
              case null {
                // Fallback: use base salary only
                (emp.salary, 0, emp.salary);
              };
            };
            let record : PayrollTypes.PayrollRecord = {
              id = currentId;
              employeeId = emp.id;
              month;
              grossSalary = gross;
              totalDeductions = deductions;
              netSalary = net;
              status = #draft;
              generatedAt = now;
            };
            payrollMap.add(currentId, record);
            currentId += 1;
          };
        };
        case (#inactive) {};
      };
    };
    currentId;
  };

  // Finalize all draft payroll records for a month
  // Returns number of records finalized
  public func finalizeMonth(
    payrollMap : PayrollMap,
    month : CommonTypes.MonthText,
  ) : Nat {
    var count = 0;
    for ((id, pr) in payrollMap.entries()) {
      if (pr.month == month) {
        switch (pr.status) {
          case (#draft) {
            payrollMap.add(id, { pr with status = #finalized });
            count += 1;
          };
          case (#finalized) {};
        };
      };
    };
    count;
  };

  // Get payslip detail for employee + month
  public func getPayslip(
    payrollMap : PayrollMap,
    structures : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>,
    employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
    employeeId : EmployeeTypes.EmployeeId,
    month : CommonTypes.MonthText,
  ) : ?PayrollTypes.PayslipDetail {
    var found : ?PayrollTypes.PayrollRecord = null;
    for ((_, pr) in payrollMap.entries()) {
      if (pr.employeeId == employeeId and pr.month == month) {
        found := ?pr;
      };
    };
    switch (found) {
      case null null;
      case (?pr) {
        switch (employees.get(employeeId)) {
          case null null;
          case (?emp) {
            let structure = switch (structures.get(employeeId)) {
              case (?s) s;
              case null {
                {
                  employeeId;
                  base = emp.salary;
                  hra = 0;
                  da = 0;
                  otherAllowances = 0;
                  taxDeduction = 0;
                  insuranceDeduction = 0;
                  loanDeduction = 0;
                  otherDeductions = 0;
                };
              };
            };
            ?{
              record_ = pr;
              structure;
              employeeName = emp.name;
              department = emp.department;
              designation = emp.designation;
            };
          };
        };
      };
    };
  };

  // Salary history for an employee (all months)
  public func salaryHistory(
    payrollMap : PayrollMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [PayrollTypes.PayrollRecord] {
    let results = List.empty<PayrollTypes.PayrollRecord>();
    for ((_, pr) in payrollMap.entries()) {
      if (pr.employeeId == employeeId) {
        results.add(pr);
      };
    };
    results.toArray();
  };

  // Get all payroll records for a given month
  public func getByMonth(
    payrollMap : PayrollMap,
    month : CommonTypes.MonthText,
  ) : [PayrollTypes.PayrollRecord] {
    let results = List.empty<PayrollTypes.PayrollRecord>();
    for ((_, pr) in payrollMap.entries()) {
      if (pr.month == month) {
        results.add(pr);
      };
    };
    results.toArray();
  };
};
