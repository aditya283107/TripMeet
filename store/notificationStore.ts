import { create } from "zustand";

type Notification = {
  id: number;
  text: string;
  time: string;
  read: boolean;
};

type NotificationStore = {
  notifications: Notification[];

  addNotification: (text: string) => void;
  markAsRead: (id: number) => void;
  loadNotifications: () => void;
};

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],

  addNotification: (text) =>
    set((state) => {
      const newNotif = {
        id: Date.now(),
        text,
        time: new Date().toLocaleString(),
        read: false,
      };

      const updated = [newNotif, ...state.notifications];

      localStorage.setItem("notifications", JSON.stringify(updated));

      return { notifications: updated };
    }),

  markAsRead: (id) =>
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );

      localStorage.setItem("notifications", JSON.stringify(updated));

      return { notifications: updated };
    }),

  loadNotifications: () => {
    const stored = localStorage.getItem("notifications");
    if (stored) {
      set({ notifications: JSON.parse(stored) });
    }
  },
}));