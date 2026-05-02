// mixins/viewer-department-api.mo — Viewer account management with department assignment
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import SecurityTypes "../types/security";
import CommonTypes "../types/common";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  viewers : SecurityLib.ViewerAccountMap,
) {
  // --- Viewer Account CRUD (admin only) ---

  /// Create or update a viewer account. The hashedPassword should be SHA-256 hashed on the client.
  public shared ({ caller }) func upsertViewerAccount(input : SecurityTypes.ViewerAccountInput) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can manage viewer accounts");
    };
    SecurityLib.upsertViewerAccount(viewers, input, Time.now());
    #ok(0);
  };

  /// Delete a viewer account.
  public shared ({ caller }) func deleteViewerAccount(viewerId : Text) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete viewer accounts");
    };
    if (SecurityLib.deleteViewerAccount(viewers, viewerId)) {
      #ok(0);
    } else {
      #err("Viewer not found");
    };
  };

  /// List all viewer accounts (admin only, no passwords exposed).
  public query ({ caller }) func listViewerAccounts() : async [SecurityTypes.ViewerInfo] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list viewer accounts");
    };
    SecurityLib.listViewerAccounts(viewers);
  };

  /// Assign (or clear) the department for a viewer account.
  /// Pass null for department to remove the assignment.
  public shared ({ caller }) func assignViewerDepartment(viewerId : Text, department : ?Text) : async CommonTypes.OpResult {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign viewer departments");
    };
    if (SecurityLib.assignViewerDepartment(viewers, viewerId, department)) {
      #ok(0);
    } else {
      #err("Viewer not found");
    };
  };

  /// Get all viewers assigned to a department. Returns basic info (no passwords).
  public query ({ caller }) func getViewersByDepartment(departmentId : Text) : async [SecurityTypes.ViewerInfo] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can query viewers by department");
    };
    SecurityLib.getViewersByDepartment(viewers, departmentId);
  };

  /// Viewer self-authentication: email + hashed password → ViewerInfo on success.
  /// Returns null if credentials are invalid.
  public query func authenticateViewer(email : Text, hashedPassword : Blob) : async ?SecurityTypes.ViewerInfo {
    SecurityLib.authenticateViewer(viewers, email, hashedPassword);
  };
};
