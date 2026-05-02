// mixins/security-api.mo — Security, Activity Log, and Settings public API
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import SecurityTypes "../types/security";
import CommonTypes "../types/common";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
  pins : Map.Map<CommonTypes.UserId, SecurityTypes.PinRecord>,
) {
  // --- Activity Log ---

  public query ({ caller }) func queryActivityLog(filter : SecurityTypes.ActivityLogFilter) : async [SecurityTypes.ActivityLogEntry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view activity log");
    };
    SecurityLib.queryLog(activityLog, filter);
  };

  // --- PIN Management ---

  public shared ({ caller }) func savePin(hashedPin : Blob) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SecurityLib.savePin(pins, caller, hashedPin);
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #updatePin,
      null, "PIN updated", Time.now(),
    );
  };

  public query ({ caller }) func verifyPin(hashedPin : Blob) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    SecurityLib.verifyPin(pins, caller, hashedPin);
  };

  // --- Backup / Restore ---
  // Backup exports a timestamp + version marker; actual state is on-chain.
  // Full backup/restore not implemented (state is on-chain, no serialization needed).

  public query ({ caller }) func exportBackup() : async SecurityTypes.BackupData {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can export backup");
    };
    {
      exportedAt = Time.now();
      version = "1.0";
      payload = "WorkSphere canister state is stored on-chain. Use snapshot/backup tools for full state export.";
    };
  };

  public shared ({ caller }) func importBackup(backup : SecurityTypes.BackupData) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can import backup");
    };
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #restoreBackup,
      null, "Backup import attempted (version: " # backup.version # ")", Time.now(),
    );
    // On-chain state restoration via this API is not supported.
    // Return false to indicate that full restore is not implemented via this endpoint.
    false;
  };
};
