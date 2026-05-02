// types/document.mo — Document Management domain types
import Storage "mo:caffeineai-object-storage/Storage";
import CommonTypes "common";
import EmployeeTypes "employee";

module {
  public type DocumentId = Nat;

  public type DocumentCategory = {
    #contract;
    #idProof;
    #certificate;
    #policy;
    #taxForm;
    #other;
  };

  public type Document = {
    id : DocumentId;
    name : Text;
    category : DocumentCategory;
    employeeId : ?EmployeeTypes.EmployeeId; // null = company-wide
    asset : Storage.ExternalBlob;
    uploadedBy : CommonTypes.UserId;
    uploadedAt : CommonTypes.Timestamp;
    description : Text;
    expiryDate : ?CommonTypes.DateText;
    version : Nat; // incremented on each upload
  };

  public type DocumentInput = {
    name : Text;
    category : DocumentCategory;
    employeeId : ?EmployeeTypes.EmployeeId;
    asset : Storage.ExternalBlob;
    description : Text;
    expiryDate : ?CommonTypes.DateText;
  };

  public type DocumentVersion = {
    documentId : DocumentId;
    version : Nat;
    asset : Storage.ExternalBlob;
    uploadedBy : CommonTypes.UserId;
    uploadedAt : CommonTypes.Timestamp;
  };
};
