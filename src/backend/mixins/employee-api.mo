// mixins/employee-api.mo — Employee Management public API
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import EmployeeTypes "../types/employee";
import EmployeeLib "../lib/employee";
import SecurityLib "../lib/security";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
  benchRecords : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.BenchRecord>,
  salaryStructures : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>,
  nextEmployeeId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  // --- Employee CRUD ---

  public shared ({ caller }) func createEmployee(input : EmployeeTypes.EmployeeInput) : async EmployeeTypes.EmployeeId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create employees");
    };
    let emp = EmployeeLib.create(employees, nextEmployeeId.value, input);
    nextEmployeeId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #createEmployee,
      ?emp.id.toText(), "Created employee: " # emp.name, Time.now(),
    );
    emp.id;
  };

  public query ({ caller }) func getEmployee(id : EmployeeTypes.EmployeeId) : async ?EmployeeTypes.Employee {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EmployeeLib.getById(employees, id);
  };

  public query ({ caller }) func listEmployees() : async [EmployeeTypes.Employee] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    EmployeeLib.listAll(employees, benchRecords, isAdmin);
  };

  public query ({ caller }) func searchEmployees(filter : EmployeeTypes.EmployeeFilter) : async [EmployeeTypes.Employee] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    EmployeeLib.filter(employees, benchRecords, filter, isAdmin);
  };

  public shared ({ caller }) func updateEmployee(id : EmployeeTypes.EmployeeId, input : EmployeeTypes.EmployeeInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update employees");
    };
    let ok = EmployeeLib.update(employees, id, input);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #updateEmployee,
        ?id.toText(), "Updated employee id: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public shared ({ caller }) func deleteEmployee(id : EmployeeTypes.EmployeeId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete employees");
    };
    // Hard-delete benched employees; soft-delete active/inactive ones
    let isBenched = (benchRecords.get(id) != null);
    let ok = if (isBenched) {
      EmployeeLib.hardDeleteBenched(employees, benchRecords, id)
    } else {
      EmployeeLib.softDelete(employees, id)
    };
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #deleteEmployee,
        ?id.toText(), "Deleted employee id: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public shared ({ caller }) func bulkImportEmployees(inputs : [EmployeeTypes.EmployeeInput]) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can bulk import employees");
    };
    let newNextId = EmployeeLib.bulkImport(employees, nextEmployeeId.value, inputs);
    let imported : Nat = if (newNextId >= nextEmployeeId.value) (newNextId - nextEmployeeId.value : Nat) else 0;
    nextEmployeeId.value := newNextId;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #createEmployee,
      null, "Bulk imported " # imported.toText() # " employees", Time.now(),
    );
    imported;
  };

  // --- Benching ---

  public shared ({ caller }) func benchEmployee(id : EmployeeTypes.EmployeeId, reason : ?Text) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can bench employees");
    };
    let ok = EmployeeLib.benchEmployee(employees, benchRecords, id, reason);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #deleteEmployee,
        ?id.toText(), "Benched employee id: " # id.toText(), Time.now(),
      );
      #ok id;
    } else {
      #err ("Employee not found: " # id.toText());
    };
  };

  public shared ({ caller }) func restoreEmployee(id : EmployeeTypes.EmployeeId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can restore employees");
    };
    let ok = EmployeeLib.restoreEmployee(benchRecords, id);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #updateEmployee,
        ?id.toText(), "Restored benched employee id: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public query ({ caller }) func listBenchedEmployees() : async [(EmployeeTypes.Employee, EmployeeTypes.BenchRecord)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view full benched employee details");
    };
    EmployeeLib.listBenched(employees, benchRecords);
  };

  public query ({ caller }) func listBenchedEmployeesPublic() : async [EmployeeTypes.EmployeePublicInfo] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EmployeeLib.listBenchedPublic(employees, benchRecords);
  };

  public shared ({ caller }) func cleanupBenchedEmployees() : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can trigger benched employee cleanup");
    };
    let count = EmployeeLib.cleanupBenchedEmployees(employees, benchRecords);
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #deleteEmployee,
      null, "Cleanup removed " # count.toText() # " expired benched employees", Time.now(),
    );
    count;
  };

  // --- Salary Structure ---

  public shared ({ caller }) func saveSalaryStructure(s : EmployeeTypes.SalaryStructure) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update salary structures");
    };
    EmployeeLib.saveSalaryStructure(salaryStructures, s);
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #updateEmployee,
      ?s.employeeId.toText(),
      "Updated salary structure for employee: " # s.employeeId.toText(), Time.now(),
    );
  };

  public query ({ caller }) func getSalaryStructure(employeeId : EmployeeTypes.EmployeeId) : async ?EmployeeTypes.SalaryStructure {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EmployeeLib.getSalaryStructure(salaryStructures, employeeId);
  };
};
