"use client";

import React, { useState } from "react";
import { MatchScreen } from "@/components/match/MatchScreen";
import { RankingsScreen } from "@/components/rankings/RankingsScreen";
import { Zap, Award } from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"match" | "rankings">("match");

  return (
    <div className="h-[100dvh] bg-neutral-50/50 flex flex-col items-center overflow-hidden">
      {/* Top Header: Responsive scaling title */}
      <header className="w-full max-w-sm shrink-0 pt-1 pb-1 px-4 flex items-center justify-center">
        <h1
          className="text-2xl sm:text-3xl text-neutral-900 tracking-wide select-none transition-transform"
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

      {/* Main Viewport Container with Smooth Native Sliding Transition */}
      <div className="w-full max-w-sm flex-1 overflow-hidden relative">
        <div
          className="flex w-[200%] h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: activeTab === "match" ? "translateX(0%)" : "translateX(-50%)",
          }}
        >
          {/* Match Screen Viewport */}
          <div
            className={`w-1/2 h-full overflow-y-auto no-scrollbar transition-opacity duration-300 ease-out ${
              activeTab === "match" ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <MatchScreen onSwitchToRankings={() => setActiveTab("rankings")} />
          </div>

          {/* Rankings Screen Viewport */}
          <div
            className={`w-1/2 h-full overflow-y-auto no-scrollbar transition-opacity duration-300 ease-out ${
              activeTab === "rankings" ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <RankingsScreen />
          </div>
        </div>
      </div>

      {/* Floating Fluid Glass Bottom Navigation (Strictly 2 Tabs) */}
      <nav className="fixed bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 select-none">
        <div className="relative w-56 sm:w-64 p-1 rounded-full bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.18),0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center">
          {/* Fluid Sliding Background Pill */}
          <div
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-neutral-900 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              activeTab === "match" ? "left-1" : "left-[calc(50%+2px)]"
            }`}
          />

          {/* Tab 1: Match */}
          <button
            onClick={() => setActiveTab("match")}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-medium transition-colors duration-200 active:scale-95 ${
              activeTab === "match" ? "text-white font-semibold" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Zap
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                activeTab === "match" ? "text-white scale-105" : "text-neutral-400"
              }`}
            />
            <span>Match</span>
          </button>

          {/* Tab 2: Rankings */}
          <button
            onClick={() => setActiveTab("rankings")}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-medium transition-colors duration-200 active:scale-95 ${
              activeTab === "rankings" ? "text-white font-semibold" : "text-neutral-500 hover:text-neutral-900"
            }`}
          >
            <Award
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                activeTab === "rankings" ? "text-white scale-105" : "text-neutral-400"
              }`}
            />
            <span>Rankings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
