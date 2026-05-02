import { toast } from "sonner";
import { create } from "zustand";

export type NotificationType = "success" | "error" | "info" | "warning";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  title?: string;
  timestamp: number;
  read: boolean;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (
    type: NotificationType,
    message: string,
    title?: string,
  ) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  clearAll: () => void;
  unreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],

  addNotification: (
    type: NotificationType,
    message: string,
    title?: string,
  ) => {
    const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const notification: Notification = {
      id,
      type,
      message,
      title,
      timestamp: Date.now(),
      read: false,
    };

    set((state) => ({
      notifications: [notification, ...state.notifications].slice(0, 50),
    }));

    // Also fire sonner toast
    switch (type) {
      case "success":
        toast.success(title ?? "Success", { description: message });
        break;
      case "error":
        toast.error(title ?? "Error", { description: message });
        break;
      case "warning":
        toast.warning(title ?? "Warning", { description: message });
        break;
      default:
        toast.info(title ?? "Info", { description: message });
        break;
    }
  },

  markAsRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  clearNotification: (id: string) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  clearAll: () => {
    set({ notifications: [] });
  },

  unreadCount: () => {
    return get().notifications.filter((n) => !n.read).length;
  },
}));
