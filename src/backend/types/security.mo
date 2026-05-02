// types/security.mo — Security, activity log, and settings domain types
import CommonTypes "common";

module {
  public type ActionType = {
    #createEmployee;
    #updateEmployee;
    #deleteEmployee;
    #markAttendance;
    #submitLeave;
    #approveLeave;
    #rejectLeave;
    #generatePayroll;
    #finalizePayroll;
    #createReviewCycle;
    #createReview;
    #updateReview;
    #createTask;
    #updateTask;
    #deleteTask;
    #uploadDocument;
    #deleteDocument;
    #updateSettings;
    #assignRole;
    #updatePassword;
    #updatePin;
    #restoreBackup;
    #other : Text;
  };

  public type ActivityLogEntry = {
    id : Nat;
    timestamp : CommonTypes.Timestamp;
    actorPrincipal : CommonTypes.UserId;
    actionType : ActionType;
    objectId : ?Text; // e.g. employeeId or documentId as Text
    description : Text;
  };

  // PIN stored as hashed bytes
  public type PinRecord = {
    principal : CommonTypes.UserId;
    hashedPin : Blob; // SHA-256 hash
  };

  public type ActivityLogFilter = {
    fromTimestamp : ?CommonTypes.Timestamp;
    toTimestamp : ?CommonTypes.Timestamp;
    actionType : ?ActionType;
    actorPrincipal : ?CommonTypes.UserId;
  };

  public type BackupData = {
    exportedAt : CommonTypes.Timestamp;
    version : Text;
    payload : Text; // JSON-serialized state
  };

  // Viewer account — created by admin, used for email/password login
  // department is an optional reference to a DepartmentId (stored as Text to avoid circular imports)
  public type ViewerAccount = {
    id : Text; // unique viewer id (e.g. UUID or sequential text)
    name : Text;
    email : Text;
    hashedPassword : Blob; // SHA-256 hash
    department : ?Text; // optional DepartmentId as Text
    createdAt : CommonTypes.Timestamp;
  };

  // Shared projection used in API responses (no hashed password exposed)
  public type ViewerInfo = {
    id : Text;
    name : Text;
    email : Text;
    department : ?Text;
  };

  public type ViewerAccountInput = {
    id : Text;
    name : Text;
    email : Text;
    hashedPassword : Blob;
  };
};
