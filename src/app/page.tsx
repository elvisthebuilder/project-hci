"use client";

import React, { useState } from "react";
import { MatchScreen } from "@/components/match/MatchScreen";
import { RankingsScreen } from "@/components/rankings/RankingsScreen";
import { ProfileScreen } from "@/components/profile/ProfileScreen";
import { Zap, Award, User } from "lucide-react";

type Tab = "match" | "rankings" | "profile";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("match");

  // Sliding offset: match=0, rankings=1, profile=2
  const tabIndex: Record<Tab, number> = { match: 0, rankings: 1, profile: 2 };
  const offset = tabIndex[activeTab];

  return (
    <div className="h-[100dvh] bg-neutral-50/50 flex flex-col items-center overflow-hidden">
      {/* Top Header: Only visible on Match screen */}
      {activeTab === "match" ? (
        <header className="w-full max-w-sm shrink-0 pt-1 pb-1 px-4 flex items-center justify-center">
          <h1
            className="text-2xl sm:text-3xl text-neutral-900 tracking-wide select-none"
            style={{
              fontFamily:
                "'Snell Roundhand', 'Brush Script MT', 'Caveat', 'Dancing Script', 'Playfair Display', Georgia, cursive, serif",
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            SkillBridge
          </h1>
        </header>
      ) : (
        <div className="w-full max-w-sm shrink-0 pt-3" />
      )}

      {/* Main Viewport — 3 screens side by side, slide on tab change */}
      <div className="w-full max-w-sm flex-1 overflow-hidden relative">
        <div
          className="flex w-[300%] h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(calc(-${offset} * 33.3333%))` }}
        >
          {/* Match */}
          <div className={`w-1/3 h-full overflow-y-auto no-scrollbar transition-opacity duration-300 ease-out ${activeTab === "match" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <MatchScreen onSwitchToRankings={() => setActiveTab("rankings")} />
          </div>

          {/* Rankings */}
          <div className={`w-1/3 h-full overflow-y-auto no-scrollbar transition-opacity duration-300 ease-out ${activeTab === "rankings" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <RankingsScreen />
          </div>

          {/* Profile */}
          <div className={`w-1/3 h-full overflow-y-auto no-scrollbar transition-opacity duration-300 ease-out ${activeTab === "profile" ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <ProfileScreen />
          </div>
        </div>
      </div>

      {/* Floating Glass Bottom Nav — 3 tabs */}
      <nav className="fixed bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 select-none">
        <div className="relative p-1 rounded-full bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.18),0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center">
          {/* Sliding active pill — 1/3 width */}
          <div
            className="absolute top-1 bottom-1 rounded-full bg-neutral-900 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: "calc(33.333% - 5.33px)",
              left: offset === 0 ? "4px" : offset === 1 ? "calc(33.333% + 1.33px)" : "calc(66.666% + 2.66px)",
            }}
          />

          {/* Tab: Match */}
          <button
            onClick={() => setActiveTab("match")}
            className={`relative z-10 flex items-center justify-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium transition-colors duration-200 active:scale-95 ${
              activeTab === "match" ? "text-white font-semibold" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${activeTab === "match" ? "text-white" : "text-neutral-400"}`} />
            <span>Match</span>
          </button>

          {/* Tab: Rankings */}
          <button
            onClick={() => setActiveTab("rankings")}
            className={`relative z-10 flex items-center justify-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium transition-colors duration-200 active:scale-95 ${
              activeTab === "rankings" ? "text-white font-semibold" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Award className={`w-3.5 h-3.5 ${activeTab === "rankings" ? "text-white" : "text-neutral-400"}`} />
            <span>Rankings</span>
          </button>

          {/* Tab: Profile */}
          <button
            onClick={() => setActiveTab("profile")}
            className={`relative z-10 flex items-center justify-center gap-1.5 px-5 py-2 rounded-full text-xs font-medium transition-colors duration-200 active:scale-95 ${
              activeTab === "profile" ? "text-white font-semibold" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <User className={`w-3.5 h-3.5 ${activeTab === "profile" ? "text-white" : "text-neutral-400"}`} />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
