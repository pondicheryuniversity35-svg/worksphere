// lib/task.mo — Task Management domain logic
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import TaskTypes "../types/task";
import CommonTypes "../types/common";

module {
  public type TaskMap = Map.Map<TaskTypes.TaskId, TaskTypes.Task>;
  public type TaskCommentMap = Map.Map<Nat, TaskTypes.TaskComment>;

  // Create a new task
  public func create(
    tasks : TaskMap,
    nextId : Nat,
    input : TaskTypes.TaskInput,
    now : CommonTypes.Timestamp,
  ) : TaskTypes.Task {
    let task : TaskTypes.Task = {
      id = nextId;
      title = input.title;
      description = input.description;
      assigneeIds = input.assigneeIds;
      priority = input.priority;
      status = input.status;
      deadline = input.deadline;
      createdAt = now;
      completedAt = null;
      completionNotes = null;
    };
    tasks.add(nextId, task);
    task;
  };

  // Get a task by id
  public func getById(
    tasks : TaskMap,
    id : TaskTypes.TaskId,
  ) : ?TaskTypes.Task {
    tasks.get(id);
  };

  // Update task fields
  public func update(
    tasks : TaskMap,
    id : TaskTypes.TaskId,
    input : TaskTypes.TaskInput,
  ) : Bool {
    switch (tasks.get(id)) {
      case null false;
      case (?existing) {
        tasks.add(id, {
          existing with
          title = input.title;
          description = input.description;
          assigneeIds = input.assigneeIds;
          priority = input.priority;
          status = input.status;
          deadline = input.deadline;
        });
        true;
      };
    };
  };

  // Update task status with optional completion tracking
  public func updateStatus(
    tasks : TaskMap,
    id : TaskTypes.TaskId,
    status : TaskTypes.TaskStatus,
    now : CommonTypes.Timestamp,
    completionNotes : ?Text,
  ) : Bool {
    switch (tasks.get(id)) {
      case null false;
      case (?existing) {
        let completedAt : ?CommonTypes.Timestamp = switch (status) {
          case (#done) ?now;
          case _ null;
        };
        tasks.add(id, {
          existing with
          status;
          completedAt;
          completionNotes;
        });
        true;
      };
    };
  };

  // Delete a task
  public func delete_(tasks : TaskMap, id : TaskTypes.TaskId) : Bool {
    switch (tasks.get(id)) {
      case null false;
      case (?_) {
        tasks.remove(id);
        true;
      };
    };
  };

  // Get tasks by assignee
  public func getByAssignee(
    tasks : TaskMap,
    userId : CommonTypes.UserId,
  ) : [TaskTypes.Task] {
    let results = List.empty<TaskTypes.Task>();
    for ((_, t) in tasks.entries()) {
      let isAssigned = t.assigneeIds.find(func(aid : CommonTypes.UserId) : Bool {
        Principal.equal(aid, userId)
      });
      switch (isAssigned) {
        case (?_) results.add(t);
        case null {};
      };
    };
    results.toArray();
  };

  // Get tasks by status
  public func getByStatus(
    tasks : TaskMap,
    status : TaskTypes.TaskStatus,
  ) : [TaskTypes.Task] {
    let results = List.empty<TaskTypes.Task>();
    for ((_, t) in tasks.entries()) {
      let matches = switch (status, t.status) {
        case (#toDo, #toDo) true;
        case (#inProgress, #inProgress) true;
        case (#done, #done) true;
        case _ false;
      };
      if (matches) results.add(t);
    };
    results.toArray();
  };

  // Get overdue tasks (deadline < today and status != done)
  public func getOverdue(
    tasks : TaskMap,
    today : CommonTypes.DateText,
  ) : [TaskTypes.Task] {
    let results = List.empty<TaskTypes.Task>();
    for ((_, t) in tasks.entries()) {
      let isDone = switch (t.status) {
        case (#done) true;
        case _ false;
      };
      if (not isDone) {
        switch (t.deadline) {
          case (?dl) {
            if (dl < today) results.add(t);
          };
          case null {};
        };
      };
    };
    results.toArray();
  };

  // List all tasks
  public func listAll(tasks : TaskMap) : [TaskTypes.Task] {
    let results = List.empty<TaskTypes.Task>();
    for ((_, t) in tasks.entries()) {
      results.add(t);
    };
    results.toArray();
  };

  // Add a comment to a task
  public func addComment(
    comments : TaskCommentMap,
    nextId : Nat,
    input : TaskTypes.TaskCommentInput,
    userId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : TaskTypes.TaskComment {
    let comment : TaskTypes.TaskComment = {
      id = nextId;
      taskId = input.taskId;
      userId;
      content = input.content;
      timestamp = now;
    };
    comments.add(nextId, comment);
    comment;
  };

  // Get comments for a task
  public func getComments(
    comments : TaskCommentMap,
    taskId : TaskTypes.TaskId,
  ) : [TaskTypes.TaskComment] {
    let results = List.empty<TaskTypes.TaskComment>();
    for ((_, c) in comments.entries()) {
      if (c.taskId == taskId) {
        results.add(c);
      };
    };
    results.toArray();
  };
};
