"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MOCK_UNIVERSITIES } from "@/lib/mock-data/universities";
import {
  GraduationCap,
  Sparkles,
  Users,
  Layers,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Globe,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <AppShell showSidebar={false}>
      <div className="max-w-4xl mx-auto flex flex-col gap-12 py-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="default" size="md" className="mb-3">
            Institutional Context & Vision
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
            About SkillBridge
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            A specialized student skill discovery and collaboration platform built for Ghana Communication Technology University (GCTU) and architected for nationwide tertiary adoption.
          </p>
        </div>

        {/* Core Value Proposition */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block mb-2">
            The Core Value Proposition
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
            Discover talent. Connect. Collaborate. Grow.
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal max-w-2xl">
            SkillBridge is not merely a freelance marketplace. It is fundamentally a peer collaboration and professional networking network designed to unlock the dormant potential inside university lecture halls, laboratories, and hostel corridors.
          </p>
        </div>

        {/* Problems Addressed */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-slate-900">Problems Addressed by SkillBridge</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="p-5 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Talent Discovery Friction</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Students struggle to discover other students with specific capabilities (e.g. Flutter, PyTorch, Figma) across different departments and levels.
              </p>
            </Card>

            <Card className="p-5 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Absence of Central Showcase</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Students lack a single, verified university portfolio platform to exhibit their code repositories, UI designs, and semester deliverables.
              </p>
            </Card>

            <Card className="p-5 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Collaborator Mismatches</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Final-year project partners and hackathon teams are frequently assembled randomly rather than through matching complementary technical skill sets.
              </p>
            </Card>

            <Card className="p-5 flex flex-col gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <h3 className="font-bold text-slate-900 text-sm">Skill Monetization Barriers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Talented students have limited access to structured freelance opportunities, campus department initiatives, and paid student startup milestones.
              </p>
            </Card>
          </div>
        </div>

        {/* Multi-University Architecture */}
        <Card className="p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Multi-University Architectural Readiness
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            While GCTU is the pilot launch institution, the data layer, schemas, and routing are strictly parameterized. University entities are modeled as extensible attributes rather than hardcoded string literals:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            {MOCK_UNIVERSITIES.map((uni) => (
              <div
                key={uni.id}
                className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900">{uni.shortName}</span>
                    <Badge variant={uni.isActive ? "success" : "secondary"} size="sm">
                      {uni.isActive ? "Active Pilot" : "Planned"}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-slate-600 block line-clamp-2">
                    {uni.name}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 mt-2 block">{uni.location}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center py-6 border-t border-slate-200">
          <Link href="/discover">
            <Button size="lg" variant="primary">
              <span>Start Exploring Talent</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
