"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StudentCard } from "@/components/shared/StudentCard";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { OpportunityCard } from "@/components/shared/OpportunityCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SKILL_CATEGORIES } from "@/lib/mock-data/skills";
import {
  Compass,
  Layers,
  Briefcase,
  Users,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Search,
  Code2,
  Palette,
  Cpu,
  Smartphone,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  const { students, projects, opportunities } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredStudents =
    activeCategory === "All"
      ? students.slice(0, 4)
      : students
          .filter((s) => s.skills.some((sk) => sk.category === activeCategory))
          .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-blue-50/50 via-slate-50/30 to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/70 border border-blue-200/80 text-blue-800 text-xs font-semibold mb-6 shadow-2xs">
                <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                <span>Ghana Communication Technology University (GCTU)</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.12]">
                Your skills deserve to be{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 underline decoration-blue-200 decoration-wavy decoration-2">
                  discovered.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Discover talented students, connect with people who complement your abilities, collaborate on meaningful projects and turn your skills into opportunities.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Link href="/discover">
                  <Button size="lg" className="w-full sm:w-auto shadow-md shadow-blue-500/20">
                    <Compass className="w-4 h-4 mr-2" />
                    <span>Discover GCTU Talent</span>
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    <Layers className="w-4 h-4 mr-2" />
                    <span>Explore Student Projects</span>
                  </Button>
                </Link>
              </div>

              {/* Verified Trust Strip */}
              <div className="mt-10 pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-6 text-xs text-slate-500">
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verified GCTU Student Profiles</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Peer-to-Peer Networking</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <Briefcase className="w-4 h-4 text-indigo-600" />
                  <span>Direct Skill Monetization</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 p-6 flex flex-col gap-4">
                {/* Header of preview card */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Live Student Activity
                    </span>
                  </div>
                  <Badge variant="secondary" size="sm">Tesano Campus</Badge>
                </div>

                {/* Sample Student Profile Micro-card */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-200 shrink-0 ring-2 ring-blue-500/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                        alt="Kofi Mensah"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">Kofi Mensah</h4>
                      <p className="text-[11px] text-slate-500 truncate">BSc Computer Science • Level 400</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 px-1.5 py-0.2 rounded">Next.js</span>
                        <span className="text-[10px] font-semibold bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded">TypeScript</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                    Available
                  </span>
                </div>

                {/* Sample Live Project Mini */}
                <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-100 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-blue-700 tracking-wider">
                      Collaborative Project
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500">2 spots open</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">
                    CampusPulse GCTU • Shuttle Telemetry
                  </h4>
                  <p className="text-[11px] text-slate-600 line-clamp-2">
                    Live GPS tracker for Tesano campus shuttles and lecture hall occupancy.
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px] text-blue-600 font-semibold">
                    <span>Led by Computer Science team</span>
                    <span className="flex items-center gap-1">
                      View details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                {/* Mini Stat row */}
                <div className="grid grid-cols-3 gap-2 pt-2 text-center border-t border-slate-100">
                  <div className="p-2 bg-slate-50/70 rounded-lg">
                    <div className="text-lg font-bold text-slate-900">120+</div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Students</div>
                  </div>
                  <div className="p-2 bg-slate-50/70 rounded-lg">
                    <div className="text-lg font-bold text-slate-900">28</div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Projects</div>
                  </div>
                  <div className="p-2 bg-slate-50/70 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">GH₵ 9k+</div>
                    <div className="text-[10px] text-slate-500 uppercase font-semibold">Opportunities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Address Section */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
              Why SkillBridge?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mt-3">
              Unlocking student talent across faculties.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
              At GCTU, brilliant programmers, designers, hardware builders and data scientists study in parallel, yet rarely meet outside their specific classrooms. SkillBridge tears down the silos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Discover Hidden Talent
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Need a Flutter developer for your final year project or a Figma designer for your pitch? Search directly by skill, proficiency, and campus availability instead of spamming WhatsApp groups.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Build Meaningful Teams
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Form multidisciplinary teams combining computer science, business systems, engineering, and data science to tackle real campus problems, hackathons, and commercial prototypes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-200 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Monetize & Gain Experience
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect with student founders, university departments, and local businesses offering paid gigs, stipends, and portfolio-worthy collaborations tailored to student schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Student Talent Discovery */}
      <section className="py-16 md:py-24 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
                Featured Students
              </span>
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight mt-3">
                Meet talented GCTU students
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-xl">
                Explore profiles of students actively open for collaboration, hackathons, and project teams.
              </p>
            </div>

            <Link href="/discover">
              <Button variant="outline" className="shrink-0">
                <span>View All Students</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                activeCategory === "All"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.slice(0, 5).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Student Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collaborative Projects */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 border border-indigo-200/60 px-3 py-1 rounded-full">
                Real Projects
              </span>
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight mt-3">
                Collaborative Student Initiatives
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-xl">
                Explore student-founded initiatives seeking developers, designers, and researchers to join their team.
              </p>
            </div>

            <Link href="/projects">
              <Button variant="outline" className="shrink-0">
                <span>Explore All Projects</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Preview */}
      <section className="py-16 md:py-24 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">
                Opportunities
              </span>
              <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight mt-3">
                Put your skills to work
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-xl">
                Discover paid student ventures, campus projects, and research roles seeking your specific abilities.
              </p>
            </div>

            <Link href="/opportunities">
              <Button variant="outline" className="shrink-0">
                <span>View All Opportunities</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opportunities.slice(0, 3).map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </div>
      </section>

      {/* How SkillBridge Works */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
              Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mt-3">
              How SkillBridge Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Four intuitive steps from student sign-up to project launch and career growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">Build Your Skill Profile</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                List your academic programme, verified technical skills, proficiency levels, and past semester builds.
              </p>
            </div>

            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">Discover Collaborators</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Filter students by faculty, programme, level, and specific framework needs. Send connection requests with a personal note.
              </p>
            </div>

            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">Team Up on Projects</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Post your project with required roles or apply to join an ongoing student initiative with one click.
              </p>
            </div>

            <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center mb-4">
                4
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-2">Unlock Opportunities</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Build a track record of delivered projects, receive peer endorsements, and access paid gigs and campus stipends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Call To Action */}
      <section className="py-20 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Badge className="bg-white/10 text-white border-white/20 mb-4" size="md">
            Join the GCTU Student Network
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Ready to showcase your abilities and build with fellow students?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Create your SkillBridge student profile in 2 minutes. Start connecting with developers, designers, and innovators across GCTU.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-white text-blue-800 hover:bg-slate-100 shadow-lg shadow-blue-900/40 font-bold px-8">
                <span>Create Student Account</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/discover">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <span>Explore Talent as Visitor</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
