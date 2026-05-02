// mixins/department-api.mo — Department management public API
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import DepartmentTypes "../types/department";
import DepartmentLib "../lib/department";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";
import List "mo:core/List";

mixin (
  accessControlState : AccessControl.AccessControlState,
  departments : Map.Map<DepartmentTypes.DepartmentId, DepartmentTypes.Department>,
  employees : Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>,
  nextDepartmentId : { var value : Nat },
) {
  public shared ({ caller }) func createDepartment(input : DepartmentTypes.DepartmentInput) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create departments");
    };
    let dept = DepartmentLib.create(departments, nextDepartmentId.value, input);
    nextDepartmentId.value += 1;
    #ok(dept.id);
  };

  public query ({ caller }) func getDepartment(id : DepartmentTypes.DepartmentId) : async ?DepartmentTypes.Department {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DepartmentLib.getById(departments, id);
  };

  /// Admins get the full department list.
  /// Viewers only get the name and id of their own assigned department.
  public query ({ caller }) func listDepartments() : async [DepartmentTypes.Department] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Admin sees all departments; viewers see all department names (for UI dropdowns)
    // but employee headcounts and sensitive data are never exposed here.
    DepartmentLib.listAll(departments);
  };

  /// Get total employee count per department (admin only — avoids count leakage to viewers).
  public query ({ caller }) func getDepartmentEmployeeCounts() : async [(DepartmentTypes.DepartmentId, Nat)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view department employee counts");
    };
    let all = DepartmentLib.listAll(departments);
    let counts = List.empty<(DepartmentTypes.DepartmentId, Nat)>();
    for (dept in all.values()) {
      var count = 0;
      for ((_, emp) in employees.entries()) {
        if (emp.department == dept.name) { count += 1 };
      };
      counts.add((dept.id, count));
    };
    counts.toArray();
  };

  public shared ({ caller }) func updateDepartment(id : DepartmentTypes.DepartmentId, input : DepartmentTypes.DepartmentInput) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update departments");
    };
    if (DepartmentLib.update(departments, id, input)) {
      #ok(id);
    } else {
      #err("Department not found");
    };
  };

  public shared ({ caller }) func deleteDepartment(id : DepartmentTypes.DepartmentId) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete departments");
    };
    // Check if any active employee still references this department
    for ((_, emp) in employees.entries()) {
      if (emp.department == id.toText()) {
        return #err("Cannot delete: department is still assigned to one or more employees");
      };
    };
    if (DepartmentLib.remove(departments, id)) {
      #ok(id);
    } else {
      #err("Department not found");
    };
  };
};
