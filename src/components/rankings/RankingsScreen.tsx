"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatSB } from "@/lib/utils/format";
import {
  Award,
  CheckCircle2,
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  Info,
} from "lucide-react";

interface RankingsScreenProps {
  onSelectStudentForMatch?: (studentId: string) => void;
}

export const RankingsScreen: React.FC<RankingsScreenProps> = () => {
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

  const top1 = sortedStudents[0];
  const restList = sortedStudents.slice(1);

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto px-2 pb-24 pt-1 h-full overflow-y-auto no-scrollbar">
      {/* Editorial Header */}
      <div className="w-full flex items-center justify-between mb-3 px-1">
        <div>
          <div className="flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gctu-logo.png" alt="GCTU Crest" className="w-4 h-4 object-contain rounded-xs" />
            <h2 className="text-base font-bold text-neutral-900 tracking-tight">
              Campus Leaderboard
            </h2>
          </div>
          <p className="text-[11px] text-neutral-500">
            Ranked by SkillBridge achievement points
          </p>
        </div>

        <button
          onClick={() => setIsSbInfoOpen(true)}
          className="text-[11px] font-medium text-neutral-600 hover:text-neutral-900 px-2 py-1 rounded-md bg-neutral-100 hover:bg-neutral-200/80 transition-colors"
        >
          About SB
        </button>
      </div>

      {/* Category Pills */}
      <div className="w-full overflow-x-auto pb-2.5 mb-3 flex items-center gap-1.5 no-scrollbar">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          const label =
            cat === "Software Engineering"
              ? "Code"
              : cat === "UI/UX & Product Design"
              ? "Design"
              : cat === "Mobile App Development"
              ? "Mobile"
              : cat === "Data Science & AI"
              ? "AI & Data"
              : cat === "Cybersecurity & Networks"
              ? "Security"
              : cat === "Hardware & Embedded Systems"
              ? "Hardware"
              : "All";

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap transition-colors ${
                isSelected
                  ? "bg-neutral-900 text-white"
                  : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Featured #01 Prodigy Card */}
      {top1 && (
        <div className="w-full bg-neutral-900 text-white rounded-3xl p-4 mb-4 shadow-sm relative overflow-hidden">
          <div className="flex items-start justify-between mb-3">
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
              Rank #01 · Campus Leader
            </span>
            <div className="flex items-center gap-1 bg-white/10 text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-semibold font-mono">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>{formatSB(top1.sbPoints)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Avatar src={top1.avatarUrl} alt={top1.fullName} size="lg" className="ring-2 ring-white/20" />
            <div className="min-w-0 flex-1">
              <Link
                href={`/students/${top1.id}`}
                className="font-bold text-sm text-white hover:text-neutral-200 truncate flex items-center gap-1 group"
              >
                <span>{top1.fullName}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </Link>
              <span className="text-xs text-neutral-300 block truncate mt-0.5">
                {top1.headline}
              </span>
              <span className="text-[11px] text-neutral-400 block mt-0.5">
                {top1.programme.replace("BSc ", "")} · {top1.academicLevel}
              </span>
            </div>
          </div>

          {top1.portfolio.length > 0 && (
            <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-300">
              <span className="truncate max-w-[200px]">
                Build: {top1.portfolio[0].title}
              </span>
              <Link
                href={`/students/${top1.id}`}
                className="text-[11px] text-neutral-400 hover:text-white font-medium shrink-0 flex items-center gap-0.5"
              >
                <span>Profile</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Tabular Ranked List (#02 and below) */}
      <div className="w-full flex flex-col gap-2">
        {restList.map((student, index) => {
          const rank = index + 2;
          const isCurrentUser = student.id === currentUser.id;

          return (
            <div
              key={student.id}
              className={`p-3 bg-white rounded-2xl border transition-all flex items-center justify-between gap-2.5 shadow-2xs ${
                isCurrentUser
                  ? "border-neutral-900 bg-neutral-50/50"
                  : "border-neutral-200/80 hover:border-neutral-300"
              }`}
            >
              {/* Rank number & Avatar */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs font-semibold text-neutral-400 w-5 text-center shrink-0">
                  {rank < 10 ? `0${rank}` : rank}
                </span>

                <Link href={`/students/${student.id}`} className="shrink-0 relative">
                  <Avatar src={student.avatarUrl} alt={student.fullName} size="md" />
                </Link>

                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/students/${student.id}`}
                      className="font-semibold text-xs text-neutral-900 hover:text-blue-600 truncate block"
                    >
                      {student.fullName}
                    </Link>
                    {isCurrentUser && (
                      <span className="text-[9px] bg-neutral-100 text-neutral-700 px-1 rounded font-medium">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-neutral-500 block truncate">
                    {student.skills[0]?.name || student.programme.replace("BSc ", "")}
                  </span>
                </div>
              </div>

              {/* SB Score & Action */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs font-semibold text-neutral-900">
                  {formatSB(student.sbPoints)}
                </span>

                <Link href={`/students/${student.id}`}>
                  <button className="w-7 h-7 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Modal */}
      <Modal
        isOpen={isSbInfoOpen}
        onClose={() => setIsSbInfoOpen(false)}
        title="SkillBridge Points (SB)"
        description="The merit system for student achievements and peer collaboration."
      >
        <div className="flex flex-col gap-3.5 text-xs text-neutral-700">
          <p className="leading-relaxed">
            SB points reflect verified output on campus. They are awarded when students ship working projects, win hackathons, and mentor their peers.
          </p>

          <div className="flex flex-col gap-1.5 pt-2 border-t border-neutral-100">
            <div className="flex justify-between py-1 border-b border-neutral-100">
              <span className="text-neutral-600">Shipped verified project</span>
              <span className="font-mono font-semibold text-neutral-900">+100 SB</span>
            </div>
            <div className="flex justify-between py-1 border-b border-neutral-100">
              <span className="text-neutral-600">Hackathon placement</span>
              <span className="font-mono font-semibold text-neutral-900">+150 SB</span>
            </div>
            <div className="flex justify-between py-1 border-b border-neutral-100">
              <span className="text-neutral-600">Live video code review / mentorship</span>
              <span className="font-mono font-semibold text-neutral-900">+50 SB</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-neutral-600">Peer vouch for verified ability</span>
              <span className="font-mono font-semibold text-neutral-900">+20 SB</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setIsSbInfoOpen(false)}>
              Understood
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
