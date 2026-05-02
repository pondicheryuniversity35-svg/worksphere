// mixins/document-api.mo — Document Management public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import DocumentTypes "../types/document";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";
import DocumentLib "../lib/document";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  documents : Map.Map<DocumentTypes.DocumentId, DocumentTypes.Document>,
  documentVersions : Map.Map<Nat, DocumentTypes.DocumentVersion>,
  nextDocumentId : { var value : Nat },
  nextDocVersionId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  public shared ({ caller }) func uploadDocument(input : DocumentTypes.DocumentInput) : async DocumentTypes.DocumentId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let doc = DocumentLib.upload(
      documents, documentVersions,
      nextDocumentId.value, nextDocVersionId.value,
      input, caller, Time.now(),
    );
    nextDocumentId.value += 1;
    nextDocVersionId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #uploadDocument,
      ?doc.id.toText(), "Uploaded document: " # input.name, Time.now(),
    );
    doc.id;
  };

  public query ({ caller }) func getDocumentsByEmployee(employeeId : EmployeeTypes.EmployeeId) : async [DocumentTypes.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DocumentLib.getByEmployee(documents, employeeId);
  };

  public query ({ caller }) func getCompanyWideDocuments() : async [DocumentTypes.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DocumentLib.getCompanyWide(documents);
  };

  public query ({ caller }) func getDocumentsByCategory(category : DocumentTypes.DocumentCategory) : async [DocumentTypes.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DocumentLib.getByCategory(documents, category);
  };

  public shared ({ caller }) func deleteDocument(id : DocumentTypes.DocumentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete documents");
    };
    let ok = DocumentLib.delete_(documents, documentVersions, id);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #deleteDocument,
        ?id.toText(), "Deleted document: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public query ({ caller }) func getDocumentVersions(documentId : DocumentTypes.DocumentId) : async [DocumentTypes.DocumentVersion] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DocumentLib.getVersions(documentVersions, documentId);
  };

  public query ({ caller }) func getExpiringSoonDocuments(today : CommonTypes.DateText, withinDays : Nat) : async [DocumentTypes.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DocumentLib.getExpiringSoon(documents, today, withinDays);
  };

  public query ({ caller }) func exportDocuments() : async [DocumentTypes.Document] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    documents.values().toArray();
  };
};
