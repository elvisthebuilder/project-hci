"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { UserSwitcher } from "@/components/shared/UserSwitcher";
import { formatSB } from "@/lib/utils/format";
import {
  Compass,
  Briefcase,
  Users,
  MessageSquare,
  Bell,
  Menu,
  X,
  Sparkles,
  Layers,
  LayoutDashboard,
  User,
  GraduationCap,
  Trophy,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { currentUser, isAuthenticated, notifications, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.isRead).length;

  const publicNavLinks = [
    { label: "Match", href: "/", icon: Sparkles },
    { label: "Rankings", href: "/rankings", icon: Trophy },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Projects", href: "/projects", icon: Layers },
    { label: "Opportunities", href: "/opportunities", icon: Briefcase },
  ];

  const authNavLinks = [
    { label: "Match", href: "/", icon: Sparkles },
    { label: "Rankings", href: "/rankings", icon: Trophy },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Projects", href: "/projects", icon: Layers },
    { label: "Opportunities", href: "/opportunities", icon: Briefcase },
    { label: "Connections", href: "/connections", icon: Users },
    { label: "Messages", href: "/messages", icon: MessageSquare },
  ];

  const linksToRender = isAuthenticated ? authNavLinks : publicNavLinks;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-blue-500/20 group-hover:bg-blue-700 transition-colors">
              SB
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 text-lg leading-tight tracking-tight flex items-center gap-1.5">
                SkillBridge
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gctu-logo.png" alt="GCTU Crest" className="w-4 h-4 object-contain rounded-xs" />
              </span>
              <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                Student Skill Discovery
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {linksToRender.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    isActive
                      ? "text-blue-700 bg-blue-50/80 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right action bar */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Persona Switcher for Stakeholder / Lecturer demonstration */}
          <UserSwitcher />

          {/* SB Achievement Points Pill */}
          {isAuthenticated && (
            <Link
              href="/rankings"
              className="flex items-center gap-1 bg-amber-50 border border-amber-200/90 text-amber-900 px-2.5 py-1 rounded-full text-xs font-black shadow-2xs hover:bg-amber-100 transition-colors"
              title="Your SkillBridge Points"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>{formatSB(currentUser.sbPoints || 120)}</span>
            </Link>
          )}

          {isAuthenticated ? (
            <>
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                  className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg relative transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
                  )}
                </button>

                {notifDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white shadow-xl border border-slate-200/90 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">Notifications</span>
                      <span className="text-[11px] text-blue-600 font-medium">Mark all read</span>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
                      {notifications.map((notif) => (
                        <Link
                          key={notif.id}
                          href={notif.actionUrl || "#"}
                          onClick={() => setNotifDropdownOpen(false)}
                          className="p-3 block hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-slate-900">{notif.title}</p>
                              <p className="text-[11px] text-slate-500 mt-0.5">{notif.description}</p>
                              <span className="text-[10px] text-slate-400 mt-1 block">{notif.timestamp}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Shortcut */}
              <Link
                href="/profile"
                className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors"
              >
                <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="sm" />
                <span className="text-xs font-semibold text-slate-800 max-w-[80px] truncate hidden lg:inline">
                  {currentUser.fullName.split(" ")[0]}
                </span>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button size="sm" variant="ghost">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" variant="primary">
                  Get Started
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/90 bg-white px-4 pt-3 pb-6 flex flex-col gap-2">
          {linksToRender.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-bold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>My Profile</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">
                    Join GCTU
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
