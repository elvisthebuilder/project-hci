"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";
import { Users, Sparkles, ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { currentUser, expressProjectInterest, isAuthenticated } = useApp();
  const isInterested = project.interestedStudentIds.includes(currentUser.id);

  const getStatusBadge = (status: Project["status"]) => {
    switch (status) {
      case "Recruiting Collaborators":
        return <Badge variant="success" size="sm">Recruiting</Badge>;
      case "Active Development":
        return <Badge variant="default" size="sm">Active Dev</Badge>;
      case "Beta Prototype":
        return <Badge variant="accent" size="sm">Beta</Badge>;
      default:
        return <Badge variant="secondary" size="sm">{status}</Badge>;
    }
  };

  return (
    <Card className="flex flex-col h-full bg-white border border-slate-200/90 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200 group">
      {/* Cover / Visual banner */}
      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wide bg-slate-900/80 backdrop-blur-xs text-white px-2.5 py-1 rounded-md">
            {project.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">{getStatusBadge(project.status)}</div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="font-medium text-slate-200">{project.stage}</span>
          <div className="flex items-center gap-1 bg-slate-900/70 backdrop-blur-xs px-2 py-0.5 rounded-full text-[11px]">
            <Users className="w-3 h-3 text-slate-300" />
            <span>{project.currentTeam.length} members</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <Link href={`/projects/${project.id}`}>
          <h3 className="font-semibold text-slate-900 text-lg group-hover:text-blue-600 transition-colors line-clamp-1">
            {project.title}
          </h3>
        </Link>
        <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
          {project.tagline}
        </p>

        {/* Required Skills */}
        <div className="mt-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Looking for skills
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.requiredSkills.slice(0, 4).map((skill, idx) => (
              <span
                key={idx}
                className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md font-medium border border-slate-200/60"
              >
                {skill}
              </span>
            ))}
            {project.requiredSkills.length > 4 && (
              <span className="text-[11px] text-slate-400 self-center font-medium pl-1">
                +{project.requiredSkills.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Team Preview & Owner */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar src={project.ownerAvatar} alt={project.ownerName} size="sm" />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-slate-800 block truncate">
                {project.ownerName}
              </span>
              <span className="text-[11px] text-slate-400 block truncate">
                Project Lead
              </span>
            </div>
          </div>

          <div className="flex -space-x-1.5 overflow-hidden">
            {project.currentTeam.slice(0, 3).map((member, i) => (
              <Avatar
                key={i}
                src={member.avatarUrl}
                alt={member.fullName}
                size="sm"
                className="ring-2 ring-white"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-600 transition-colors"
        >
          <span>View Project</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {isAuthenticated && (
          <Button
            size="sm"
            variant={isInterested ? "outline" : "secondary"}
            onClick={() => expressProjectInterest(project.id)}
            className={
              isInterested
                ? "border-blue-200 text-blue-700 bg-blue-50/80"
                : "text-slate-700 hover:bg-slate-200"
            }
          >
            <Sparkles className="w-3 h-3 text-blue-600" />
            <span>{isInterested ? "Interested ✓" : "Express Interest"}</span>
          </Button>
        )}
      </div>
    </Card>
  );
};
