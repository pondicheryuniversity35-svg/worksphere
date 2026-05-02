// types/department.mo — Department domain types
import CommonTypes "common";

module {
  public type DepartmentId = Nat;

  public type Department = {
    id : DepartmentId;
    name : Text;
    description : ?Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type DepartmentInput = {
    name : Text;
    description : ?Text;
  };
};
