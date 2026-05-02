// mixins/leave-api.mo — Leave Management public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import LeaveTypes "../types/leave";
import EmployeeTypes "../types/employee";
import LeaveLib "../lib/leave";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  leaveTypes : Map.Map<LeaveTypes.LeaveTypeId, LeaveTypes.LeaveType>,
  leaveRequests : Map.Map<LeaveTypes.LeaveRequestId, LeaveTypes.LeaveRequest>,
  nextLeaveTypeId : { var value : Nat },
  nextLeaveRequestId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  // --- Leave Types (admin CRUD) ---

  public shared ({ caller }) func createLeaveType(name : Text, annualQuota : Nat) : async LeaveTypes.LeaveTypeId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create leave types");
    };
    let lt = LeaveLib.createLeaveType(leaveTypes, nextLeaveTypeId.value, name, annualQuota);
    nextLeaveTypeId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #updateSettings,
      null, "Created leave type: " # name, Time.now(),
    );
    lt.id;
  };

  public query ({ caller }) func listLeaveTypes() : async [LeaveTypes.LeaveType] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    LeaveLib.listLeaveTypes(leaveTypes);
  };

  // --- Leave Requests ---

  public shared ({ caller }) func submitLeaveRequest(input : LeaveTypes.LeaveRequestInput) : async LeaveTypes.LeaveRequestId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let req = LeaveLib.submitRequest(leaveRequests, nextLeaveRequestId.value, input, Time.now());
    nextLeaveRequestId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #submitLeave,
      ?req.id.toText(),
      "Submitted leave request for employee: " # input.employeeId.toText(), Time.now(),
    );
    req.id;
  };

  public shared ({ caller }) func approveLeaveRequest(requestId : LeaveTypes.LeaveRequestId, note : ?Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve leave");
    };
    let ok = LeaveLib.updateRequestStatus(leaveRequests, requestId, #approved, note);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #approveLeave,
        ?requestId.toText(), "Approved leave request: " # requestId.toText(), Time.now(),
      );
    };
    ok;
  };

  public shared ({ caller }) func rejectLeaveRequest(requestId : LeaveTypes.LeaveRequestId, note : ?Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject leave");
    };
    let ok = LeaveLib.updateRequestStatus(leaveRequests, requestId, #rejected, note);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #rejectLeave,
        ?requestId.toText(), "Rejected leave request: " # requestId.toText(), Time.now(),
      );
    };
    ok;
  };

  public query ({ caller }) func getPendingLeaveRequests() : async [LeaveTypes.LeaveRequest] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    LeaveLib.getPendingRequests(leaveRequests);
  };

  public query ({ caller }) func getLeaveRequestsByEmployee(employeeId : EmployeeTypes.EmployeeId) : async [LeaveTypes.LeaveRequest] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    LeaveLib.getByEmployee(leaveRequests, employeeId);
  };

  public query ({ caller }) func getLeaveBalance(employeeId : EmployeeTypes.EmployeeId) : async [LeaveTypes.LeaveBalance] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    LeaveLib.getBalance(leaveRequests, leaveTypes, employeeId);
  };

  public query ({ caller }) func exportLeaveRequests() : async [LeaveTypes.LeaveRequest] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    leaveRequests.values().toArray();
  };
};
