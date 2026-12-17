"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { toast } from "sonner";
import {
  LayoutDashboard,
  FolderKanban,
  FileEdit,
  Settings,
  Bell,
  LogOut,
  FileText,
  MessageSquare,
  Zap,
  User as UserIcon,
} from "lucide-react";
import Cookies from "js-cookie";
import { useQuery } from "@apollo/client";
import { GET_SETTINGS } from "@/lib/graphql";
import { getMediaUrl } from "@/lib/media";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { label: "Projects", icon: FolderKanban, href: "/dashboard/projects" },
    { label: "Blog", icon: FileEdit, href: "/dashboard/blog" },
    { label: "Resume", icon: FileText, href: "/dashboard/resume" },
    { label: "Skills", icon: Zap, href: "/dashboard/skills" },
    { label: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
    { label: "Notifications", icon: Bell, href: "/dashboard/notifications" },
    { label: "Settings", icon: Settings, href: "/dashboard/settings" },
  ];

  const handleLogout = () => {
    Cookies.remove("adminToken");
    window.location.href = "/login";
  };

  return (
    <aside className="w-60 bg-white h-screen flex flex-col border-r border-neutral-200 shrink-0">
      <div className="px-6 py-5 border-b border-neutral-200">
        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-tight text-black">NH.</span>
          <span className="text-xs font-mono-code font-semibold px-2 py-0.5 rounded bg-black text-white">
            ADMIN
          </span>
        </div>
        <p className="text-[11px] font-mono-code text-neutral-500 mt-1.5 uppercase tracking-wider">
          Management Console
        </p>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-black text-white"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
              }`}
            >
              <Icon size={17} className={isActive ? "text-white" : "text-neutral-500"} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-neutral-200">
        <button
          onClick={handleLogout}
          type="button"
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg hover:bg-neutral-100 text-neutral-600 hover:text-black transition-colors text-sm font-medium"
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export function TopNav() {
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const { data: settingsData } = useQuery(GET_SETTINGS);
  const profileImage = settingsData?.settings?.profileImage;

  useEffect(() => {
    if (typeof window === "undefined" || window.location.hostname !== "localhost") {
      return;
    }

    const socket = io("http://localhost:4000", {
      transports: ["websocket"],
    });

    socket.on("new_message", (msg) => {
      setHasNewMessage(true);
      setMessageCount((prev) => prev + 1);
      toast.custom(
        () => (
          <div className="bg-white border border-neutral-200 p-4 rounded-xl shadow-lg flex items-start gap-3 w-80">
            <div className="bg-black text-white p-2 rounded-lg shrink-0">
              <MessageSquare size={16} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-black">New Message Received</h4>
              <p className="text-xs text-neutral-700 font-medium mt-1">{msg.name}</p>
              <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{msg.message}</p>
            </div>
          </div>
        ),
        { duration: 5000 }
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <header className="h-14 bg-white border-b border-neutral-200 flex items-center justify-between px-6 shrink-0">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200">
        <span className="w-2 h-2 rounded-full bg-emerald-600" />
        <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-black">
          System Active
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/notifications"
          onClick={() => {
            setHasNewMessage(false);
            setMessageCount(0);
          }}
          className="relative text-neutral-600 hover:text-black transition-colors bg-white p-2 rounded-lg border border-neutral-200 hover:bg-neutral-50"
          aria-label="Notifications"
        >
          <Bell size={17} />
          {hasNewMessage && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {messageCount > 9 ? "9+" : messageCount}
            </span>
          )}
        </Link>

        <Link
          href="/dashboard/settings"
          className="w-8 h-8 rounded-full border border-neutral-300 bg-neutral-100 flex items-center justify-center overflow-hidden hover:border-black transition-colors"
          aria-label="Admin settings"
        >
          {profileImage ? (
            <img
              src={getMediaUrl(profileImage)}
              alt="Admin"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserIcon size={15} className="text-neutral-700" />
          )}
        </Link>
      </div>
    </header>
  );
}
