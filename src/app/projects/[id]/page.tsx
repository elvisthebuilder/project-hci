"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { ConnectButton } from "@/components/shared/ConnectButton";
import {
  ArrowLeft,
  Users,
  Sparkles,
  ExternalLink,
  Github,
  CheckCircle2,
  Calendar,
  Layers,
  MapPin,
  Briefcase,
  Share2,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { projects, currentUser, expressProjectInterest, isAuthenticated } = useApp();
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [roleMessage, setRoleMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900">Project Not Found</h2>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            The project you are looking for does not exist or may have been removed.
          </p>
          <Link href="/projects">
            <Button variant="primary">Back to Projects</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const isInterested = project.interestedStudentIds.includes(currentUser.id);

  const handleJoinSubmit = () => {
    if (!isInterested) {
      expressProjectInterest(project.id);
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsJoinModalOpen(false);
      setRoleMessage("");
    }, 1200);
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Top Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/projects" className="hover:text-blue-600 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Projects</span>
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{project.title}</span>
        </div>

        {/* Project Header Banner Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          {/* Visual Hero */}
          <div className="relative h-64 sm:h-80 w-full bg-slate-900 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="text-xs font-semibold bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-md border border-white/20">
                {project.category}
              </span>
              <Badge variant="success" size="sm">
                {project.status}
              </Badge>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col gap-2">
              <span className="text-xs font-medium text-blue-300 uppercase tracking-wider">
                {project.stage}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="p-5 bg-white border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar src={project.ownerAvatar} alt={project.ownerName} size="md" />
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  Created by {project.ownerName}
                </span>
                <span className="text-[11px] text-slate-500">
                  {project.ownerProgramme} • {project.universityName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-slate-50"
                  title="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {isAuthenticated ? (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setIsJoinModalOpen(true)}
                  className="shadow-sm shadow-blue-500/20"
                >
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  <span>{isInterested ? "Interest Sent ✓" : "Join or Express Interest"}</span>
                </Button>
              ) : (
                <Link href="/login">
                  <Button variant="primary" size="md">
                    Sign In to Join Team
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Description */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <Card className="p-6">
              <h2 className="text-base font-bold text-slate-900 mb-4">
                About the Project & Goals
              </h2>
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line font-normal">
                {project.fullDescription}
              </div>
            </Card>

            {/* Open Roles & Recruiting Needs */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Open Roles & Collaboration Spots
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Students with these skill sets are encouraged to join.
                  </p>
                </div>
                <Badge variant="default" size="sm">
                  {project.openRoles.length} Open Positions
                </Badge>
              </div>

              <div className="flex flex-col gap-3">
                {project.openRoles.map((role, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                          {role.title}
                        </h4>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
                          {role.spots} spot available
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {role.skills.map((s, i) => (
                          <span
                            key={i}
                            className="text-[11px] bg-white text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isAuthenticated && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setIsJoinModalOpen(true)}
                        className="self-start sm:self-center shrink-0"
                      >
                        Apply for Role
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Current Team Members */}
            <Card className="p-6">
              <h2 className="text-base font-bold text-slate-900 mb-4">
                Current Team Members ({project.currentTeam.length})
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.currentTeam.map((member) => (
                  <div
                    key={member.studentId}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar src={member.avatarUrl} alt={member.fullName} size="md" />
                      <div className="min-w-0">
                        <Link
                          href={`/students/${member.studentId}`}
                          className="font-bold text-xs text-slate-900 hover:text-blue-600 block truncate"
                        >
                          {member.fullName}
                        </Link>
                        <span className="text-[11px] text-blue-600 font-semibold block truncate">
                          {member.role}
                        </span>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {member.programme}
                        </span>
                      </div>
                    </div>

                    <Link href={`/students/${member.studentId}`}>
                      <Button size="sm" variant="ghost" className="text-xs">
                        Profile
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Specs */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Card className="p-5 flex flex-col gap-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Project Summary
              </h3>

              <div className="text-xs flex flex-col gap-2.5 text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Category:</span>
                  <span className="font-semibold text-slate-800">{project.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Status:</span>
                  <Badge variant="default" size="sm">{project.status}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Institution:</span>
                  <span className="font-semibold text-slate-800">{project.universityName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Started:</span>
                  <span className="font-semibold text-slate-800">{project.createdAt}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Required Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.requiredSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium border border-slate-200/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <ConnectButton
                  studentId={project.ownerId}
                  studentName={project.ownerName}
                  size="md"
                  className="w-full"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Join Project Modal */}
      <Modal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        title={`Join ${project.title}`}
        description={`Send your expression of interest to ${project.ownerName}`}
      >
        {submitted ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2 animate-bounce" />
            <h4 className="font-semibold text-slate-900 text-base">Interest Sent!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              {project.ownerName} has been notified and can review your profile and skills.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200/80">
              <span className="text-xs font-semibold text-slate-700 block mb-1">
                Applying as:
              </span>
              <div className="flex items-center gap-2.5">
                <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="sm" />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    {currentUser.fullName}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {currentUser.programme} • {currentUser.academicLevel}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Message to Project Lead
              </label>
              <textarea
                rows={3}
                value={roleMessage}
                onChange={(e) => setRoleMessage(e.target.value)}
                placeholder="Mention which role you want to take up, what skills you bring, and your availability..."
                className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <Button variant="ghost" size="sm" onClick={() => setIsJoinModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleJoinSubmit}>
                Confirm & Submit
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
