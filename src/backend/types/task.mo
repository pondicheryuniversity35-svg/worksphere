// types/task.mo — Task Management domain types
import CommonTypes "common";

module {
  public type TaskId = Nat;

  public type TaskPriority = { #low; #medium; #high; #urgent };
  public type TaskStatus = { #toDo; #inProgress; #done };

  public type Task = {
    id : TaskId;
    title : Text;
    description : Text;
    assigneeIds : [CommonTypes.UserId];
    priority : TaskPriority;
    status : TaskStatus;
    deadline : ?CommonTypes.DateText;
    createdAt : CommonTypes.Timestamp;
    completedAt : ?CommonTypes.Timestamp;
    completionNotes : ?Text;
  };

  public type TaskInput = {
    title : Text;
    description : Text;
    assigneeIds : [CommonTypes.UserId];
    priority : TaskPriority;
    status : TaskStatus;
    deadline : ?CommonTypes.DateText;
  };

  public type TaskComment = {
    id : Nat;
    taskId : TaskId;
    userId : CommonTypes.UserId;
    content : Text;
    timestamp : CommonTypes.Timestamp;
  };

  public type TaskCommentInput = {
    taskId : TaskId;
    content : Text;
  };
};
