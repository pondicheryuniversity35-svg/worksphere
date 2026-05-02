// lib/employee.mo — Employee domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import EmployeeTypes "../types/employee";
import Time "mo:core/Time";

module {
  // --- Type aliases for clarity ---
  public type EmployeeMap = Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.Employee>;
  public type SalaryStructureMap = Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.SalaryStructure>;
  public type BenchMap = Map.Map<EmployeeTypes.EmployeeId, EmployeeTypes.BenchRecord>;

  // Create a new employee record with the next available id
  public func create(
    employees : EmployeeMap,
    nextId : Nat,
    input : EmployeeTypes.EmployeeInput,
  ) : EmployeeTypes.Employee {
    let emp : EmployeeTypes.Employee = {
      id = nextId;
      name = input.name;
      email = input.email;
      phone = input.phone;
      department = input.department;
      designation = input.designation;
      hireDate = input.hireDate;
      salary = input.salary;
      status = input.status;
      address = input.address;
      bankAccount = input.bankAccount;
      profileImageAsset = input.profileImageAsset;
    };
    employees.add(nextId, emp);
    emp;
  };

  // Retrieve an employee by id
  public func getById(
    employees : EmployeeMap,
    id : EmployeeTypes.EmployeeId,
  ) : ?EmployeeTypes.Employee {
    employees.get(id);
  };

  // List all employees; non-admins don't see benched employees
  public func listAll(employees : EmployeeMap, benchRecords : BenchMap, isAdmin : Bool) : [EmployeeTypes.Employee] {
    if (isAdmin) {
      employees.values().toArray();
    } else {
      employees.values().filter(func(e) { benchRecords.get(e.id) == null }).toArray();
    };
  };

  // Filter employees by criteria
  public func filter(
    employees : EmployeeMap,
    benchRecords : BenchMap,
    f : EmployeeTypes.EmployeeFilter,
    isAdmin : Bool,
  ) : [EmployeeTypes.Employee] {
    let results = List.empty<EmployeeTypes.Employee>();
    for ((_, emp) in employees.entries()) {
      let isBenched = benchRecords.get(emp.id) != null;
      // Non-admins never see benched employees
      if (not isAdmin and isBenched) {} else {
        let nameMatch = switch (f.name) {
          case (?n) { emp.name.toLower().contains(#text (n.toLower())) };
          case null true;
        };
        let emailMatch = switch (f.email) {
          case (?e) { emp.email.toLower().contains(#text (e.toLower())) };
          case null true;
        };
        let deptMatch = switch (f.department) {
          case (?d) { emp.department.toLower().contains(#text (d.toLower())) };
          case null true;
        };
        let statusMatch = if (isBenched and not f.includeBenched and not isAdmin) {
          false
        } else {
          switch (f.status) {
            case (?s) { s == emp.status };
            case null true;
          };
        };
        if (nameMatch and emailMatch and deptMatch and statusMatch) {
          results.add(emp);
        };
      };
    };
    results.toArray();
  };

  // Update an existing employee record
  public func update(
    employees : EmployeeMap,
    id : EmployeeTypes.EmployeeId,
    input : EmployeeTypes.EmployeeInput,
  ) : Bool {
    switch (employees.get(id)) {
      case null false;
      case (?_existing) {
        let updated : EmployeeTypes.Employee = {
          id;
          name = input.name;
          email = input.email;
          phone = input.phone;
          department = input.department;
          designation = input.designation;
          hireDate = input.hireDate;
          salary = input.salary;
          status = input.status;
          address = input.address;
          bankAccount = input.bankAccount;
          profileImageAsset = input.profileImageAsset;
        };
        employees.add(id, updated);
        true;
      };
    };
  };

  // Soft-delete: set status to inactive
  public func softDelete(
    employees : EmployeeMap,
    id : EmployeeTypes.EmployeeId,
  ) : Bool {
    switch (employees.get(id)) {
      case null false;
      case (?emp) {
        employees.add(id, { emp with status = #inactive });
        true;
      };
    };
  };

  // Bulk import: insert array of inputs, returns new nextId after all inserts
  public func bulkImport(
    employees : EmployeeMap,
    nextId : Nat,
    inputs : [EmployeeTypes.EmployeeInput],
  ) : Nat {
    var currentId = nextId;
    for (input in inputs.values()) {
      let emp : EmployeeTypes.Employee = {
        id = currentId;
        name = input.name;
        email = input.email;
        phone = input.phone;
        department = input.department;
        designation = input.designation;
        hireDate = input.hireDate;
        salary = input.salary;
        status = input.status;
        address = input.address;
        bankAccount = input.bankAccount;
        profileImageAsset = input.profileImageAsset;
      };
      employees.add(currentId, emp);
      currentId += 1;
    };
    currentId;
  };

  // Bench an employee: adds to benchRecords map with timestamp and reason
  public func benchEmployee(
    employees : EmployeeMap,
    benchRecords : BenchMap,
    id : EmployeeTypes.EmployeeId,
    reason : ?Text,
  ) : Bool {
    switch (employees.get(id)) {
      case null false;
      case (?_emp) {
        let rec : EmployeeTypes.BenchRecord = {
          employeeId = id;
          benchDate = Time.now();
          reason;
        };
        benchRecords.add(id, rec);
        true;
      };
    };
  };

  // Restore a benched employee: removes from benchRecords
  public func restoreEmployee(
    benchRecords : BenchMap,
    id : EmployeeTypes.EmployeeId,
  ) : Bool {
    switch (benchRecords.get(id)) {
      case null false;
      case (?_) {
        benchRecords.remove(id);
        true;
      };
    };
  };

  // List only benched employees (for admin bench management view)
  public func listBenched(
    employees : EmployeeMap,
    benchRecords : BenchMap,
  ) : [(EmployeeTypes.Employee, EmployeeTypes.BenchRecord)] {
    let results = List.empty<(EmployeeTypes.Employee, EmployeeTypes.BenchRecord)>();
    for ((id, rec) in benchRecords.entries()) {
      switch (employees.get(id)) {
        case (?emp) { results.add((emp, rec)) };
        case null {};
      };
    };
    results.toArray();
  };

  // List benched employees as public info (for viewers — no sensitive data)
  public func listBenchedPublic(
    employees : EmployeeMap,
    benchRecords : BenchMap,
  ) : [EmployeeTypes.EmployeePublicInfo] {
    let results = List.empty<EmployeeTypes.EmployeePublicInfo>();
    for ((id, _rec) in benchRecords.entries()) {
      switch (employees.get(id)) {
        case (?e) {
          results.add({
            id = e.id;
            name = e.name;
            department = e.department;
            status = e.status;
            isBenched = true;
          });
        };
        case null {};
      };
    };
    results.toArray();
  };

  // Hard-delete a benched employee and remove their bench record
  public func hardDeleteBenched(
    employees : EmployeeMap,
    benchRecords : BenchMap,
    id : EmployeeTypes.EmployeeId,
  ) : Bool {
    switch (benchRecords.get(id)) {
      case null false;
      case (?_) {
        benchRecords.remove(id);
        employees.remove(id);
        true;
      };
    };
  };

  // Delete benched employees whose bench_date is older than 90 days (3 months)
  // Returns count of deleted employees
  public func cleanupBenchedEmployees(
    employees : EmployeeMap,
    benchRecords : BenchMap,
  ) : Nat {
    let ninetyDaysNs : Int = 7_776_000_000_000_000; // 90 days in nanoseconds
    let now = Time.now();
    var deleted = 0;
    let toDelete = List.empty<EmployeeTypes.EmployeeId>();
    for ((id, rec) in benchRecords.entries()) {
      if (now - rec.benchDate >= ninetyDaysNs) {
        toDelete.add(id);
      };
    };
    for (id in toDelete.values()) {
      benchRecords.remove(id);
      employees.remove(id);
      deleted += 1;
    };
    deleted;
  };

  // Salary structure helpers
  public func saveSalaryStructure(
    structures : SalaryStructureMap,
    s : EmployeeTypes.SalaryStructure,
  ) {
    structures.add(s.employeeId, s);
  };

  public func getSalaryStructure(
    structures : SalaryStructureMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : ?EmployeeTypes.SalaryStructure {
    structures.get(employeeId);
  };
};
