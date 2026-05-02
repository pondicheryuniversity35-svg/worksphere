// lib/security.mo — Security, activity log, and settings logic
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import SecurityTypes "../types/security";
import CommonTypes "../types/common";

module {
  public type ActivityLogList = List.List<SecurityTypes.ActivityLogEntry>;
  public type PinMap = Map.Map<CommonTypes.UserId, SecurityTypes.PinRecord>;
  public type ViewerAccountMap = Map.Map<Text, SecurityTypes.ViewerAccount>;

  // Record an activity log entry; returns new nextId
  public func logAction(
    log : ActivityLogList,
    nextId : Nat,
    actorId : CommonTypes.UserId,
    actionType : SecurityTypes.ActionType,
    objectId : ?Text,
    description : Text,
    now : CommonTypes.Timestamp,
  ) : Nat {
    let entry : SecurityTypes.ActivityLogEntry = {
      id = nextId;
      timestamp = now;
      actorPrincipal = actorId;
      actionType;
      objectId;
      description;
    };
    log.add(entry);
    nextId + 1;
  };

  // Query activity log with optional filters
  public func queryLog(
    log : ActivityLogList,
    filter : SecurityTypes.ActivityLogFilter,
  ) : [SecurityTypes.ActivityLogEntry] {
    let results = List.empty<SecurityTypes.ActivityLogEntry>();
    for (entry in log.values()) {
      let fromOk = switch (filter.fromTimestamp) {
        case (?from) entry.timestamp >= from;
        case null true;
      };
      let toOk = switch (filter.toTimestamp) {
        case (?to) entry.timestamp <= to;
        case null true;
      };
      let actorOk = switch (filter.actorPrincipal) {
        case (?p) Principal.equal(entry.actorPrincipal, p);
        case null true;
      };
      let typeOk = switch (filter.actionType) {
        case (?at) actionTypeEqual(at, entry.actionType);
        case null true;
      };
      if (fromOk and toOk and actorOk and typeOk) {
        results.add(entry);
      };
    };
    results.toArray();
  };

  // Helper: compare action types
  func actionTypeEqual(a : SecurityTypes.ActionType, b : SecurityTypes.ActionType) : Bool {
    switch (a, b) {
      case (#createEmployee, #createEmployee) true;
      case (#updateEmployee, #updateEmployee) true;
      case (#deleteEmployee, #deleteEmployee) true;
      case (#markAttendance, #markAttendance) true;
      case (#submitLeave, #submitLeave) true;
      case (#approveLeave, #approveLeave) true;
      case (#rejectLeave, #rejectLeave) true;
      case (#generatePayroll, #generatePayroll) true;
      case (#finalizePayroll, #finalizePayroll) true;
      case (#createReviewCycle, #createReviewCycle) true;
      case (#createReview, #createReview) true;
      case (#updateReview, #updateReview) true;
      case (#createTask, #createTask) true;
      case (#updateTask, #updateTask) true;
      case (#deleteTask, #deleteTask) true;
      case (#uploadDocument, #uploadDocument) true;
      case (#deleteDocument, #deleteDocument) true;
      case (#updateSettings, #updateSettings) true;
      case (#assignRole, #assignRole) true;
      case (#updatePassword, #updatePassword) true;
      case (#updatePin, #updatePin) true;
      case (#restoreBackup, #restoreBackup) true;
      case (#other(x), #other(y)) x == y;
      case _ false;
    };
  };

  // Save hashed PIN for a user
  public func savePin(
    pins : PinMap,
    principal : CommonTypes.UserId,
    hashedPin : Blob,
  ) {
    pins.add(principal, { principal; hashedPin });
  };

  // Verify PIN by comparing hashes
  public func verifyPin(
    pins : PinMap,
    principal : CommonTypes.UserId,
    hashedPin : Blob,
  ) : Bool {
    switch (pins.get(principal)) {
      case null false;
      case (?rec) rec.hashedPin == hashedPin;
    };
  };

  // --- Viewer Account helpers ---

  // Create or replace a viewer account
  public func upsertViewerAccount(
    viewers : ViewerAccountMap,
    input : SecurityTypes.ViewerAccountInput,
    now : CommonTypes.Timestamp,
  ) {
    let existing = viewers.get(input.id);
    let account : SecurityTypes.ViewerAccount = switch (existing) {
      case (?acc) { { acc with name = input.name; email = input.email; hashedPassword = input.hashedPassword } };
      case null {
        { id = input.id; name = input.name; email = input.email; hashedPassword = input.hashedPassword; department = null; createdAt = now };
      };
    };
    viewers.add(input.id, account);
  };

  // Assign or clear a viewer's department
  public func assignViewerDepartment(
    viewers : ViewerAccountMap,
    viewerId : Text,
    department : ?Text,
  ) : Bool {
    switch (viewers.get(viewerId)) {
      case null false;
      case (?acc) {
        viewers.add(viewerId, { acc with department });
        true;
      };
    };
  };

  // Get all viewers in a given department
  public func getViewersByDepartment(
    viewers : ViewerAccountMap,
    departmentId : Text,
  ) : [SecurityTypes.ViewerInfo] {
    let results = List.empty<SecurityTypes.ViewerInfo>();
    for ((_, acc) in viewers.entries()) {
      switch (acc.department) {
        case (?d) {
          if (d == departmentId) {
            results.add({ id = acc.id; name = acc.name; email = acc.email; department = acc.department });
          };
        };
        case null {};
      };
    };
    results.toArray();
  };

  // Project to ViewerInfo (strips sensitive fields)
  public func toViewerInfo(acc : SecurityTypes.ViewerAccount) : SecurityTypes.ViewerInfo {
    { id = acc.id; name = acc.name; email = acc.email; department = acc.department };
  };

  // List all viewer accounts (as ViewerInfo — no password exposed)
  public func listViewerAccounts(viewers : ViewerAccountMap) : [SecurityTypes.ViewerInfo] {
    viewers.values().map<SecurityTypes.ViewerAccount, SecurityTypes.ViewerInfo>(toViewerInfo).toArray();
  };

  // Authenticate viewer: verify email + hashed password, return ViewerInfo on success
  public func authenticateViewer(
    viewers : ViewerAccountMap,
    email : Text,
    hashedPassword : Blob,
  ) : ?SecurityTypes.ViewerInfo {
    for ((_, acc) in viewers.entries()) {
      if (acc.email == email and acc.hashedPassword == hashedPassword) {
        return ?toViewerInfo(acc);
      };
    };
    null;
  };

  // Delete a viewer account
  public func deleteViewerAccount(viewers : ViewerAccountMap, viewerId : Text) : Bool {
    switch (viewers.get(viewerId)) {
      case null false;
      case (?_) { viewers.remove(viewerId); true };
    };
  };
};
