// lib/department.mo — Department domain logic
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import DepartmentTypes "../types/department";

module {
  public type DepartmentMap = Map.Map<DepartmentTypes.DepartmentId, DepartmentTypes.Department>;

  public func create(
    departments : DepartmentMap,
    id : Nat,
    input : DepartmentTypes.DepartmentInput,
  ) : DepartmentTypes.Department {
    let dept : DepartmentTypes.Department = {
      id;
      name = input.name;
      description = input.description;
      createdAt = Time.now();
    };
    departments.add(id, dept);
    dept;
  };

  public func getById(
    departments : DepartmentMap,
    id : DepartmentTypes.DepartmentId,
  ) : ?DepartmentTypes.Department {
    departments.get(id);
  };

  public func listAll(departments : DepartmentMap) : [DepartmentTypes.Department] {
    let all = departments.values().toArray();
    all.sort(func(a, b) = Text.compare(a.name, b.name));
  };

  public func update(
    departments : DepartmentMap,
    id : DepartmentTypes.DepartmentId,
    input : DepartmentTypes.DepartmentInput,
  ) : Bool {
    switch (departments.get(id)) {
      case null false;
      case (?existing) {
        departments.add(id, { existing with name = input.name; description = input.description });
        true;
      };
    };
  };

  public func remove(
    departments : DepartmentMap,
    id : DepartmentTypes.DepartmentId,
  ) : Bool {
    switch (departments.get(id)) {
      case null false;
      case (?_) {
        departments.remove(id);
        true;
      };
    };
  };

  public func isReferencedByEmployee(
    departments : DepartmentMap,
    id : DepartmentTypes.DepartmentId,
  ) : Bool {
    switch (departments.get(id)) {
      case null false;
      case (?_) true;
    };
  };
};
