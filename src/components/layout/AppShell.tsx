"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { LayoutDashboard, Compass, Layers, Briefcase, Users, MessageSquare, Trophy, Zap } from "lucide-react";

interface AppShellProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ children, showSidebar = true }) => {
  const pathname = usePathname();
  const { isAuthenticated, connections, currentUser } = useApp();

  const isPublicLanding = pathname === "/";
  const isAuthPage = pathname === "/login" || pathname === "/register";

  const pendingCount = connections.filter(
    (c) => c.status === "pending" && c.connectedStudentId === currentUser.id
  ).length;

  const mobileTabs: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { label: "Match", href: "/", icon: Zap },
    { label: "Rankings", href: "/rankings", icon: Trophy },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Projects", href: "/projects", icon: Layers },
    { label: "Messages", href: "/messages", icon: MessageSquare, badge: pendingCount > 0 ? pendingCount : undefined },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 lg:pb-0">
        {!isPublicLanding && !isAuthPage && showSidebar && isAuthenticated && <Sidebar />}

        <main className="flex-1 w-full min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Sticky Bottom Navigation for fast student switching on phones */}
      {!isPublicLanding && !isAuthPage && isAuthenticated && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-3 flex items-center justify-around">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center gap-0.5 p-1 relative text-[10px] font-semibold transition-colors ${
                  isActive ? "text-blue-600" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <div className="relative">
                  <Icon className="w-4 h-4" />
                  {tab.badge !== undefined && (
                    <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-blue-600 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      )}

      {isPublicLanding && <Footer />}
    </div>
  );
};
