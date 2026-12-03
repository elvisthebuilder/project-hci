"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { PullToRefresh } from "@/components/shared/PullToRefresh";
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
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 lg:pb-0">
        {!isPublicLanding && !isAuthPage && showSidebar && isAuthenticated && <Sidebar />}

        <PullToRefresh>
          <main className="flex-1 w-full min-w-0 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </PullToRefresh>
      </div>

      {/* Mobile Floating Fluid Glass Bottom Navigation */}
      {!isPublicLanding && !isAuthPage && isAuthenticated && (
        <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none">
          <div className="relative w-64 p-1 rounded-full bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.18),0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center">
            {mobileTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 ${
                    isActive
                      ? "bg-neutral-900 text-white font-semibold shadow-sm"
                      : "text-neutral-500 hover:text-neutral-900"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-neutral-400"}`} />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {isPublicLanding && <Footer />}
    </div>
  );
};
