"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { MatchScreen } from "@/components/match/MatchScreen";
import { RankingsScreen } from "@/components/rankings/RankingsScreen";
import { UserSwitcher } from "@/components/shared/UserSwitcher";
import { Avatar } from "@/components/ui/Avatar";
import {
  Trophy,
  Flame,
  MessageSquare,
  Sparkles,
  Zap,
  Users,
  Compass,
  Layers,
  User,
  GraduationCap,
} from "lucide-react";

export default function HomePage() {
  const { currentUser, messages, connections } = useApp();
  const [activeTab, setActiveTab] = useState<"match" | "rankings">("match");

  // Unread messages count
  const unreadCount = 2;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center">
      {/* App Top Bar */}
      <header className="sticky top-0 z-40 w-full max-w-lg bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 py-2.5 flex items-center justify-between shadow-xs">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-sm shadow-blue-500/20">
            SB
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-slate-900 text-base leading-tight tracking-tight">
                SkillBridge
              </span>
              <span className="text-[9px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-200/60 px-1 rounded">
                GCTU
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium">
              Prodigy Match & Rank
            </span>
          </div>
        </Link>

        {/* User SB Points Balance & Messages Shortcut */}
        <div className="flex items-center gap-2">
          {/* Persona Switcher for demonstration */}
          <UserSwitcher />

          {/* Current User SB Points Badge */}
          <div
            className="flex items-center gap-1 bg-amber-50 border border-amber-200/90 text-amber-900 px-2.5 py-1 rounded-full text-xs font-black shadow-2xs"
            title="Your current SkillBridge Achievement Points"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>{currentUser.sbPoints || 120} SB</span>
          </div>

          {/* Messages link */}
          <Link
            href="/messages"
            className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg relative transition-colors"
            title="Messages"
          >
            <MessageSquare className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white" />
            )}
          </Link>
        </div>
      </header>

      {/* Main 2-Screen Segmented Control Switcher */}
      <div className="w-full max-w-lg px-4 pt-3 pb-1">
        <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center gap-1 shadow-inner">
          <button
            onClick={() => setActiveTab("match")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === "match"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${activeTab === "match" ? "text-blue-600" : "text-slate-400"}`} />
            <span>🎴 Match Prodigies</span>
          </button>

          <button
            onClick={() => setActiveTab("rankings")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-xl transition-all ${
              activeTab === "rankings"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Trophy className={`w-3.5 h-3.5 ${activeTab === "rankings" ? "text-amber-500" : "text-slate-400"}`} />
            <span>🏆 SB Rankings</span>
          </button>
        </div>
      </div>

      {/* Active Screen Container */}
      <main className="w-full max-w-lg flex-1 flex flex-col items-center">
        {activeTab === "match" ? (
          <MatchScreen onSwitchToRankings={() => setActiveTab("rankings")} />
        ) : (
          <RankingsScreen />
        )}
      </main>

      {/* Bottom Sticky Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-4 flex items-center justify-around max-w-lg mx-auto sm:border-x">
        {/* Match Tab */}
        <button
          onClick={() => setActiveTab("match")}
          className={`flex flex-col items-center gap-0.5 p-1 relative text-[10px] font-bold transition-colors ${
            activeTab === "match" ? "text-blue-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Match</span>
        </button>

        {/* Rankings Tab */}
        <button
          onClick={() => setActiveTab("rankings")}
          className={`flex flex-col items-center gap-0.5 p-1 relative text-[10px] font-bold transition-colors ${
            activeTab === "rankings" ? "text-amber-600" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Rankings</span>
        </button>

        {/* Discover / Search */}
        <Link
          href="/discover"
          className="flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <Compass className="w-4 h-4" />
          <span>Discover</span>
        </Link>

        {/* Messages */}
        <Link
          href="/messages"
          className="flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold text-slate-500 hover:text-slate-800 transition-colors relative"
        >
          <div className="relative">
            <MessageSquare className="w-4 h-4" />
            <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-blue-600" />
          </div>
          <span>Chat</span>
        </Link>

        {/* My Profile */}
        <Link
          href="/profile"
          className="flex flex-col items-center gap-0.5 p-1 text-[10px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="xs" />
          <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
}
