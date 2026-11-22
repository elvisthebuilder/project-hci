"use client";

import React, { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { ConnectButton } from "@/components/shared/ConnectButton";
import { formatSB } from "@/lib/utils/format";
import {
  GraduationCap,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  ExternalLink,
  Github,
  Linkedin,
  Globe,
  MessageSquare,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  FolderGit2,
  Trophy,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function StudentProfilePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { students, currentUser, getConnectionStatus, isAuthenticated } = useApp();

  const student = students.find((s) => s.id === resolvedParams.id);

  if (!student) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900">Student Profile Not Found</h2>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            The student profile you are looking for does not exist or may have been removed.
          </p>
          <Link href="/discover">
            <Button variant="primary">Back to Discover</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const isSelf = currentUser.id === student.id;
  const connectionStatus = getConnectionStatus(student.id);

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Top breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/discover" className="hover:text-blue-600 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Discover Students</span>
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{student.fullName}</span>
        </div>

        {/* Profile Header Banner Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          {/* Subtle university colored accent banner */}
          <div className="h-32 bg-gradient-to-r from-blue-700 via-indigo-600 to-slate-900 relative">
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="text-xs bg-white/15 backdrop-blur-md text-white px-3 py-1 rounded-full font-medium border border-white/20">
                {student.universityName}
              </span>
            </div>
          </div>

          {/* Profile metadata info */}
          <div className="px-6 pb-6 pt-0 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-14 mb-4">
              <div className="flex items-end gap-4">
                <Avatar
                  src={student.avatarUrl}
                  alt={student.fullName}
                  size="xl"
                  className="ring-4 ring-white shadow-md bg-white shrink-0"
                />
                <div className="mb-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                      {student.fullName}
                    </h1>
                    <span className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70 px-2 py-0.5 rounded-md">
                      {student.academicLevel}
                    </span>
                    <span className="text-xs font-black bg-amber-50 text-amber-900 border border-amber-200/90 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      <Trophy className="w-3.5 h-3.5 text-amber-500" />
                      <span>{formatSB(student.sbPoints)}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                    {student.headline}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-start sm:self-end shrink-0 pt-2 sm:pt-0">
                {isSelf ? (
                  <Link href="/profile">
                    <Button variant="outline" size="sm">
                      Edit My Profile
                    </Button>
                  </Link>
                ) : (
                  <>
                    <ConnectButton
                      studentId={student.id}
                      studentName={student.fullName}
                      size="md"
                      showChatIfConnected
                    />
                    {isAuthenticated && (
                      <Link href={`/messages`}>
                        <Button variant="secondary" size="md">
                          <MessageSquare className="w-4 h-4 text-slate-600" />
                          <span className="hidden sm:inline">Message</span>
                        </Button>
                      </Link>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Sub-meta strip */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>{student.programme}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{student.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{student.connectionCount} Connections</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <span>{student.projectsCount} Collaborative Projects</span>
              </div>
              {student.gpaTrack && (
                <div className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{student.gpaTrack}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Biography */}
            <Card className="p-6">
              <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span>About</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                {student.bio}
              </p>
            </Card>

            {/* Skills & Proficiencies */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">
                  Skills & Proficiencies
                </h2>
                <span className="text-xs text-slate-400 font-medium">
                  {student.skills.length} listed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {student.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-slate-900 text-xs">
                          {skill.name}
                        </span>
                        {skill.verified && (
                          <span title="Verified University Skill" className="inline-flex">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {skill.category}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-700 block">
                        {skill.proficiency}
                      </span>
                      {skill.endorsementsCount > 0 && (
                        <span className="text-[10px] text-slate-400">
                          {skill.endorsementsCount} endorsements
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Portfolio / Featured Builds */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">
                  Portfolio & Showcases
                </h2>
                <span className="text-xs text-slate-400 font-medium">
                  {student.portfolio.length} projects
                </span>
              </div>

              {student.portfolio.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {student.portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/80 hover:border-slate-300 transition-colors flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                        <div className="flex items-center gap-2 shrink-0">
                          {item.githubUrl && (
                            <a
                              href={item.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-500 hover:text-slate-900 transition-colors"
                              title="View GitHub Code"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {item.linkUrl && (
                            <a
                              href={item.linkUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-slate-500 hover:text-blue-600 transition-colors"
                              title="View Live Demo"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {item.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  No portfolio items uploaded yet.
                </p>
              )}
            </Card>

            {/* Previous University Projects & Hackathons */}
            {student.previousProjects && student.previousProjects.length > 0 && (
              <Card className="p-6">
                <h2 className="text-base font-bold text-slate-900 mb-4">
                  Past Experience & Academic Projects
                </h2>
                <div className="flex flex-col gap-4">
                  {student.previousProjects.map((p) => (
                    <div
                      key={p.id}
                      className="border-l-2 border-blue-500 pl-4 py-1 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900">{p.title}</h4>
                        <span className="text-[11px] text-slate-400">{p.year}</span>
                      </div>
                      <span className="text-xs font-semibold text-blue-700">{p.role}</span>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Right Sidebar Details */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Collaboration Status Card */}
            <Card className="p-5 bg-gradient-to-br from-white to-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Collaboration Status
              </span>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="font-bold text-slate-900 text-sm">
                  {student.availability}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Open to forming teams for software engineering course deliverables, hackathons, and innovative startups.
              </p>
              <ConnectButton
                studentId={student.id}
                studentName={student.fullName}
                size="md"
                className="w-full"
              />
            </Card>

            {/* Collaboration Interests */}
            <Card className="p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Collaboration Interests
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {student.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium border border-slate-200/60"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Card>

            {/* University & Academic Info */}
            <Card className="p-5 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Academic Background
              </h3>
              <div className="text-xs flex flex-col gap-2 text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[11px]">Institution</span>
                  <span className="font-semibold text-slate-900">{student.universityName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Faculty</span>
                  <span className="font-semibold text-slate-900">{student.faculty}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Programme & Level</span>
                  <span className="font-semibold text-slate-900">
                    {student.programme} ({student.academicLevel})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Expected Graduation</span>
                  <span className="font-semibold text-slate-900">{student.graduationYear}</span>
                </div>
              </div>
            </Card>

            {/* Social & Code Profiles */}
            <Card className="p-5 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Connect Outside SkillBridge
              </h3>
              <div className="flex flex-col gap-2 text-xs">
                {student.socialLinks.github && (
                  <a
                    href={student.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-slate-50 border border-slate-100"
                  >
                    <Github className="w-4 h-4 text-slate-900" />
                    <span className="font-medium truncate">GitHub Profile</span>
                  </a>
                )}
                {student.socialLinks.linkedin && (
                  <a
                    href={student.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-slate-50 border border-slate-100"
                  >
                    <Linkedin className="w-4 h-4 text-blue-600" />
                    <span className="font-medium truncate">LinkedIn Profile</span>
                  </a>
                )}
                {student.socialLinks.portfolio && (
                  <a
                    href={student.socialLinks.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-slate-50 border border-slate-100"
                  >
                    <Globe className="w-4 h-4 text-emerald-600" />
                    <span className="font-medium truncate">Personal Website</span>
                  </a>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
