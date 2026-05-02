// lib/attendance.mo — Attendance domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import AttendanceTypes "../types/attendance";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";

module {
  public type AttendanceMap = Map.Map<Nat, AttendanceTypes.AttendanceRecord>;

  // Late threshold: "09:00"
  let lateThreshold = "09:00";

  func isLateArrival(arrivalTime : ?Text) : Bool {
    switch (arrivalTime) {
      case null false;
      case (?t) { t > lateThreshold };
    };
  };

  // Mark or update attendance for an employee on a date (upsert by employee+date)
  // Returns the id of the record (existing or new)
  public func markAttendance(
    records : AttendanceMap,
    nextId : Nat,
    input : AttendanceTypes.AttendanceInput,
  ) : Nat {
    // Check if record already exists for employee+date
    var existingId : ?Nat = null;
    for ((id, rec) in records.entries()) {
      if (rec.employeeId == input.employeeId and rec.date == input.date) {
        existingId := ?id;
      };
    };
    let late = isLateArrival(input.arrivalTime);
    switch (existingId) {
      case (?eid) {
        let updated : AttendanceTypes.AttendanceRecord = {
          id = eid;
          employeeId = input.employeeId;
          date = input.date;
          status = input.status;
          arrivalTime = input.arrivalTime;
          notes = input.notes;
          isLate = late;
        };
        records.add(eid, updated);
        eid;
      };
      case null {
        let rec : AttendanceTypes.AttendanceRecord = {
          id = nextId;
          employeeId = input.employeeId;
          date = input.date;
          status = input.status;
          arrivalTime = input.arrivalTime;
          notes = input.notes;
          isLate = late;
        };
        records.add(nextId, rec);
        nextId;
      };
    };
  };

  // Get attendance by employee id
  public func getByEmployee(
    records : AttendanceMap,
    employeeId : EmployeeTypes.EmployeeId,
  ) : [AttendanceTypes.AttendanceRecord] {
    let results = List.empty<AttendanceTypes.AttendanceRecord>();
    for ((_, rec) in records.entries()) {
      if (rec.employeeId == employeeId) {
        results.add(rec);
      };
    };
    results.toArray();
  };

  // Get attendance by date
  public func getByDate(
    records : AttendanceMap,
    date : CommonTypes.DateText,
  ) : [AttendanceTypes.AttendanceRecord] {
    let results = List.empty<AttendanceTypes.AttendanceRecord>();
    for ((_, rec) in records.entries()) {
      if (rec.date == date) {
        results.add(rec);
      };
    };
    results.toArray();
  };

  // Get attendance by employee within a date range (inclusive)
  public func getByDateRange(
    records : AttendanceMap,
    employeeId : EmployeeTypes.EmployeeId,
    fromDate : CommonTypes.DateText,
    toDate : CommonTypes.DateText,
  ) : [AttendanceTypes.AttendanceRecord] {
    let results = List.empty<AttendanceTypes.AttendanceRecord>();
    for ((_, rec) in records.entries()) {
      if (rec.employeeId == employeeId and rec.date >= fromDate and rec.date <= toDate) {
        results.add(rec);
      };
    };
    results.toArray();
  };

  // Compute monthly summary for an employee
  // month format: "YYYYMM" — match records where date starts with YYYY-MM
  public func monthlySummary(
    records : AttendanceMap,
    employeeId : EmployeeTypes.EmployeeId,
    month : CommonTypes.MonthText,
  ) : AttendanceTypes.MonthlySummary {
    // Convert "YYYYMM" -> "YYYY-MM" prefix for date matching
    let prefix = if (month.size() == 6) {
      let chars = month.toArray();
      let year = Text.fromArray([chars[0], chars[1], chars[2], chars[3]]);
      let mo = Text.fromArray([chars[4], chars[5]]);
      year # "-" # mo;
    } else { month };

    var present = 0;
    var absent = 0;
    var leave = 0;
    var halfDay = 0;
    for ((_, rec) in records.entries()) {
      if (rec.employeeId == employeeId and rec.date.startsWith(#text prefix)) {
        switch (rec.status) {
          case (#present) present += 1;
          case (#absent) absent += 1;
          case (#leave) leave += 1;
          case (#halfDay) halfDay += 1;
        };
      };
    };
    let total = present + absent + leave + halfDay;
    let pct : Nat = if (total == 0) 0 else (present * 100) / total;
    {
      employeeId;
      month;
      presentCount = present;
      absentCount = absent;
      leaveCount = leave;
      halfDayCount = halfDay;
      attendancePercent = pct;
    };
  };
};
