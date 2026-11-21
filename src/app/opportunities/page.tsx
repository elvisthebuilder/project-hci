"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { OpportunityCard } from "@/components/shared/OpportunityCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Briefcase, Search, Sparkles, Filter, Info } from "lucide-react";

export default function OpportunitiesPage() {
  const { opportunities } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [paidOnly, setPaidOnly] = useState(false);

  const types = [
    "All",
    "Paid Project",
    "Freelance / Gig",
    "Campus Initiative",
    "Research Assistance",
    "Student Collaboration",
  ];

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((opp) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = opp.title.toLowerCase().includes(q);
        const matchesOrg = opp.organization.toLowerCase().includes(q);
        const matchesDesc = opp.description.toLowerCase().includes(q);
        const matchesSkills = opp.requiredSkills.some((s) => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesOrg && !matchesDesc && !matchesSkills) {
          return false;
        }
      }

      if (selectedType !== "All" && opp.type !== selectedType) {
        return false;
      }

      if (paidOnly && !opp.isPaid) {
        return false;
      }

      return true;
    });
  }, [opportunities, searchQuery, selectedType, paidOnly]);

  return (
    <AppShell>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Skill Opportunities & Gigs
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Find paid student freelance gigs, research assistantships, and university initiatives looking for your verified capabilities.
            </p>
          </div>

          <Badge variant="default" size="md">
            <span>{filteredOpportunities.length} Available Listings</span>
          </Badge>
        </div>

        {/* Payment Policy Banner Notice */}
        <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl flex items-start gap-2.5 text-xs text-blue-900">
          <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Transparent Engagement Notice:</span> SkillBridge provides discovery and connects students. Milestone payments, honoraria, and agreements are handled directly between student talent and project leads.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 max-w-lg">
            <Input
              placeholder="Search by role, skill (e.g. Next.js, Flutter, Figma), or organization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
              className="h-10 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Type:</span>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 select-none">
              <input
                type="checkbox"
                checked={paidOnly}
                onChange={(e) => setPaidOnly(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Paid Gigs Only</span>
            </label>
          </div>
        </div>

        {/* Opportunities Grid */}
        {filteredOpportunities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Briefcase className="w-6 h-6" />}
            title="No opportunities found"
            description="No current listings match your filters. Try selecting 'All' opportunity types or clearing your search keywords."
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedType("All");
                  setPaidOnly(false);
                }}
              >
                Clear Filters
              </Button>
            }
          />
        )}
      </div>
    </AppShell>
  );
}
