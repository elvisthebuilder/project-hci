"use client";

import React from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { ConnectButton } from "@/components/shared/ConnectButton";
import { formatSB } from "@/lib/utils/format";
import { ArrowUpRight, GraduationCap, MapPin, Trophy } from "lucide-react";

interface StudentCardProps {
  student: StudentProfile;
}

export const StudentCard: React.FC<StudentCardProps> = ({ student }) => {
  const getAvailabilityVariant = (avail: string) => {
    switch (avail) {
      case "Available for collaboration":
        return "success";
      case "Available for gigs":
        return "accent";
      case "Open to hackathons":
        return "warning";
      case "Open to Mentor & Peer Tutoring":
        return "accent";
      default:
        return "secondary";
    }
  };

  return (
    <Card className="flex flex-col h-full bg-white border border-slate-200/90 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200 group focus-within:ring-2 focus-within:ring-blue-500/30">
      <div className="p-5 flex-1 flex flex-col">
        {/* Top bar: Availability, Level & SB Points */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <Badge variant={getAvailabilityVariant(student.availability)} size="sm">
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
            <span className="truncate max-w-[160px]">{student.availability}</span>
          </Badge>
          <div className="flex items-center gap-1.5">
            {student.isMentor && (
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                Mentor
              </span>
            )}
            <span className="text-[11px] font-black text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-500" />
              <span>{formatSB(student.sbPoints || 0)}</span>
            </span>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              {student.academicLevel}
            </span>
          </div>
        </div>

        {/* Profile info */}
        <div className="flex items-start gap-3.5 mb-3">
          <Link href={`/students/${student.id}`} className="shrink-0">
            <Avatar
              src={student.avatarUrl}
              alt={student.fullName}
              size="lg"
              className="group-hover:ring-2 group-hover:ring-blue-500/30 transition-all"
            />
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              href={`/students/${student.id}`}
              className="font-semibold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group/title"
            >
              <span className="text-base truncate">{student.fullName}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover/title:opacity-100 transition-all text-blue-600 shrink-0" />
            </Link>
            <div className="flex items-center gap-1 text-xs text-slate-600 mt-0.5 truncate">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{student.programme}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="truncate">{student.universityName}</span>
            </div>
          </div>
        </div>

        {/* Headline / Bio */}
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {student.bio}
        </p>

        {/* Skills */}
        <div className="mt-auto pt-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Top Skills
          </div>
          <div className="flex flex-wrap gap-1.5">
            {student.skills.slice(0, 4).map((skill) => (
              <SkillBadge
                key={skill.id}
                name={skill.name}
                proficiency={skill.proficiency}
                verified={skill.verified}
                size="sm"
              />
            ))}
            {student.skills.length > 4 && (
              <span className="text-[11px] text-slate-400 self-center pl-1 font-medium">
                +{student.skills.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          href={`/students/${student.id}`}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          View Profile
        </Link>
        <ConnectButton
          studentId={student.id}
          studentName={student.fullName}
          size="sm"
        />
      </div>
    </Card>
  );
};
