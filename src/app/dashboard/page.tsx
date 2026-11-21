"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { ConnectButton } from "@/components/shared/ConnectButton";
import {
  LayoutDashboard,
  Compass,
  Layers,
  Briefcase,
  Users,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Plus,
  TrendingUp,
  MessageSquare,
  Clock,
} from "lucide-react";

export default function DashboardPage() {
  const { currentUser, students, projects, opportunities, connections } = useApp();

  // Profile completion score calculation
  const hasAvatar = !!currentUser.avatarUrl;
  const hasBio = !!currentUser.bio && currentUser.bio.length > 20;
  const hasSkills = currentUser.skills.length >= 3;
  const hasPortfolio = currentUser.portfolio.length >= 1;
  const hasSocials = Object.values(currentUser.socialLinks).some(Boolean);

  const completionChecks = [hasAvatar, hasBio, hasSkills, hasPortfolio, hasSocials];
  const completionPercentage = Math.round(
    (completionChecks.filter(Boolean).length / completionChecks.length) * 100
  );

  // Suggested connections (not connected yet)
  const suggestedPeers = students
    .filter((s) => s.id !== currentUser.id)
    .slice(0, 3);

  // Recommended projects
  const recommendedProjects = projects.slice(0, 2);

  // Relevant opportunities
  const relevantOpps = opportunities.slice(0, 2);

  // Accepted connections count
  const myConnectionsCount = connections.filter((c) => c.status === "accepted").length;
  const pendingRequestsCount = connections.filter(
    (c) => c.status === "pending" && c.connectedStudentId === currentUser.id
  ).length;

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-start sm:items-center gap-4">
            <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="xl" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  Welcome back, {currentUser.fullName.split(" ")[0]}!
                </h1>
                <Badge variant="default" size="sm">
                  {currentUser.academicLevel}
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {currentUser.programme} • {currentUser.universityName}
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  <Users className="w-3.5 h-3.5 text-blue-600" />
                  <span>{myConnectionsCount} Connections</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{currentUser.projectsCount} Projects</span>
                </span>
                {pendingRequestsCount > 0 && (
                  <>
                    <span>•</span>
                    <Link
                      href="/connections"
                      className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                      <span>{pendingRequestsCount} Pending Request</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <Link href="/projects">
              <Button size="sm" variant="primary">
                <Plus className="w-3.5 h-3.5 mr-1" />
                <span>New Project</span>
              </Button>
            </Link>
            <Link href="/profile">
              <Button size="sm" variant="outline">
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* 3-Column Quick Metrics / Profile Completion */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Strength */}
          <Card className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Profile Strength
                </span>
                <span className="text-xs font-bold text-blue-600">
                  {completionPercentage}%
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {completionPercentage === 100
                  ? "Your profile is fully optimized for skill discovery!"
                  : "Add portfolio links and verify skills to increase your visibility to project leads."}
              </p>
            </div>

            <Link href="/profile" className="pt-3 border-t border-slate-100 mt-3 block">
              <span className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-between">
                <span>Update Skill Portfolio</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </Card>

          {/* Quick Networking Pulse */}
          <Card className="p-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Network Activity
              </span>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl font-black text-slate-900">
                  {myConnectionsCount + pendingRequestsCount}
                </span>
                <span className="text-xs text-emerald-600 font-semibold flex items-center">
                  <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
                  <span>+3 this week</span>
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Students and project leads are actively viewing your verified Next.js and TypeScript skills.
              </p>
            </div>

            <Link href="/connections" className="pt-3 border-t border-slate-100 mt-3 block">
              <span className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-between">
                <span>Manage Connections</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </Card>

          {/* Messages & Chat */}
          <Card className="p-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Collaboration Chats
              </span>
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-bold text-slate-900">
                  3 Active Conversations
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Discussion ongoing with Akua Serwaa regarding the CampusPulse shuttle telemetry UI.
              </p>
            </div>

            <Link href="/messages" className="pt-3 border-t border-slate-100 mt-3 block">
              <span className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-between">
                <span>Open Messages</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </Card>
        </div>

        {/* 2-Column Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (8 cols): Projects & Opportunities */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Recommended Projects */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Recommended Projects for You
                  </h2>
                  <p className="text-xs text-slate-500">
                    Based on your software engineering abilities.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  View all projects
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recommendedProjects.map((p) => (
                  <Card key={p.id} className="p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="default" size="sm">{p.category}</Badge>
                        <span className="text-[10px] text-emerald-600 font-semibold">{p.collaborationAvailability}</span>
                      </div>
                      <Link href={`/projects/${p.id}`} className="font-bold text-sm text-slate-900 hover:text-blue-600 block line-clamp-1">
                        {p.title}
                      </Link>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Users className="w-3 h-3" />
                        <span>{p.currentTeam.length} members</span>
                      </div>
                      <Link href={`/projects/${p.id}`}>
                        <Button size="sm" variant="secondary" className="text-xs">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Relevant Opportunities */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Relevant Gigs & Roles
                  </h2>
                  <p className="text-xs text-slate-500">
                    Opportunities seeking your verified skills.
                  </p>
                </div>
                <Link
                  href="/opportunities"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  View all
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {relevantOpps.map((opp) => (
                  <Card key={opp.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="success" size="sm">{opp.type}</Badge>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded border border-emerald-200">
                          {opp.compensation}
                        </span>
                      </div>
                      <Link href={`/opportunities/${opp.id}`} className="font-bold text-sm text-slate-900 hover:text-blue-600 block">
                        {opp.title}
                      </Link>
                      <span className="text-xs text-slate-500 mt-0.5 block">
                        {opp.organization} • Deadline {opp.deadline}
                      </span>
                    </div>

                    <Link href={`/opportunities/${opp.id}`} className="shrink-0">
                      <Button size="sm" variant="outline">
                        View Opportunity
                      </Button>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Suggested Peers & Quick Shortcuts */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Suggested Students */}
            <Card className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  Suggested Collaborators
                </h3>
                <Link
                  href="/discover"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  More
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {suggestedPeers.map((student) => (
                  <div
                    key={student.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar src={student.avatarUrl} alt={student.fullName} size="sm" />
                      <div className="min-w-0">
                        <Link
                          href={`/students/${student.id}`}
                          className="font-bold text-xs text-slate-900 hover:text-blue-600 truncate block"
                        >
                          {student.fullName}
                        </Link>
                        <span className="text-[11px] text-slate-500 truncate block">
                          {student.programme.replace("BSc ", "")}
                        </span>
                      </div>
                    </div>

                    <ConnectButton
                      studentId={student.id}
                      studentName={student.fullName}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions Shortcuts */}
            <Card className="p-5 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Quick Shortcuts
              </h3>
              <div className="flex flex-col gap-2">
                <Link
                  href="/discover"
                  className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 text-xs font-semibold text-slate-800 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-blue-600" />
                    <span>Search Students by Skill</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
                <Link
                  href="/projects"
                  className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 text-xs font-semibold text-slate-800 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span>Post a Project Idea</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
                <Link
                  href="/profile"
                  className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 text-xs font-semibold text-slate-800 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Manage My Portfolio & Bio</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
