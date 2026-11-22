"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { Modal } from "@/components/ui/Modal";
import {
  Trophy,
  Crown,
  Medal,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Flame,
  CheckCircle2,
  Info,
  GraduationCap,
  Layers,
  Search,
  Zap,
} from "lucide-react";

interface RankingsScreenProps {
  onSelectStudentForMatch?: (studentId: string) => void;
}

export const RankingsScreen: React.FC<RankingsScreenProps> = ({ onSelectStudentForMatch }) => {
  const { students, currentUser } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSbInfoOpen, setIsSbInfoOpen] = useState(false);

  const categories = [
    "All",
    "Software Engineering",
    "UI/UX & Product Design",
    "Mobile App Development",
    "Data Science & AI",
    "Cybersecurity & Networks",
    "Hardware & Embedded Systems",
  ];

  // Sort all students descending by SB points
  const sortedStudents = useMemo(() => {
    let list = [...students].sort((a, b) => b.sbPoints - a.sbPoints);

    if (selectedCategory !== "All") {
      list = list.filter((s) => s.skills.some((sk) => sk.category === selectedCategory));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.headline.toLowerCase().includes(q) ||
          s.skills.some((sk) => sk.name.toLowerCase().includes(q))
      );
    }

    return list;
  }, [students, selectedCategory, searchQuery]);

  // Top 3 Podium
  const top1 = sortedStudents[0];
  const top2 = sortedStudents[1];
  const top3 = sortedStudents[2];
  const restList = sortedStudents.slice(3);

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto px-4 pb-24 pt-2">
      {/* Header & SB Explanation Pill */}
      <div className="w-full flex items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h1 className="text-xl font-black text-slate-950 tracking-tight">
              Campus Leaderboard
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Top GCTU student prodigies ranked by SB achievement points
          </p>
        </div>

        <button
          onClick={() => setIsSbInfoOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-full text-xs font-bold transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>What is SB?</span>
        </button>
      </div>

      {/* Category Pills Slider */}
      <div className="w-full overflow-x-auto pb-2 mb-4 flex items-center gap-1.5 no-scrollbar">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-semibold whitespace-nowrap transition-colors ${
                isSelected
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat === "Software Engineering"
                ? "Code & Web"
                : cat === "UI/UX & Product Design"
                ? "UI/UX Design"
                : cat === "Mobile App Development"
                ? "Mobile Apps"
                : cat === "Data Science & AI"
                ? "Data & AI"
                : cat === "Cybersecurity & Networks"
                ? "Security"
                : cat === "Hardware & Embedded Systems"
                ? "Hardware & IoT"
                : "All Categories"}
            </button>
          );
        })}
      </div>

      {/* Podium for Top 3 (Olympic Style: 2 - 1 - 3) */}
      {sortedStudents.length >= 3 && (
        <div className="w-full bg-gradient-to-b from-slate-900 to-indigo-950 rounded-3xl p-5 mb-5 text-white shadow-xl border border-indigo-900/50">
          <div className="text-center mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              Campus Podium · Top Prodigies
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 items-end pt-2">
            {/* 2nd Place (Silver) */}
            {top2 && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-2">
                  <Avatar
                    src={top2.avatarUrl}
                    alt={top2.fullName}
                    size="lg"
                    className="ring-3 ring-slate-300 shadow-md"
                  />
                  <div className="absolute -top-2.5 -right-1 bg-slate-300 text-slate-900 w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shadow-md">
                    2
                  </div>
                </div>
                <Link
                  href={`/students/${top2.id}`}
                  className="font-bold text-xs text-white hover:text-blue-300 truncate w-full block"
                >
                  {top2.fullName.split(" ")[0]}
                </Link>
                <span className="text-[10px] text-slate-300 truncate w-full block">
                  {top2.skills[0]?.name || "Design"}
                </span>
                <div className="mt-1 px-2 py-0.5 rounded-full bg-white/15 text-amber-300 text-[11px] font-black flex items-center gap-0.5">
                  <Flame className="w-3 h-3 text-amber-400" />
                  <span>{top2.sbPoints} SB</span>
                </div>
              </div>
            )}

            {/* 1st Place (Gold Crown) */}
            {top1 && (
              <div className="flex flex-col items-center text-center -translate-y-2">
                <div className="relative mb-2">
                  <Crown className="w-6 h-6 text-amber-400 mx-auto -mb-1 animate-bounce" />
                  <Avatar
                    src={top1.avatarUrl}
                    alt={top1.fullName}
                    size="xl"
                    className="ring-4 ring-amber-400 shadow-xl"
                  />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.2 rounded-full shadow-md uppercase tracking-wider">
                    #1 Prodigy
                  </div>
                </div>
                <Link
                  href={`/students/${top1.id}`}
                  className="font-black text-sm text-white hover:text-amber-300 truncate w-full block mt-1"
                >
                  {top1.fullName}
                </Link>
                <span className="text-[11px] text-indigo-200 truncate w-full block">
                  {top1.headline.split("|")[0]}
                </span>
                <div className="mt-1 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black shadow-md flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{top1.sbPoints} SB</span>
                </div>
              </div>
            )}

            {/* 3rd Place (Bronze) */}
            {top3 && (
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-2">
                  <Avatar
                    src={top3.avatarUrl}
                    alt={top3.fullName}
                    size="lg"
                    className="ring-3 ring-amber-600 shadow-md"
                  />
                  <div className="absolute -top-2.5 -right-1 bg-amber-600 text-white w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shadow-md">
                    3
                  </div>
                </div>
                <Link
                  href={`/students/${top3.id}`}
                  className="font-bold text-xs text-white hover:text-blue-300 truncate w-full block"
                >
                  {top3.fullName.split(" ")[0]}
                </Link>
                <span className="text-[10px] text-slate-300 truncate w-full block">
                  {top3.skills[0]?.name || "Code"}
                </span>
                <div className="mt-1 px-2 py-0.5 rounded-full bg-white/15 text-amber-300 text-[11px] font-black flex items-center gap-0.5">
                  <Flame className="w-3 h-3 text-amber-400" />
                  <span>{top3.sbPoints} SB</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Leaderboard List (#4 and below) */}
      <div className="w-full flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
          <span>Rank & Student</span>
          <span>SB Points & Action</span>
        </div>

        {restList.map((student, index) => {
          const rank = index + 4;
          const isCurrentUser = student.id === currentUser.id;

          return (
            <div
              key={student.id}
              className={`p-3.5 bg-white rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 shadow-xs ${
                isCurrentUser
                  ? "border-blue-500/80 bg-blue-50/30 ring-1 ring-blue-500/20"
                  : "border-slate-200/80 hover:border-slate-300"
              }`}
            >
              {/* Left: Rank + Avatar + Name & Level */}
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 text-center font-black text-sm text-slate-400 shrink-0">
                  #{rank}
                </span>

                <Link href={`/students/${student.id}`} className="shrink-0 relative">
                  <Avatar src={student.avatarUrl} alt={student.fullName} size="md" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </Link>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/students/${student.id}`}
                      className="font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-600 truncate block"
                    >
                      {student.fullName}
                    </Link>
                    {isCurrentUser && (
                      <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.2 rounded font-bold">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 block truncate">
                    {student.academicLevel} • {student.programme.replace("BSc ", "")}
                  </span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded font-medium truncate max-w-[140px]">
                      {student.skills[0]?.name || "Engineering"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: SB Points + Match Button */}
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="text-right">
                  <span className="font-black text-xs sm:text-sm text-slate-900 flex items-center justify-end gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{student.sbPoints.toLocaleString()}</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">
                    SB Points
                  </span>
                </div>

                <Link href={`/students/${student.id}`}>
                  <Button variant="outline" size="sm" className="text-xs px-2.5 py-1 h-8 rounded-xl">
                    View
                  </Button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* SB Explanation Modal */}
      <Modal
        isOpen={isSbInfoOpen}
        onClose={() => setIsSbInfoOpen(false)}
        title="What are SB Points?"
        description="SkillBridge Points are special achievement tokens awarded for real campus building and collaboration."
      >
        <div className="flex flex-col gap-4">
          <div className="p-4 bg-amber-50 border border-amber-200/80 rounded-2xl flex items-start gap-3">
            <Trophy className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-amber-950 text-sm">The SkillBridge Merit System</h4>
              <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                SB points quantify a student&apos;s real-world building output, peer respect, and willingness to mentor. They are not based on exams or attendance.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              How Students Earn SB:
            </span>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-700">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span>Shipping a verified portfolio build</span>
                <span className="font-bold text-emerald-600">+100 SB</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span>Placing in GCTU or National Hackathons</span>
                <span className="font-bold text-emerald-600">+150 SB</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span>Live video mentorship / code review</span>
                <span className="font-bold text-emerald-600">+50 SB</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span>Peer vouch for verified skill competency</span>
                <span className="font-bold text-emerald-600">+20 SB</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setIsSbInfoOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
