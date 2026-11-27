"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { StudentCard } from "@/components/shared/StudentCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { SKILL_CATEGORIES, POPULAR_TAGS } from "@/lib/mock-data/skills";
import { MOCK_UNIVERSITIES } from "@/lib/mock-data/universities";
import {
  Search,
  Filter,
  GraduationCap,
  Sparkles,
  RotateCcw,
  Users,
  Compass,
} from "lucide-react";

export default function DiscoverPage() {
  const { students } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProgramme, setSelectedProgramme] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedAvailability, setSelectedAvailability] = useState("All");
  const [selectedUniversity, setSelectedUniversity] = useState("gctu");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Extract unique programmes
  const programmes = useMemo(() => {
    const list = Array.from(new Set(students.map((s) => s.programme)));
    return ["All", ...list];
  }, [students]);

  const academicLevels = ["All", "Level 100", "Level 200", "Level 300", "Level 400"];
  const availabilities = [
    "All",
    "Available for collaboration",
    "Open to Mentor & Peer Tutoring",
    "Available for gigs",
    "Open to hackathons",
  ];

  // Filtering logic
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      // University filter
      if (selectedUniversity && student.universityId !== selectedUniversity) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = student.fullName.toLowerCase().includes(query);
        const matchesBio = student.bio.toLowerCase().includes(query);
        const matchesHeadline = student.headline.toLowerCase().includes(query);
        const matchesSkills = student.skills.some((sk) =>
          sk.name.toLowerCase().includes(query)
        );
        if (!matchesName && !matchesBio && !matchesHeadline && !matchesSkills) {
          return false;
        }
      }

      // Selected Tag
      if (selectedTag) {
        const hasTag = student.skills.some(
          (sk) => sk.name.toLowerCase() === selectedTag.toLowerCase()
        );
        if (!hasTag) return false;
      }

      // Category filter
      if (selectedCategory !== "All") {
        const matchesCat = student.skills.some(
          (sk) => sk.category === selectedCategory
        );
        if (!matchesCat) return false;
      }

      // Programme filter
      if (selectedProgramme !== "All" && student.programme !== selectedProgramme) {
        return false;
      }

      // Academic level filter
      if (selectedLevel !== "All" && student.academicLevel !== selectedLevel) {
        return false;
      }

      // Availability filter
      if (
        selectedAvailability !== "All" &&
        student.availability !== selectedAvailability
      ) {
        return false;
      }

      return true;
    });
  }, [
    students,
    searchQuery,
    selectedCategory,
    selectedProgramme,
    selectedLevel,
    selectedAvailability,
    selectedUniversity,
    selectedTag,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedProgramme("All");
    setSelectedLevel("All");
    setSelectedAvailability("All");
    setSelectedTag(null);
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedCategory !== "All" ||
    selectedProgramme !== "All" ||
    selectedLevel !== "All" ||
    selectedAvailability !== "All" ||
    selectedTag !== null;

  return (
    <AppShell>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Discover Student Talent
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Find and connect with fellow students at Ghana Communication Technology University (GCTU) based on verified skills, projects, and collaboration interests.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="default" size="md">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{filteredStudents.length} Students Listed</span>
            </Badge>
          </div>
        </div>

        {/* Search & University Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/90 shadow-xs flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-8">
              <Input
                placeholder="Search by student name, skill (e.g. Next.js, Figma, Flutter), or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
                className="h-11 text-sm"
              />
            </div>

            {/* University Selector (Multi-University architectural readiness) */}
            <div className="md:col-span-4">
              <div className="relative">
                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="w-full h-11 px-3.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
                >
                  {MOCK_UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} {u.isActive ? "(Active)" : "(Coming Soon)"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Popular Tag Quick Filters */}
          <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Popular Skills:</span>
            </span>
            {POPULAR_TAGS.slice(0, 8).map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(isSelected ? null : tag)}
                  className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                    isSelected
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                <option value="All">All Categories</option>
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Programme dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Programme:</span>
              <select
                value={selectedProgramme}
                onChange={(e) => setSelectedProgramme(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {programmes.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Academic Level */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Level:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {academicLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Availability:</span>
              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {availabilities.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              <span>Reset Filters</span>
            </Button>
          )}
        </div>

        {/* Results grid */}
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="No students matched your criteria"
            description="Try adjusting your search terms, changing the skill category, or resetting your filters to explore all available students."
            action={
              <Button variant="primary" size="sm" onClick={resetFilters}>
                Clear All Filters
              </Button>
            }
          />
        )}
      </div>
    </AppShell>
  );
}
