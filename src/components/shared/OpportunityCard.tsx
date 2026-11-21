"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Opportunity } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import { Calendar, Users, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity }) => {
  const { currentUser, applyToOpportunity, isAuthenticated } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pitch, setPitch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const hasApplied = opportunity.appliedStudentIds.includes(currentUser.id);

  const getTypeBadge = (type: Opportunity["type"]) => {
    switch (type) {
      case "Paid Project":
        return <Badge variant="success" size="sm">Paid Project</Badge>;
      case "Freelance / Gig":
        return <Badge variant="accent" size="sm">Freelance</Badge>;
      case "Campus Initiative":
        return <Badge variant="default" size="sm">Campus Initiative</Badge>;
      case "Research Assistance":
        return <Badge variant="warning" size="sm">Research</Badge>;
      default:
        return <Badge variant="secondary" size="sm">Collaboration</Badge>;
    }
  };

  const handleApply = () => {
    applyToOpportunity(opportunity.id);
    setSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitted(false);
      setPitch("");
    }, 1200);
  };

  return (
    <>
      <Card className="flex flex-col h-full bg-white border border-slate-200/90 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200">
        <div className="p-5 flex-1 flex flex-col">
          {/* Header row: Type & Compensation */}
          <div className="flex items-center justify-between gap-2 mb-3">
            {getTypeBadge(opportunity.type)}
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full">
              {opportunity.compensation}
            </span>
          </div>

          {/* Title & Organization */}
          <Link href={`/opportunities/${opportunity.id}`} className="group/title">
            <h3 className="font-semibold text-slate-900 text-base group-hover/title:text-blue-600 transition-colors line-clamp-1">
              {opportunity.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 mb-3">
            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-medium text-slate-700">{opportunity.organization}</span>
            <span>•</span>
            <span>{opportunity.location}</span>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
            {opportunity.description}
          </p>

          {/* Required Skills */}
          <div className="mt-auto">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Target Skills
            </div>
            <div className="flex flex-wrap gap-1.5">
              {opportunity.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium border border-slate-200/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info & Action */}
        <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 text-slate-500 text-[11px]">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" />
              <span>Due {opportunity.deadline}</span>
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3 text-slate-400" />
              <span>{opportunity.applicantsCount} applicants</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/opportunities/${opportunity.id}`}
              className="text-slate-600 hover:text-slate-900 font-medium text-xs hidden sm:inline"
            >
              Details
            </Link>

            {isAuthenticated ? (
              <Button
                size="sm"
                variant={hasApplied ? "outline" : "primary"}
                onClick={() => (hasApplied ? applyToOpportunity(opportunity.id) : setIsModalOpen(true))}
                className={hasApplied ? "border-emerald-200 text-emerald-700 bg-emerald-50" : ""}
              >
                {hasApplied ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Applied</span>
                  </>
                ) : (
                  <span>Apply Now</span>
                )}
              </Button>
            ) : (
              <Link href="/login">
                <Button size="sm" variant="primary">
                  Sign In to Apply
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Card>

      {/* Application Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Apply to ${opportunity.title}`}
        description={`Posted by ${opportunity.ownerName} (${opportunity.organization})`}
      >
        {submitted ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2 animate-bounce" />
            <h4 className="font-semibold text-slate-900 text-base">Application Submitted!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Your profile, contact information and pitch have been shared with {opportunity.ownerName}.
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
                Brief Introduction & Relevant Skills
              </label>
              <textarea
                rows={3}
                value={pitch}
                onChange={(e) => setPitch(e.target.value)}
                placeholder="Share why you're a great fit for this project, relevant coursework, or links to similar work..."
                className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
              />
            </div>

            <p className="text-[11px] text-slate-400 leading-normal">
              Notice: SkillBridge enables discovery and networking. Project agreements, milestones, and compensation terms are arranged directly between students and project leads.
            </p>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
              <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleApply}>
                Submit Application
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
