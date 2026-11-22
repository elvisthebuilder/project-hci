"use client";

import React, { useState } from "react";
import { MatchScreen } from "@/components/match/MatchScreen";
import { RankingsScreen } from "@/components/rankings/RankingsScreen";
import { Zap, Award } from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"match" | "rankings">("match");

  return (
    <div className="min-h-screen bg-neutral-50/50 flex flex-col items-center">
      {/* Top Header: Just a clean, elegant calligraphed "SkillBridge" title */}
      <header className="w-full max-w-sm pt-6 pb-2 px-4 flex items-center justify-center">
        <h1
          className="text-3xl text-neutral-900 tracking-wide select-none"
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

      {/* Main Screen Content */}
      <main className="w-full max-w-sm flex-1 flex flex-col items-center pb-20">
        {activeTab === "match" ? (
          <MatchScreen onSwitchToRankings={() => setActiveTab("rankings")} />
        ) : (
          <RankingsScreen />
        )}
      </main>

      {/* Floating Fluid Glass Bottom Navigation (2 Tabs Only) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none">
        <div className="relative w-64 p-1 rounded-full bg-white/75 backdrop-blur-2xl border border-white/80 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.18),0_4px_16px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] flex items-center">
          {/* Animated Fluid Indicator Pill */}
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
