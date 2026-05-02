// types/common.mo — cross-cutting types shared across all HR domains
module {
  public type UserId = Principal;
  public type Timestamp = Int; // nanoseconds from Time.now()
  public type DateText = Text; // ISO 8601 date string "YYYY-MM-DD"
  public type MonthText = Text; // "YYYYMM"

  // Pagination
  public type PageParams = {
    offset : Nat;
    limit : Nat;
  };

  // Generic result wrapper for operations
  public type OpResult = {
    #ok : Nat; // returned id
    #err : Text;
  };
};
