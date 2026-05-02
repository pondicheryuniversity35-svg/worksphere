// mixins/performance-api.mo — Performance Management public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import PerformanceTypes "../types/performance";
import EmployeeTypes "../types/employee";
import PerformanceLib "../lib/performance";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  reviewCycles : Map.Map<PerformanceTypes.ReviewCycleId, PerformanceTypes.ReviewCycle>,
  performanceReviews : Map.Map<PerformanceTypes.PerformanceReviewId, PerformanceTypes.PerformanceReview>,
  nextCycleId : { var value : Nat },
  nextReviewId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  public shared ({ caller }) func createReviewCycle(input : PerformanceTypes.ReviewCycleInput) : async PerformanceTypes.ReviewCycleId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create review cycles");
    };
    let cycle = PerformanceLib.createCycle(reviewCycles, nextCycleId.value, input);
    nextCycleId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #createReviewCycle,
      ?cycle.id.toText(), "Created review cycle: " # input.name, Time.now(),
    );
    cycle.id;
  };

  public query ({ caller }) func listReviewCycles() : async [PerformanceTypes.ReviewCycle] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PerformanceLib.listCycles(reviewCycles);
  };

  public shared ({ caller }) func createPerformanceReview(input : PerformanceTypes.PerformanceReviewInput) : async PerformanceTypes.PerformanceReviewId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let review = PerformanceLib.createReview(performanceReviews, nextReviewId.value, input, caller, Time.now());
    nextReviewId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #createReview,
      ?review.id.toText(),
      "Created performance review for employee: " # input.employeeId.toText(), Time.now(),
    );
    review.id;
  };

  public shared ({ caller }) func updatePerformanceReview(
    id : PerformanceTypes.PerformanceReviewId,
    input : PerformanceTypes.PerformanceReviewInput,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let ok = PerformanceLib.updateReview(performanceReviews, id, input, Time.now());
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #updateReview,
        ?id.toText(), "Updated performance review: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public query ({ caller }) func getReviewsByEmployee(employeeId : EmployeeTypes.EmployeeId) : async [PerformanceTypes.PerformanceReview] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PerformanceLib.getByEmployee(performanceReviews, employeeId);
  };

  public query ({ caller }) func getReviewsByCycle(cycleId : PerformanceTypes.ReviewCycleId) : async [PerformanceTypes.PerformanceReview] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    PerformanceLib.getByCycle(performanceReviews, cycleId);
  };

  public query ({ caller }) func exportPerformanceReviews() : async [PerformanceTypes.PerformanceReview] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    performanceReviews.values().toArray();
  };
};
