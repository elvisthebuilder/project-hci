"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import {
  LayoutDashboard,
  Compass,
  Layers,
  Briefcase,
  Users,
  MessageSquare,
  User,
  LogOut,
  ExternalLink,
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { currentUser, connections, logout } = useApp();

  const pendingIncomingCount = connections.filter(
    (c) => c.status === "pending" && c.connectedStudentId === currentUser.id
  ).length;

  const navItems = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Projects", href: "/projects", icon: Layers },
    { label: "Opportunities", href: "/opportunities", icon: Briefcase },
    {
      label: "Connections",
      href: "/connections",
      icon: Users,
      badge: pendingIncomingCount > 0 ? pendingIncomingCount : undefined,
    },
    { label: "Messages", href: "/messages", icon: MessageSquare },
    { label: "My Profile", href: "/profile", icon: User },
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col border-r border-slate-200/80 bg-white min-h-[calc(100vh-4rem)] p-4 justify-between">
      <div className="flex flex-col gap-6">
        {/* User Card */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/60 flex items-center gap-3">
          <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="md" />
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-slate-900 text-xs block truncate">
              {currentUser.fullName}
            </span>
            <span className="text-[11px] text-slate-500 block truncate">
              {currentUser.academicLevel} • {currentUser.programme.replace("BSc ", "")}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1">
            Menu
          </span>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-bold border border-blue-100"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="text-[10px] font-bold bg-blue-600 text-white px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer in sidebar */}
      <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
        <Link
          href={`/students/${currentUser.id}`}
          className="flex items-center justify-between px-3 py-2 text-xs text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
        >
          <span>View Public Profile</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </Link>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors w-full text-left"
        >
          <LogOut className="w-4 h-4 text-rose-500" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
