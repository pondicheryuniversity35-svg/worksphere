import { useAuthStore } from "@/store/auth-store";
import { useCallback, useEffect, useRef } from "react";

const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const WARNING_THRESHOLD_MS = 25 * 60 * 1000; // warn at 25 minutes
const CHECK_INTERVAL_MS = 30 * 1000; // check every 30 s for tighter enforcement

const ACTIVITY_EVENTS = [
  "mousedown",
  "mousemove",
  "keydown",
  "scroll",
  "touchstart",
  "click",
  "wheel",
] as const;

export function useSessionTimeout() {
  const { isAuthenticated, logout, showWarning } = useAuthStore();
  const hasWarnedRef = useRef(false);

  const handleLogout = useCallback(() => {
    logout();
    hasWarnedRef.current = false;
    // Hard redirect — works even when router context is unavailable
    window.location.href = "/";
  }, [logout]);

  // ── Interval-based enforcement ──────────────────────────────────────────────
  // Reads freshest lastActivity from store.getState() on every tick so that
  // the interval dependency array stays stable (no lastActivity dep needed).
  useEffect(() => {
    if (!isAuthenticated) {
      hasWarnedRef.current = false;
      return;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - useAuthStore.getState().lastActivity;

      if (elapsed >= SESSION_TIMEOUT_MS) {
        handleLogout();
      } else if (
        elapsed >= WARNING_THRESHOLD_MS &&
        !useAuthStore.getState().showSessionWarning &&
        !hasWarnedRef.current
      ) {
        hasWarnedRef.current = true;
        showWarning();
      } else if (elapsed < WARNING_THRESHOLD_MS) {
        hasWarnedRef.current = false;
      }
    }, CHECK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isAuthenticated, handleLogout, showWarning]);

  // ── Activity tracking ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isAuthenticated) return;

    const updateActivity = () => useAuthStore.getState().updateActivity();

    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, updateActivity, { passive: true });
    }

    return () => {
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, updateActivity);
      }
    };
  }, [isAuthenticated]);
}
