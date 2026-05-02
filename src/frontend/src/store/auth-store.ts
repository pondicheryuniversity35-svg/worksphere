import type { CurrentUser, GroupPermissions } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthState {
  currentUser: CurrentUser | null;
  isAuthenticated: boolean;
  sessionToken: string | null;
  lastActivity: number;
  showSessionWarning: boolean;
  groupPermissions: GroupPermissions | null;

  login: (
    user: CurrentUser,
    token: string,
    groupPermissions?: GroupPermissions | null,
  ) => void;
  logout: () => void;
  updateActivity: () => void;
  dismissSessionWarning: () => void;
  showWarning: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: null,
      isAuthenticated: false,
      sessionToken: null,
      lastActivity: Date.now(),
      showSessionWarning: false,
      groupPermissions: null,

      login: (
        user: CurrentUser,
        token: string,
        groupPermissions?: GroupPermissions | null,
      ) => {
        set({
          currentUser: user,
          isAuthenticated: true,
          sessionToken: token,
          lastActivity: Date.now(),
          showSessionWarning: false,
          groupPermissions: groupPermissions ?? null,
        });
      },

      logout: () => {
        set({
          currentUser: null,
          isAuthenticated: false,
          sessionToken: null,
          showSessionWarning: false,
          groupPermissions: null,
        });
      },

      updateActivity: () => {
        set({ lastActivity: Date.now(), showSessionWarning: false });
      },

      dismissSessionWarning: () => {
        set({ showSessionWarning: false, lastActivity: Date.now() });
      },

      showWarning: () => {
        set({ showSessionWarning: true });
      },
    }),
    {
      name: "worksphere-auth",
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        sessionToken: state.sessionToken,
        lastActivity: state.lastActivity,
        groupPermissions: state.groupPermissions,
      }),
    },
  ),
);

// Derived helpers
export const useCurrentUser = () => useAuthStore((s) => s.currentUser);
export const useIsAdmin = () =>
  useAuthStore((s) => s.currentUser?.role === "admin");
export const useIsAuthenticated = () => useAuthStore((s) => s.isAuthenticated);
export const useGroupPermissions = () =>
  useAuthStore((s) => s.groupPermissions);
