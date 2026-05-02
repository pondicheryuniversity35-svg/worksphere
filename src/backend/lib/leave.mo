// lib/leave.mo — Leave Management domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import LeaveTypes "../types/leave";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";

module {
  public type LeaveTypeMap = Map.Map<LeaveTypes.LeaveTypeId, LeaveTypes.LeaveType>;
  public type LeaveRequestMap = Map.Map<LeaveTypes.LeaveRequestId, LeaveTypes.LeaveRequest>;

  // Create a leave type
  public func createLeaveType(
    types_ : LeaveTypeMap,
    nextId : Nat,
    name : Text,
    annualQuota : Nat,
  ) : LeaveTypes.LeaveType {
    let lt : LeaveTypes.LeaveType = { id = nextId; name; annualQuota };
    types_.add(nextId, lt);
    lt;
  };

  // List all leave types
  public func listLeaveTypes(types_ : LeaveTypeMap) : [LeaveTypes.LeaveType] {
    types_.values().toArray();
  };

  // Submit a leave request
  public func submitRequest(
    requests : LeaveRequestMap,
    nextId : Nat,
    input : LeaveTypes.LeaveRequestInput,
    now : CommonTypes.Timestamp,
  ) : LeaveTypes.LeaveRequest {
    let req : LeaveTypes.LeaveRequest = {
      id = nextId;
      employeeId = input.employeeId;
      leaveTypeId = input.leaveTypeId;
      startDate = input.startDate;
      endDate = input.endDate;
      days = input.days;
      reason = input.reason;
      status = #pending;
      approvalNote = null;
      appliedAt = now;
    };
    requests.add(nextId, req);
    req;
  };

  // Approve or reject a leave request (admin only)
  public func updateRequestStatus(
    requests : LeaveRequestMap,
    requestId : LeaveTypes.LeaveRequestId,
    status : LeaveTypes.LeaveStatus,
    approvalNote : ?Text,
  ) : Bool {
    switch (requests.get(requestId)) {
      case null false;
      case (?req) {
        requests.add(requestId, { req with status; approvalNote });
        true;
      };
    };
  };

  // Get leave balance per employee per type (annual quota minus approved days)
  public func getBalance(
    requests : LeaveRequestMap,
    types_ : LeaveTypeMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [LeaveTypes.LeaveBalance] {
    let balances = List.empty<LeaveTypes.LeaveBalance>();
    for ((_, lt) in types_.entries()) {
      var used = 0;
      for ((_, req) in requests.entries()) {
        if (req.employeeId == employeeId and req.leaveTypeId == lt.id) {
          switch (req.status) {
            case (#approved) { used += req.days };
            case _ {};
          };
        };
      };
      let remaining : Nat = if (used >= lt.annualQuota) 0 else (lt.annualQuota - used : Nat);
      balances.add({
        employeeId;
        leaveTypeId = lt.id;
        leaveTypeName = lt.name;
        annualQuota = lt.annualQuota;
        usedDays = used;
        remainingDays = remaining;
      });
    };
    balances.toArray();
  };

  // Get all pending leave requests
  public func getPendingRequests(
    requests : LeaveRequestMap,
  ) : [LeaveTypes.LeaveRequest] {
    let results = List.empty<LeaveTypes.LeaveRequest>();
    for ((_, req) in requests.entries()) {
      switch (req.status) {
        case (#pending) results.add(req);
        case _ {};
      };
    };
    results.toArray();
  };

  // Get all requests for an employee
  public func getByEmployee(
    requests : LeaveRequestMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [LeaveTypes.LeaveRequest] {
    let results = List.empty<LeaveTypes.LeaveRequest>();
    for ((_, req) in requests.entries()) {
      if (req.employeeId == employeeId) {
        results.add(req);
      };
    };
    results.toArray();
  };
};
