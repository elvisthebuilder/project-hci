"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { User, CheckCircle2, Plus, Trash2, ExternalLink } from "lucide-react";

export default function ProfileManagementPage() {
  const { currentUser, updateCurrentUserProfile } = useApp();

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [headline, setHeadline] = useState(currentUser.headline);
  const [bio, setBio] = useState(currentUser.bio);
  const [programme, setProgramme] = useState(currentUser.programme);
  const [academicLevel, setAcademicLevel] = useState(currentUser.academicLevel);
  const [availability, setAvailability] = useState(currentUser.availability);
  const [skills, setSkills] = useState(currentUser.skills);
  const [interests, setInterests] = useState(currentUser.interests);
  const [newSkillName, setNewSkillName] = useState("");
  const [newInterest, setNewInterest] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    const addedSkill = {
      id: `sk-${Date.now()}`,
      name: newSkillName.trim(),
      category: "Software Engineering" as const,
      proficiency: "Advanced" as const,
      endorsementsCount: 1,
      verified: true,
    };
    setSkills([...skills, addedSkill]);
    setNewSkillName("");
  };

  const handleRemoveSkill = (id: string) => {
    setSkills(skills.filter((s) => s.id !== id));
  };

  const handleAddInterest = () => {
    if (!newInterest.trim()) return;
    setInterests([...interests, newInterest.trim()]);
    setNewInterest("");
  };

  const handleRemoveInterest = (idx: number) => {
    setInterests(interests.filter((_, i) => i !== idx));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({
      fullName,
      headline,
      bio,
      programme,
      academicLevel,
      availability,
      skills,
      interests,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Profile Management
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Update your student profile, verified skills, and collaboration preferences. Changes update immediately across the platform.
            </p>
          </div>

          <Link href={`/students/${currentUser.id}`}>
            <Button variant="outline" size="sm">
              <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
              <span>View Live Profile</span>
            </Button>
          </Link>
        </div>

        {savedSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs text-emerald-800 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">
              Profile changes saved successfully! Your updated information is now live.
            </span>
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-6">
          {/* Basic Student Info Card */}
          <Card className="p-6 flex flex-col gap-5">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Basic Student Information
            </h2>

            <div className="flex items-center gap-4">
              <Avatar src={currentUser.avatarUrl} alt={fullName} size="xl" />
              <div>
                <span className="text-xs font-bold text-slate-800 block">Profile Picture</span>
                <span className="text-[11px] text-slate-400 block mb-2">
                  Linked to university student registry photo
                </span>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200 font-medium">
                  {currentUser.email}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Academic Level</label>
                <select
                  value={academicLevel}
                  onChange={(e: any) => setAcademicLevel(e.target.value)}
                  className="w-full h-10 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                >
                  <option value="Level 100">Level 100</option>
                  <option value="Level 200">Level 200</option>
                  <option value="Level 300">Level 300</option>
                  <option value="Level 400">Level 400</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Programme of Study</label>
                <select
                  value={programme}
                  onChange={(e) => setProgramme(e.target.value)}
                  className="w-full h-10 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                >
                  <option value="BSc Computer Science">BSc Computer Science</option>
                  <option value="BSc Information Technology">BSc Information Technology</option>
                  <option value="BSc Software Engineering">BSc Software Engineering</option>
                  <option value="BSc Data Science & Analytics">BSc Data Science & Analytics</option>
                  <option value="BSc Telecommunications Engineering">BSc Telecommunications Engineering</option>
                  <option value="BSc Business Information Systems">BSc Business Information Systems</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Availability</label>
                <select
                  value={availability}
                  onChange={(e: any) => setAvailability(e.target.value)}
                  className="w-full h-10 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                >
                  <option value="Available for collaboration">Available for collaboration</option>
                  <option value="Available for gigs">Available for gigs</option>
                  <option value="Open to hackathons">Open to hackathons</option>
                  <option value="Busy with coursework">Busy with coursework</option>
                </select>
              </div>
            </div>

            <Input
              label="Professional Headline"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Full-Stack Engineer & Next.js Enthusiast | Level 400 BSc Computer Science"
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">About Me / Bio</label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full text-xs sm:text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
                placeholder="Write a brief background about your interests, technical abilities, and what kinds of projects you love to work on..."
              />
            </div>
          </Card>

          {/* Manage Skills Card */}
          <Card className="p-6 flex flex-col gap-5">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Skills & Proficiencies
            </h2>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full text-xs font-medium text-slate-800"
                >
                  <span>{skill.name}</span>
                  <span className="text-[10px] text-blue-600 font-bold">({skill.proficiency})</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill.id)}
                    className="text-slate-400 hover:text-rose-600 ml-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Input
                placeholder="Add a new skill (e.g. Docker, GraphQL, Kubernetes, Rust)..."
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="h-10 text-xs"
              />
              <Button type="button" variant="secondary" onClick={handleAddSkill}>
                <Plus className="w-4 h-4 mr-1" />
                <span>Add Skill</span>
              </Button>
            </div>
          </Card>

          {/* Collaboration Interests Card */}
          <Card className="p-6 flex flex-col gap-5">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Collaboration Interests
            </h2>

            <div className="flex flex-wrap gap-2">
              {interests.map((interest, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full text-xs font-medium text-blue-800"
                >
                  <span>{interest}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(idx)}
                    className="text-blue-400 hover:text-rose-600 ml-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Input
                placeholder="Add interest (e.g. Fintech Hackathons, AI Research, Open Source)..."
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                className="h-10 text-xs"
              />
              <Button type="button" variant="secondary" onClick={handleAddInterest}>
                <Plus className="w-4 h-4 mr-1" />
                <span>Add Interest</span>
              </Button>
            </div>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="submit" variant="primary" size="lg" className="px-8 shadow-sm shadow-blue-500/20">
              Save Profile Changes
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
