"use client";

import { useEffect } from "react";
import { useNotificationStore } from "@/store/notificationStore";

export default function NotificationsPage() {
  const { notifications, loadNotifications, markAsRead } =
    useNotificationStore();

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <div className="p-10 max-w-3xl mx-auto space-y-4">

      <h1 className="text-2xl font-bold">Notifications 🔔</h1>

      {notifications.length === 0 && <p>No notifications yet</p>}

      {notifications.map((n) => (
        <div
          key={n.id}
          onClick={() => markAsRead(n.id)}
          className={`p-4 border rounded-xl cursor-pointer ${
            !n.read ? "bg-blue-50" : ""
          }`}
        >
          <p>{n.text}</p>
          <p className="text-sm text-gray-500">{n.time}</p>
        </div>
      ))}
    </div>
  );
}