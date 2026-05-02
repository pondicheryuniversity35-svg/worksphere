// types/performance.mo — Performance Management domain types
import CommonTypes "common";
import EmployeeTypes "employee";

module {
  public type ReviewCycleId = Nat;
  public type PerformanceReviewId = Nat;

  public type ReviewType = { #annual; #midYear; #quarterly; #probation };

  public type ReviewCycle = {
    id : ReviewCycleId;
    name : Text;
    startDate : CommonTypes.DateText;
    endDate : CommonTypes.DateText;
    reviewType : ReviewType;
  };

  public type ReviewCycleInput = {
    name : Text;
    startDate : CommonTypes.DateText;
    endDate : CommonTypes.DateText;
    reviewType : ReviewType;
  };

  public type CompetencyScore = {
    name : Text;
    score : Nat; // 1–10
  };

  public type ReviewStatus = { #draft; #completed };

  public type PerformanceReview = {
    id : PerformanceReviewId;
    cycleId : ReviewCycleId;
    employeeId : EmployeeTypes.EmployeeId;
    reviewerId : CommonTypes.UserId;
    competencyScores : [CompetencyScore];
    overallScore : Nat; // 1–100
    feedback : Text;
    status : ReviewStatus;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type PerformanceReviewInput = {
    cycleId : ReviewCycleId;
    employeeId : EmployeeTypes.EmployeeId;
    competencyScores : [CompetencyScore];
    overallScore : Nat;
    feedback : Text;
    status : ReviewStatus;
  };
};
