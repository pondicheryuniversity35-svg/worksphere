import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuthStore } from "@/store/auth-store";
import { Clock, LogOut, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

const SESSION_TIMEOUT_MS = 30 * 60 * 1000;

export function SessionWarningModal() {
  const { showSessionWarning, dismissSessionWarning, logout, lastActivity } =
    useAuthStore();
  const [remaining, setRemaining] = useState(300); // seconds

  useEffect(() => {
    if (!showSessionWarning) return;

    const update = () => {
      const elapsed = Date.now() - lastActivity;
      const remainingMs = SESSION_TIMEOUT_MS - elapsed;
      const secs = Math.max(0, Math.ceil(remainingMs / 1000));
      setRemaining(secs);
      if (secs <= 0) logout();
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [showSessionWarning, lastActivity, logout]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <Dialog
      open={showSessionWarning}
      onOpenChange={(open) => !open && dismissSessionWarning()}
    >
      <DialogContent
        className="glass-card border-amber-500/30 max-w-md"
        data-ocid="session_warning.dialog"
      >
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
              <Clock className="h-5 w-5" />
            </div>
            <DialogTitle className="text-foreground">
              Session Expiring Soon
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            Your session will automatically expire due to inactivity. You will
            be logged out in:
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center py-6">
          <div className="text-5xl font-display font-bold text-amber-400 tabular-nums">
            {String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={dismissSessionWarning}
            className="flex-1 gap-2"
            data-ocid="session_warning.confirm_button"
          >
            <RefreshCw className="h-4 w-4" />
            Stay Logged In
          </Button>
          <Button
            onClick={logout}
            variant="outline"
            className="gap-2 border-destructive/40 text-destructive hover:bg-destructive/10"
            data-ocid="session_warning.cancel_button"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
