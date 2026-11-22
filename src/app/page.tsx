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
      <main className="w-full max-w-sm flex-1 flex flex-col items-center">
        {activeTab === "match" ? (
          <MatchScreen onSwitchToRankings={() => setActiveTab("rankings")} />
        ) : (
          <RankingsScreen />
        )}
      </main>

      {/* Mobile Bottom Navigation: STRICTLY 2 TABS ONLY */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200/90 py-2.5 px-10 flex items-center justify-around max-w-sm mx-auto shadow-sm">
        {/* Tab 1: Match */}
        <button
          onClick={() => setActiveTab("match")}
          className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all ${
            activeTab === "match"
              ? "text-neutral-950 font-semibold"
              : "text-neutral-400 hover:text-neutral-600 font-normal"
          }`}
        >
          <Zap
            className={`w-5 h-5 ${
              activeTab === "match" ? "text-neutral-950 fill-neutral-950" : "text-neutral-400"
            }`}
          />
          <span className="text-[11px] tracking-tight">Match</span>
        </button>

        {/* Tab 2: Rankings */}
        <button
          onClick={() => setActiveTab("rankings")}
          className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all ${
            activeTab === "rankings"
              ? "text-neutral-950 font-semibold"
              : "text-neutral-400 hover:text-neutral-600 font-normal"
          }`}
        >
          <Award
            className={`w-5 h-5 ${
              activeTab === "rankings" ? "text-neutral-950 fill-neutral-950" : "text-neutral-400"
            }`}
          />
          <span className="text-[11px] tracking-tight">Rankings</span>
        </button>
      </nav>
    </div>
  );
}
