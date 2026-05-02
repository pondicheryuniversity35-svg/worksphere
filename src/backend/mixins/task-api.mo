// mixins/task-api.mo — Task Management public API
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import AccessControl "mo:caffeineai-authorization/access-control";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import TaskTypes "../types/task";
import CommonTypes "../types/common";
import TaskLib "../lib/task";
import SecurityLib "../lib/security";

mixin (
  accessControlState : AccessControl.AccessControlState,
  tasks : Map.Map<TaskTypes.TaskId, TaskTypes.Task>,
  taskComments : Map.Map<Nat, TaskTypes.TaskComment>,
  nextTaskId : { var value : Nat },
  nextCommentId : { var value : Nat },
  activityLog : SecurityLib.ActivityLogList,
  nextLogId : { var value : Nat },
) {
  public shared ({ caller }) func createTask(input : TaskTypes.TaskInput) : async TaskTypes.TaskId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create tasks");
    };
    let task = TaskLib.create(tasks, nextTaskId.value, input, Time.now());
    nextTaskId.value += 1;
    nextLogId.value := SecurityLib.logAction(
      activityLog, nextLogId.value, caller, #createTask,
      ?task.id.toText(), "Created task: " # input.title, Time.now(),
    );
    task.id;
  };

  public query ({ caller }) func getTask(id : TaskTypes.TaskId) : async ?TaskTypes.Task {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.getById(tasks, id);
  };

  public query ({ caller }) func listTasks() : async [TaskTypes.Task] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.listAll(tasks);
  };

  public shared ({ caller }) func updateTask(id : TaskTypes.TaskId, input : TaskTypes.TaskInput) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update tasks");
    };
    let ok = TaskLib.update(tasks, id, input);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #updateTask,
        ?id.toText(), "Updated task: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public shared ({ caller }) func updateTaskStatus(
    id : TaskTypes.TaskId,
    status : TaskTypes.TaskStatus,
    completionNotes : ?Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let ok = TaskLib.updateStatus(tasks, id, status, Time.now(), completionNotes);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #updateTask,
        ?id.toText(), "Updated task status: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public shared ({ caller }) func deleteTask(id : TaskTypes.TaskId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete tasks");
    };
    let ok = TaskLib.delete_(tasks, id);
    if (ok) {
      nextLogId.value := SecurityLib.logAction(
        activityLog, nextLogId.value, caller, #deleteTask,
        ?id.toText(), "Deleted task: " # id.toText(), Time.now(),
      );
    };
    ok;
  };

  public query ({ caller }) func getTasksByAssignee(userId : CommonTypes.UserId) : async [TaskTypes.Task] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.getByAssignee(tasks, userId);
  };

  public query ({ caller }) func getTasksByStatus(status : TaskTypes.TaskStatus) : async [TaskTypes.Task] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.getByStatus(tasks, status);
  };

  public query ({ caller }) func getOverdueTasks(today : CommonTypes.DateText) : async [TaskTypes.Task] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.getOverdue(tasks, today);
  };

  public shared ({ caller }) func addTaskComment(input : TaskTypes.TaskCommentInput) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let comment = TaskLib.addComment(taskComments, nextCommentId.value, input, caller, Time.now());
    nextCommentId.value += 1;
    comment.id;
  };

  public query ({ caller }) func getTaskComments(taskId : TaskTypes.TaskId) : async [TaskTypes.TaskComment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TaskLib.getComments(taskComments, taskId);
  };

  public query ({ caller }) func exportTasks() : async [TaskTypes.Task] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    tasks.values().toArray();
  };
};
