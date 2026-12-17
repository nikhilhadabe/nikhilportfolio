"use client";

import { useState } from "react";
import { Info, MessageSquare, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Contact Message",
      description: "A new message was received from the contact form.",
      time: "2 minutes ago",
      type: "message",
      priority: "high",
      read: false,
    },
    {
      id: 2,
      title: "System Update Complete",
      description: "Admin portal has been updated to the latest version.",
      time: "1 hour ago",
      type: "info",
      priority: "low",
      read: false,
    },
    {
      id: 3,
      title: "Security Scan",
      description: "Weekly security audit completed successfully.",
      time: "5 hours ago",
      type: "security",
      priority: "medium",
      read: false,
    },
    {
      id: 4,
      title: "Portfolio Sync",
      description: "Your latest changes were successfully synced to the live site.",
      time: "Yesterday",
      type: "success",
      priority: "low",
      read: true,
    },
  ]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="text-black" size={18} />;
      case "security":
        return <ShieldAlert className="text-amber-600" size={18} />;
      case "success":
        return <CheckCircle2 className="text-emerald-600" size={18} />;
      default:
        return <Info className="text-neutral-700" size={18} />;
    }
  };

  return (
    <div className="space-y-8 pb-24 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-1">
            ALERTS &amp; LOGS
          </p>
          <h1 className="text-3xl font-bold text-black tracking-tight">Notification Center</h1>
          <p className="text-sm text-neutral-600 mt-1">
            Manage and view all system alerts and updates.
          </p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="px-4 py-2 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-black hover:bg-neutral-100 transition-colors self-start sm:self-auto"
        >
          Mark all as read
        </button>
      </div>

      <div className="grid gap-3">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            onClick={() =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
              )
            }
            className={`group flex items-start gap-4 p-5 bg-white border rounded-xl transition-colors cursor-pointer ${
              notif.read
                ? "border-neutral-200 opacity-75"
                : "border-neutral-300 hover:border-black"
            }`}
          >
            <div className="p-2.5 rounded-lg bg-neutral-100 border border-neutral-200 shrink-0">
              {getIcon(notif.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                <h3 className="text-base font-bold text-black flex items-center gap-2">
                  {notif.title}
                  {!notif.read && <span className="w-2 h-2 rounded-full bg-black" />}
                </h3>
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-neutral-500">
                  {notif.time}
                </span>
              </div>
              <p className="text-neutral-600 text-sm leading-relaxed">{notif.description}</p>

              <div className="flex gap-2 mt-3">
                <span
                  className={`font-mono-code text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider border ${
                    notif.priority === "high"
                      ? "bg-red-50 text-red-700 border-red-200"
                      : notif.priority === "medium"
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {notif.priority} priority
                </span>
                <span className="font-mono-code text-[10px] px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200 uppercase tracking-wider">
                  system
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
