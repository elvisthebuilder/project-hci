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
  ChevronDown,
  GraduationCap,
  Info,
  Search,
  X,
} from "lucide-react";

interface RankingsScreenProps {
  onSelectStudentForMatch?: (studentId: string) => void;
}

export const RankingsScreen: React.FC<RankingsScreenProps> = () => {
  const { students, currentUser } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSchool, setSelectedSchool] = useState<string>("All Universities");
  const [isSchoolMenuOpen, setIsSchoolMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSbInfoOpen, setIsSbInfoOpen] = useState(false);

  const schools = [
    { id: "all", name: "All Universities", short: "All" },
    { id: "gctu", name: "Ghana Communication Tech Univ", short: "GCTU" },
    { id: "ug", name: "University of Ghana", short: "UG" },
    { id: "knust", name: "KNUST", short: "KNUST" },
    { id: "ashesi", name: "Ashesi University", short: "Ashesi" },
  ];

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

    if (selectedSchool !== "All Universities") {
      list = list.filter((s) => s.universityName.toLowerCase().includes(selectedSchool.toLowerCase()) || s.universityId.toLowerCase() === selectedSchool.toLowerCase());
    }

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
  }, [students, selectedSchool, selectedCategory, searchQuery]);

  const top1 = sortedStudents[0];
  const restList = sortedStudents.slice(1);

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto px-3 pb-24 pt-2 h-full overflow-y-auto no-scrollbar">
      {/* Header with School Filter on the Left and Centered Leaderboard */}
      <div className="w-full shrink-0 mb-3 px-1">
        <div className="relative flex items-center justify-center">
          {/* School Selector Dropdown Trigger on the Left */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={() => setIsSchoolMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 bg-white border border-neutral-200/90 hover:border-neutral-300 px-2 py-1 rounded-full shadow-2xs hover:bg-neutral-50 transition-colors"
              title="Filter by School"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gctu-logo.png" alt="School" className="w-4 h-4 object-contain rounded-full" />
              <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-200 ${isSchoolMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* School Dropdown Menu */}
            {isSchoolMenuOpen && (
              <div className="absolute left-0 mt-1.5 w-48 bg-white rounded-2xl shadow-xl border border-neutral-200/90 py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-3 py-1 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  Select University
                </div>
                {schools.map((sch) => (
                  <button
                    key={sch.id}
                    onClick={() => {
                      setSelectedSchool(sch.id === "all" ? "All Universities" : sch.name);
                      setIsSchoolMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-neutral-50 transition-colors ${
                      (sch.id === "all" && selectedSchool === "All Universities") || selectedSchool === sch.name
                        ? "font-bold text-neutral-950 bg-neutral-50/80"
                        : "text-neutral-600"
                    }`}
                  >
                    <span className="truncate">{sch.short} - {sch.name}</span>
                    {((sch.id === "all" && selectedSchool === "All Universities") || selectedSchool === sch.name) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Centered Title */}
          <h2 className="text-xl font-bold text-neutral-900 tracking-tight text-center">
            Leaderboard
          </h2>
        </div>

        <p className="text-[11px] text-neutral-500 text-center mt-0.5">
          {selectedSchool === "All Universities" ? "All Universities" : selectedSchool} · SB achievement points
        </p>

        <div className="flex justify-center mt-1.5">
          <button
            onClick={() => setIsSbInfoOpen(true)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-600 hover:text-neutral-900 px-3 py-1 rounded-full bg-white border border-neutral-200/80 shadow-2xs hover:bg-neutral-50 transition-colors"
          >
            <Award className="w-3 h-3 text-amber-500" />
            <span>How SB Works</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="w-full shrink-0 mb-2.5 px-1">
        <div className="relative flex items-center w-full">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student, skill, or programme..."
            className="w-full bg-white border border-neutral-200/90 rounded-xl pl-9 pr-8 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 p-0.5 text-neutral-400 hover:text-neutral-600 rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Filter Bar - explicit shrink-0 and visible padding */}
      <div className="w-full shrink-0 overflow-x-auto py-1 mb-3 flex items-center gap-2 no-scrollbar px-1">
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
              className={`text-xs px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-all duration-200 active:scale-95 shrink-0 ${
                isSelected
                  ? "bg-neutral-900 text-white shadow-xs"
                  : "bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 shadow-2xs"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Featured #01 Prodigy Podium Card - explicit shrink-0 */}
      {top1 && (
        <div className="relative w-full shrink-0 bg-neutral-950 text-white rounded-[26px] p-4 sm:p-5 mb-4 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.25)] border border-neutral-800/90 overflow-hidden group">
          {/* Subtle Ambient Radial Lighting */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 15%, #f59e0b 0%, transparent 55%), radial-gradient(circle at 10% 90%, #6366f1 0%, transparent 50%)",
            }}
          />

          <div className="relative z-10 flex items-start justify-between mb-3.5">
            <div className="flex items-center gap-1.5 bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-wider font-semibold text-amber-300 uppercase">
                Rank #01 · Campus Leader
              </span>
            </div>

            {/* Top Score */}
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-amber-300 font-mono font-bold text-xs shadow-inner border border-white/10">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>{formatSB(top1.sbPoints)}</span>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3.5 mb-3.5">
            <div className="relative">
              <Avatar
                src={top1.avatarUrl}
                alt={top1.fullName}
                size="lg"
                className="ring-2 ring-amber-400/60 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 text-neutral-950 font-black text-[10px] flex items-center justify-center shadow-xs">
                1
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/students/${top1.id}`}
                  className="font-bold text-sm sm:text-base text-white hover:text-amber-200 transition-colors truncate"
                >
                  {top1.fullName}
                </Link>
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              </div>
              <span className="text-xs text-neutral-300 block truncate mt-0.5 font-normal">
                {top1.headline}
              </span>
              <span className="text-[11px] text-neutral-400 block mt-0.5">
                {top1.programme.replace("BSc ", "")} · {top1.academicLevel}
              </span>
            </div>
          </div>

          {/* Top 1 Skills Badge Pills */}
          <div className="relative z-10 flex flex-wrap gap-1.5 mb-3">
            {top1.skills.slice(0, 3).map((sk) => (
              <span
                key={sk.id}
                className="text-[10px] bg-white/10 backdrop-blur-md border border-white/15 text-neutral-200 px-2.5 py-0.5 rounded-full font-medium"
              >
                {sk.name}
              </span>
            ))}
          </div>

          {top1.portfolio.length > 0 && (
            <div className="relative z-10 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300">
              <span className="truncate max-w-[210px] text-neutral-300 text-[11px]">
                <strong className="text-white font-medium">Shipped:</strong> {top1.portfolio[0].title}
              </span>
              <Link
                href={`/students/${top1.id}`}
                className="text-[11px] text-neutral-300 hover:text-white font-semibold shrink-0 flex items-center gap-0.5 transition-colors group-hover:translate-x-0.5 duration-150"
              >
                <span>View</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Tabular Ranked List (#02 and below) with refined spacing and aesthetic */}
      <div className="w-full flex flex-col gap-2">
        {sortedStudents.length === 0 ? (
          <div className="w-full text-center py-10 px-4 bg-white rounded-2xl border border-neutral-200/80 shadow-2xs">
            <Search className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
            <h4 className="text-xs font-semibold text-neutral-800">No students found</h4>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              No students match "{searchQuery}". Try searching for another skill or name.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          restList.map((student, index) => {
            const rank = index + 2;
            const isCurrentUser = student.id === currentUser.id;
            const isTop3 = rank <= 3;

            return (
              <div
                key={student.id}
                className={`p-3 sm:p-3.5 bg-white rounded-2xl border transition-all duration-200 flex items-center justify-between gap-2.5 shadow-2xs hover:shadow-xs ${
                  isCurrentUser
                    ? "border-neutral-900 bg-neutral-50/80 ring-1 ring-neutral-900/10"
                    : "border-neutral-200/80 hover:border-neutral-300"
                }`}
              >
                {/* Rank number & Avatar */}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`font-mono text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      rank === 2
                        ? "bg-neutral-200/70 text-neutral-800"
                        : rank === 3
                        ? "bg-amber-100 text-amber-900"
                        : "text-neutral-400"
                    }`}
                  >
                    {rank < 10 ? `0${rank}` : rank}
                  </div>

                  <Link href={`/students/${student.id}`} className="shrink-0 relative">
                    <Avatar
                      src={student.avatarUrl}
                      alt={student.fullName}
                      size="md"
                      className="ring-1 ring-black/5"
                    />
                  </Link>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/students/${student.id}`}
                        className="font-bold text-xs sm:text-sm text-neutral-900 hover:text-blue-600 truncate block transition-colors"
                      >
                        {student.fullName}
                      </Link>
                      {isCurrentUser && (
                        <span className="text-[9px] bg-neutral-900 text-white px-1.5 py-0.2 rounded-full font-medium">
                          You
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-neutral-500 block truncate mt-0.5">
                      {student.skills[0]?.name || student.programme.replace("BSc ", "")} · {student.academicLevel}
                    </span>
                  </div>
                </div>

                {/* SB Score & Action */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="flex items-center gap-1 text-right">
                    <Award className="w-3 h-3 text-amber-500" />
                    <span className="font-mono text-xs font-bold text-neutral-900">
                      {formatSB(student.sbPoints)}
                    </span>
                  </div>

                  <Link href={`/students/${student.id}`}>
                    <button
                      className="w-7 h-7 rounded-full bg-neutral-100 hover:bg-neutral-900 hover:text-white text-neutral-600 flex items-center justify-center transition-all duration-150 active:scale-95 shadow-2xs"
                      title="View Student"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })
        )}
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
