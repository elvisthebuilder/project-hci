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
  Calendar,
  Users,
  Briefcase,
  MapPin,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  Building,
} from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function OpportunityDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { opportunities, currentUser, applyToOpportunity, isAuthenticated } = useApp();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [pitch, setPitch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const opportunity = opportunities.find((o) => o.id === resolvedParams.id);

  if (!opportunity) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto text-center py-20">
          <h2 className="text-2xl font-bold text-slate-900">Opportunity Not Found</h2>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            This opportunity listing is unavailable or has expired.
          </p>
          <Link href="/opportunities">
            <Button variant="primary">Back to Opportunities</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const hasApplied = opportunity.appliedStudentIds.includes(currentUser.id);

  const handleApply = () => {
    applyToOpportunity(opportunity.id);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsApplyModalOpen(false);
      setPitch("");
    }, 1200);
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {/* Top Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/opportunities" className="hover:text-blue-600 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Opportunities</span>
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{opportunity.title}</span>
        </div>

        {/* Opportunity Card */}
        <Card className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="default" size="sm">
                  {opportunity.type}
                </Badge>
                <Badge variant="success" size="sm">
                  {opportunity.status}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                {opportunity.title}
              </h1>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                <Building className="w-4 h-4 text-slate-400" />
                <span className="font-semibold text-slate-800">{opportunity.organization}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {opportunity.location}
                </span>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <span className="text-xs text-slate-400 font-medium block">Compensation</span>
              <span className="text-base sm:text-lg font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full inline-block mt-0.5">
                {opportunity.compensation}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Role & Project Overview
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {opportunity.description}
            </p>
          </div>

          {/* Requirements list */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Key Requirements
            </h2>
            <ul className="space-y-2">
              {opportunity.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Skills */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
              Target Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {opportunity.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-slate-100 text-slate-800 px-3 py-1 rounded-md font-medium border border-slate-200/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Owner details */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar src={opportunity.ownerAvatar} alt={opportunity.ownerName} size="md" />
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  Posted by {opportunity.ownerName}
                </span>
                <span className="text-[11px] text-slate-500">
                  {opportunity.ownerProgramme || opportunity.organization}
                </span>
              </div>
            </div>

            <ConnectButton
              studentId={opportunity.ownerId}
              studentName={opportunity.ownerName}
              size="sm"
            />
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Application Deadline: <strong className="text-slate-800">{opportunity.deadline}</strong></span>
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{opportunity.applicantsCount} active applicants</span>
              </span>
            </div>

            {isAuthenticated ? (
              <Button
                variant={hasApplied ? "outline" : "primary"}
                size="md"
                onClick={() => (hasApplied ? applyToOpportunity(opportunity.id) : setIsApplyModalOpen(true))}
                className={hasApplied ? "border-emerald-200 text-emerald-700 bg-emerald-50" : ""}
              >
                {hasApplied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    <span>Applied ✓ (Click to Withdraw)</span>
                  </>
                ) : (
                  <span>Apply for this Opportunity</span>
                )}
              </Button>
            ) : (
              <Link href="/login">
                <Button variant="primary">Sign In to Apply</Button>
              </Link>
            )}
          </div>
        </Card>
      </div>

      {/* Application Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title={`Apply to ${opportunity.title}`}
        description={`Posted by ${opportunity.ownerName} (${opportunity.organization})`}
      >
        {submitted ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2 animate-bounce" />
            <h4 className="font-semibold text-slate-900 text-base">Application Submitted!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Your profile, contact information and pitch have been sent to {opportunity.ownerName}.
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
              <Button variant="ghost" size="sm" onClick={() => setIsApplyModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleApply}>
                Submit Application
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
