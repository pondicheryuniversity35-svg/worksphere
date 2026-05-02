import { useAddTaskComment, useTaskComments } from "@/api/task-api";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { useCurrentUser } from "@/store/auth-store";
import type { Task } from "@/types";
import { Loader2, MessageSquare, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatRelative(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  if (diffMins < 2) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return dateStr.slice(0, 10);
}

interface TaskCommentsProps {
  task: Task;
  employeeMap: Record<string, string>;
  currentUserId: string;
}

export function TaskComments({
  task,
  employeeMap,
  currentUserId,
}: TaskCommentsProps) {
  const { t } = useTranslation();
  const currentUser = useCurrentUser();
  const addComment = useAddTaskComment();
  const { data: comments = [], isLoading } = useTaskComments(task.id);
  const [content, setContent] = useState("");

  async function handleSubmit() {
    const text = content.trim();
    if (!text || !currentUser) return;
    setContent("");
    addComment.mutate(
      { taskId: task.id, content: text },
      {
        onError: () => {
          setContent(text);
          toast.error("Failed to add comment");
        },
      },
    );
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleSubmit();
  }

  return (
    <div data-ocid="tasks.detail.comments">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
        <MessageSquare className="h-3 w-3" />
        {t("tasks.comments") || "Comments"}
        {comments.length > 0 && (
          <span className="ml-1 h-4 min-w-4 px-1 rounded-full bg-primary/20 text-primary text-[10px] font-mono flex items-center justify-center">
            {comments.length}
          </span>
        )}
      </p>

      <div className="space-y-3 mb-4">
        <AnimatePresence initial={false}>
          {isLoading ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-muted-foreground text-center py-4"
            >
              Loading comments…
            </motion.p>
          ) : comments.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-muted-foreground text-center py-4"
              data-ocid="tasks.detail.comments.empty_state"
            >
              No comments yet. Be the first to comment.
            </motion.p>
          ) : (
            comments.map((comment, idx) => {
              const authorName =
                employeeMap[comment.authorId] ?? currentUser?.name ?? "Unknown";
              const isOwn = comment.authorId === currentUserId;
              return (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  data-ocid={`tasks.detail.comment.${idx + 1}`}
                  className={`flex gap-2.5 group ${isOwn ? "flex-row-reverse" : ""}`}
                >
                  <Avatar className="h-6 w-6 shrink-0 mt-0.5">
                    <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
                      {getInitials(authorName)}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`flex-1 min-w-0 max-w-[85%] ${
                      isOwn ? "items-end flex flex-col" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-semibold text-foreground">
                        {authorName}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {formatRelative(comment.createdAt)}
                      </span>
                    </div>
                    <div
                      className={`text-sm text-foreground/90 leading-relaxed rounded-lg px-3 py-2 border ${
                        isOwn
                          ? "bg-primary/10 border-primary/20 rounded-tr-sm"
                          : "bg-muted/50 border-border/40 rounded-tl-sm"
                      }`}
                    >
                      {comment.content}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      <Separator className="bg-border/40 mb-3" />

      <div className="flex gap-2.5 items-end">
        <Avatar className="h-6 w-6 shrink-0 mb-1">
          <AvatarFallback className="text-[9px] bg-primary/20 text-primary">
            {getInitials(currentUser?.name ?? "Me")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1.5">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              t("tasks.addComment") || "Add a comment… (Ctrl+Enter to send)"
            }
            rows={2}
            className="text-sm resize-none"
            data-ocid="tasks.detail.comment_textarea"
          />
          <div className="flex justify-end">
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={!content.trim() || addComment.isPending}
              className="gap-1.5 h-7 text-xs"
              data-ocid="tasks.detail.comment_submit_button"
            >
              {addComment.isPending ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Send className="h-3 w-3" />
              )}
              {t("tasks.send") || "Send"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
