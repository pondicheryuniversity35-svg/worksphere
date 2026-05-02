// lib/performance.mo — Performance Management domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import PerformanceTypes "../types/performance";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";

module {
  public type ReviewCycleMap = Map.Map<PerformanceTypes.ReviewCycleId, PerformanceTypes.ReviewCycle>;
  public type PerformanceReviewMap = Map.Map<PerformanceTypes.PerformanceReviewId, PerformanceTypes.PerformanceReview>;

  // Create a review cycle
  public func createCycle(
    cycles : ReviewCycleMap,
    nextId : Nat,
    input : PerformanceTypes.ReviewCycleInput,
  ) : PerformanceTypes.ReviewCycle {
    let cycle : PerformanceTypes.ReviewCycle = {
      id = nextId;
      name = input.name;
      startDate = input.startDate;
      endDate = input.endDate;
      reviewType = input.reviewType;
    };
    cycles.add(nextId, cycle);
    cycle;
  };

  // List all review cycles
  public func listCycles(
    cycles : ReviewCycleMap,
  ) : [PerformanceTypes.ReviewCycle] {
    cycles.values().toArray();
  };

  // Compute average overall score from competency scores
  func avgScore(scores : [PerformanceTypes.CompetencyScore]) : Nat {
    if (scores.size() == 0) return 0;
    var total = 0;
    for (s in scores.values()) {
      total += s.score;
    };
    total / scores.size();
  };

  // Create a performance review
  public func createReview(
    reviews : PerformanceReviewMap,
    nextId : Nat,
    input : PerformanceTypes.PerformanceReviewInput,
    reviewerId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : PerformanceTypes.PerformanceReview {
    let overall = if (input.overallScore > 0) input.overallScore
                  else avgScore(input.competencyScores);
    let review : PerformanceTypes.PerformanceReview = {
      id = nextId;
      cycleId = input.cycleId;
      employeeId = input.employeeId;
      reviewerId;
      competencyScores = input.competencyScores;
      overallScore = overall;
      feedback = input.feedback;
      status = input.status;
      createdAt = now;
      updatedAt = now;
    };
    reviews.add(nextId, review);
    review;
  };

  // Update an existing performance review
  public func updateReview(
    reviews : PerformanceReviewMap,
    id : PerformanceTypes.PerformanceReviewId,
    input : PerformanceTypes.PerformanceReviewInput,
    now : CommonTypes.Timestamp,
  ) : Bool {
    switch (reviews.get(id)) {
      case null false;
      case (?existing) {
        let overall = if (input.overallScore > 0) input.overallScore
                      else avgScore(input.competencyScores);
        reviews.add(id, {
          existing with
          cycleId = input.cycleId;
          employeeId = input.employeeId;
          competencyScores = input.competencyScores;
          overallScore = overall;
          feedback = input.feedback;
          status = input.status;
          updatedAt = now;
        });
        true;
      };
    };
  };

  // Get all reviews for an employee
  public func getByEmployee(
    reviews : PerformanceReviewMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [PerformanceTypes.PerformanceReview] {
    let results = List.empty<PerformanceTypes.PerformanceReview>();
    for ((_, r) in reviews.entries()) {
      if (r.employeeId == employeeId) {
        results.add(r);
      };
    };
    results.toArray();
  };

  // Get all reviews for a cycle
  public func getByCycle(
    reviews : PerformanceReviewMap,
    cycleId : PerformanceTypes.ReviewCycleId,
  ) : [PerformanceTypes.PerformanceReview] {
    let results = List.empty<PerformanceTypes.PerformanceReview>();
    for ((_, r) in reviews.entries()) {
      if (r.cycleId == cycleId) {
        results.add(r);
      };
    };
    results.toArray();
  };
};
