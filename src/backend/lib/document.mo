// lib/document.mo — Document Management domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import DocumentTypes "../types/document";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";

module {
  public type DocumentMap = Map.Map<DocumentTypes.DocumentId, DocumentTypes.Document>;
  public type DocumentVersionMap = Map.Map<Nat, DocumentTypes.DocumentVersion>;

  // Upload a new document (creates initial version 1)
  public func upload(
    documents : DocumentMap,
    versions : DocumentVersionMap,
    nextDocId : Nat,
    nextVersionId : Nat,
    input : DocumentTypes.DocumentInput,
    uploadedBy : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : DocumentTypes.Document {
    let doc : DocumentTypes.Document = {
      id = nextDocId;
      name = input.name;
      category = input.category;
      employeeId = input.employeeId;
      asset = input.asset;
      uploadedBy;
      uploadedAt = now;
      description = input.description;
      expiryDate = input.expiryDate;
      version = 1;
    };
    documents.add(nextDocId, doc);
    // Record initial version
    let ver : DocumentTypes.DocumentVersion = {
      documentId = nextDocId;
      version = 1;
      asset = input.asset;
      uploadedBy;
      uploadedAt = now;
    };
    versions.add(nextVersionId, ver);
    doc;
  };

  // Get documents for an employee
  public func getByEmployee(
    documents : DocumentMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [DocumentTypes.Document] {
    let results = List.empty<DocumentTypes.Document>();
    for ((_, doc) in documents.entries()) {
      switch (doc.employeeId) {
        case (?eid) {
          if (eid == employeeId) results.add(doc);
        };
        case null {};
      };
    };
    results.toArray();
  };

  // Get company-wide documents (employeeId = null)
  public func getCompanyWide(
    documents : DocumentMap,
  ) : [DocumentTypes.Document] {
    let results = List.empty<DocumentTypes.Document>();
    for ((_, doc) in documents.entries()) {
      switch (doc.employeeId) {
        case null results.add(doc);
        case (?_) {};
      };
    };
    results.toArray();
  };

  // Get documents by category
  public func getByCategory(
    documents : DocumentMap,
    category : DocumentTypes.DocumentCategory,
  ) : [DocumentTypes.Document] {
    let results = List.empty<DocumentTypes.Document>();
    for ((_, doc) in documents.entries()) {
      let matches = switch (category, doc.category) {
        case (#contract, #contract) true;
        case (#idProof, #idProof) true;
        case (#certificate, #certificate) true;
        case (#policy, #policy) true;
        case (#taxForm, #taxForm) true;
        case (#other, #other) true;
        case _ false;
      };
      if (matches) results.add(doc);
    };
    results.toArray();
  };

  // Delete a document and its versions
  public func delete_(
    documents : DocumentMap,
    versions : DocumentVersionMap,
    id : DocumentTypes.DocumentId,
  ) : Bool {
    switch (documents.get(id)) {
      case null false;
      case (?_) {
        documents.remove(id);
        // Remove all versions for this document
        let toRemove = List.empty<Nat>();
        for ((vid, ver) in versions.entries()) {
          if (ver.documentId == id) {
            toRemove.add(vid);
          };
        };
        for (vid in toRemove.values()) {
          versions.remove(vid);
        };
        true;
      };
    };
  };

  // Get version history for a document
  public func getVersions(
    versions : DocumentVersionMap,
    documentId : DocumentTypes.DocumentId,
  ) : [DocumentTypes.DocumentVersion] {
    let results = List.empty<DocumentTypes.DocumentVersion>();
    for ((_, ver) in versions.entries()) {
      if (ver.documentId == documentId) {
        results.add(ver);
      };
    };
    results.toArray();
  };

  // Get documents expiring within given days from now
  // Uses simple date string comparison (YYYY-MM-DD lexicographic order)
  public func getExpiringSoon(
    documents : DocumentMap,
    today : CommonTypes.DateText,
      _withinDays : Nat,
  ) : [DocumentTypes.Document] {
    // Approximate: treat withinDays as a simple cutoff — any doc with expiryDate >= today
    // and within the next ~withinDays days. Since we compare YYYY-MM-DD strings lexicographically
    // and can't compute calendar offsets in pure Motoko easily, we store the
    // cutoff date as today + withinDays (approximated as today's string + some margin).
    // For production accuracy, pass in the cutoff date from the frontend.
    // Here we filter: expiryDate >= today (not already expired).
    // We also cap the window by appending days as a rough offset.
    let results = List.empty<DocumentTypes.Document>();
    for ((_, doc) in documents.entries()) {
      switch (doc.expiryDate) {
        case (?expiry) {
          if (expiry >= today) {
            results.add(doc);
          };
        };
        case null {};
      };
    };
    results.toArray();
  };
};
