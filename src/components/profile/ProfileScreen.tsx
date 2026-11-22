"use client";

import React, { useState, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { formatSB } from "@/lib/utils/format";
import { StudentProfile, PortfolioItem, UserSkill } from "@/types";
import {
  Award,
  CheckCircle2,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Github,
  Linkedin,
  Globe,
  Twitter,
  ExternalLink,
  Camera,
  Zap,
  BookOpen,
  MapPin,
  GraduationCap,
  Briefcase,
  Link2,
  ChevronDown,
} from "lucide-react";

type AvailabilityOption = StudentProfile["availability"];

const AVAILABILITY_OPTIONS: { value: AvailabilityOption; label: string; color: string }[] = [
  { value: "Available for collaboration", label: "Available for collaboration", color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  { value: "Available for gigs", label: "Available for gigs", color: "text-blue-600 bg-blue-50 border-blue-200" },
  { value: "Open to hackathons", label: "Open to hackathons", color: "text-violet-600 bg-violet-50 border-violet-200" },
  { value: "Busy with coursework", label: "Busy with coursework", color: "text-neutral-500 bg-neutral-50 border-neutral-200" },
];

const ACADEMIC_LEVELS: StudentProfile["academicLevel"][] = [
  "Level 100", "Level 200", "Level 300", "Level 400",
];

export const ProfileScreen: React.FC = () => {
  const { currentUser, updateCurrentUserProfile } = useApp();

  // ── Editable field states ───────────────────────────────────────────────────
  const [editing, setEditing] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);

  // Form-level draft of the whole profile
  const [draft, setDraft] = useState<StudentProfile>({ ...currentUser });

  // Proof-of-Work add form
  const [showAddWork, setShowAddWork] = useState(false);
  const [newWork, setNewWork] = useState<Partial<PortfolioItem>>({
    title: "", description: "", linkUrl: "", githubUrl: "", tags: [],
  });
  const [newWorkTag, setNewWorkTag] = useState("");

  // Skill add
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: "", proficiency: "Intermediate" as UserSkill["proficiency"] });

  // Availability dropdown
  const [showAvailDrop, setShowAvailDrop] = useState(false);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const toggleEdit = (key: string) =>
    setEditing((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSave = () => {
    updateCurrentUserProfile(draft);
    setEditing({});
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const isDirty = JSON.stringify(draft) !== JSON.stringify(currentUser);

  const availConfig = AVAILABILITY_OPTIONS.find((o) => o.value === draft.availability) ?? AVAILABILITY_OPTIONS[0];

  // ── Proof of Work ───────────────────────────────────────────────────────────
  const addProofOfWork = () => {
    if (!newWork.title?.trim()) return;
    const item: PortfolioItem = {
      id: `pow-${Date.now()}`,
      title: newWork.title!.trim(),
      description: newWork.description?.trim() ?? "",
      linkUrl: newWork.linkUrl?.trim() || undefined,
      githubUrl: newWork.githubUrl?.trim() || undefined,
      tags: newWork.tags ?? [],
    };
    setDraft((d) => ({ ...d, portfolio: [item, ...d.portfolio] }));
    setNewWork({ title: "", description: "", linkUrl: "", githubUrl: "", tags: [] });
    setNewWorkTag("");
    setShowAddWork(false);
  };

  const removeProofOfWork = (id: string) =>
    setDraft((d) => ({ ...d, portfolio: d.portfolio.filter((p) => p.id !== id) }));

  const addTag = () => {
    const t = newWorkTag.trim();
    if (!t || (newWork.tags ?? []).includes(t)) return;
    setNewWork((w) => ({ ...w, tags: [...(w.tags ?? []), t] }));
    setNewWorkTag("");
  };

  // ── Skills ──────────────────────────────────────────────────────────────────
  const addSkill = () => {
    if (!newSkill.name.trim()) return;
    const skill: UserSkill = {
      id: `sk-${Date.now()}`,
      name: newSkill.name.trim(),
      category: "Software Engineering",
      proficiency: newSkill.proficiency,
      endorsementsCount: 0,
    };
    setDraft((d) => ({ ...d, skills: [...d.skills, skill] }));
    setNewSkill({ name: "", proficiency: "Intermediate" });
    setShowAddSkill(false);
  };

  const removeSkill = (id: string) =>
    setDraft((d) => ({ ...d, skills: d.skills.filter((s) => s.id !== id) }));

  // ── Proficiency color ───────────────────────────────────────────────────────
  const profColor = (p: UserSkill["proficiency"]) => ({
    Beginner: "bg-neutral-100 text-neutral-500",
    Intermediate: "bg-blue-50 text-blue-600",
    Advanced: "bg-violet-50 text-violet-600",
    Expert: "bg-amber-50 text-amber-600",
  }[p]);

  return (
    <div className="flex flex-col w-full max-w-sm mx-auto px-3 pb-24 pt-1 gap-4">

      {/* ── Save banner ─────────────────────────────────────────────────────── */}
      {isDirty && (
        <div className="sticky top-0 z-30 -mx-3 px-4 py-2.5 bg-neutral-900 text-white flex items-center justify-between shadow-lg">
          <span className="text-xs font-medium">Unsaved changes</span>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 text-xs font-semibold bg-white text-neutral-900 px-3 py-1.5 rounded-full active:scale-95 transition-transform"
          >
            <Save className="w-3 h-3" />
            Save profile
          </button>
        </div>
      )}

      {saved && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Profile saved
        </div>
      )}

      {/* ── Hero: Avatar + Name + SB ─────────────────────────────────────────── */}
      <div className="relative w-full rounded-[24px] overflow-hidden bg-neutral-900 pt-8 pb-5 flex flex-col items-center gap-3">
        {/* bg texture */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 30% 20%, #6366f1 0%, transparent 60%), radial-gradient(circle at 80% 80%, #f59e0b 0%, transparent 60%)" }}
        />

        {/* Avatar with camera overlay */}
        <div className="relative z-10">
          <div className="w-20 h-20 rounded-full ring-4 ring-white/20 overflow-hidden">
            <Avatar src={draft.avatarUrl} alt={draft.fullName} size="lg" className="w-full h-full" />
          </div>
          <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
            <Camera className="w-3 h-3 text-neutral-300" />
          </div>
        </div>

        {/* Name */}
        <div className="relative z-10 flex flex-col items-center gap-1 px-4">
          {editing.fullName ? (
            <div className="flex items-center gap-2">
              <input
                className="bg-white/15 border border-white/25 rounded-lg px-2 py-1 text-white text-sm font-bold text-center w-44 focus:outline-none focus:ring-1 focus:ring-white/50"
                value={draft.fullName}
                onChange={(e) => setDraft((d) => ({ ...d, fullName: e.target.value }))}
                autoFocus
              />
              <button onClick={() => toggleEdit("fullName")} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <h2 className="text-white font-bold text-base tracking-tight">{draft.fullName}</h2>
              <button onClick={() => toggleEdit("fullName")} className="text-white/40 hover:text-white/80 transition-colors">
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Headline */}
          {editing.headline ? (
            <div className="flex items-start gap-1.5 w-full max-w-[260px]">
              <textarea
                rows={2}
                className="bg-white/15 border border-white/25 rounded-lg px-2 py-1 text-white/90 text-xs text-center w-full focus:outline-none focus:ring-1 focus:ring-white/50 resize-none"
                value={draft.headline}
                onChange={(e) => setDraft((d) => ({ ...d, headline: e.target.value }))}
                autoFocus
              />
              <button onClick={() => toggleEdit("headline")} className="text-white/60 hover:text-white mt-1 shrink-0">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-1 max-w-[260px]">
              <p className="text-white/60 text-xs text-center leading-snug">{draft.headline}</p>
              <button onClick={() => toggleEdit("headline")} className="text-white/30 hover:text-white/70 transition-colors mt-0.5 shrink-0">
                <Edit2 className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* SB Points */}
        <div className="relative z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-amber-300 font-bold font-mono text-sm">{formatSB(draft.sbPoints)}</span>
          <span className="text-white/40 text-[10px] ml-0.5">SB</span>
        </div>

        {/* Stats row */}
        <div className="relative z-10 flex items-center gap-4 mt-1">
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-sm">{draft.connectionCount}</span>
            <span className="text-white/40 text-[10px]">Connections</span>
          </div>
          <div className="w-px h-6 bg-white/15" />
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-sm">{draft.projectsCount}</span>
            <span className="text-white/40 text-[10px]">Projects</span>
          </div>
          <div className="w-px h-6 bg-white/15" />
          <div className="flex flex-col items-center">
            <span className="text-white font-bold text-sm">{draft.skills.length}</span>
            <span className="text-white/40 text-[10px]">Skills</span>
          </div>
        </div>
      </div>

      {/* ── Status / Availability ────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <SectionLabel icon={<Zap className="w-3.5 h-3.5" />} label="Status" />
        <div className="relative">
          <button
            onClick={() => setShowAvailDrop((v) => !v)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${availConfig.color}`}
          >
            <span>{draft.availability}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showAvailDrop ? "rotate-180" : ""}`} />
          </button>
          {showAvailDrop && (
            <div className="absolute top-full mt-1.5 left-0 right-0 z-30 bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden">
              {AVAILABILITY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setDraft((d) => ({ ...d, availability: opt.value }));
                    setShowAvailDrop(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors hover:bg-neutral-50 ${
                    draft.availability === opt.value ? "bg-neutral-50" : ""
                  }`}
                >
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs ${opt.color}`}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Bio ──────────────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <SectionLabel icon={<BookOpen className="w-3.5 h-3.5" />} label="Bio" />
          <button onClick={() => toggleEdit("bio")} className="text-neutral-400 hover:text-neutral-700 transition-colors">
            {editing.bio ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
          </button>
        </div>
        {editing.bio ? (
          <textarea
            rows={4}
            className="w-full text-xs text-neutral-700 leading-relaxed p-3 border border-neutral-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-neutral-900 resize-none"
            value={draft.bio}
            onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
            autoFocus
          />
        ) : (
          <p
            className="text-xs text-neutral-600 leading-relaxed bg-neutral-50 border border-neutral-100 rounded-xl px-3.5 py-3 cursor-pointer hover:bg-neutral-100 transition-colors"
            onClick={() => toggleEdit("bio")}
          >
            {draft.bio || <span className="text-neutral-400 italic">Add a bio…</span>}
          </p>
        )}
      </section>

      {/* ── Academic Info ────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <SectionLabel icon={<GraduationCap className="w-3.5 h-3.5" />} label="Academic Info" />
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl divide-y divide-neutral-100">
          {/* Programme */}
          <FieldRow
            label="Programme"
            value={draft.programme}
            editing={!!editing.programme}
            onToggle={() => toggleEdit("programme")}
            onEdit={(v) => setDraft((d) => ({ ...d, programme: v }))}
          />
          {/* Academic Level */}
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <span className="text-[11px] text-neutral-400 font-medium">Level</span>
            <select
              className="text-xs font-semibold text-neutral-900 bg-transparent border-none focus:outline-none cursor-pointer"
              value={draft.academicLevel}
              onChange={(e) => setDraft((d) => ({ ...d, academicLevel: e.target.value as StudentProfile["academicLevel"] }))}
            >
              {ACADEMIC_LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          {/* GPA Track */}
          <FieldRow
            label="GPA Track"
            value={draft.gpaTrack ?? ""}
            placeholder="e.g. First Class Honors Track (3.82)"
            editing={!!editing.gpaTrack}
            onToggle={() => toggleEdit("gpaTrack")}
            onEdit={(v) => setDraft((d) => ({ ...d, gpaTrack: v }))}
          />
          {/* Location */}
          <FieldRow
            label="Location"
            value={draft.location}
            editing={!!editing.location}
            onToggle={() => toggleEdit("location")}
            onEdit={(v) => setDraft((d) => ({ ...d, location: v }))}
          />
        </div>
      </section>

      {/* ── Skills ──────────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <SectionLabel icon={<Zap className="w-3.5 h-3.5" />} label="Skills" />
          <button
            onClick={() => setShowAddSkill((v) => !v)}
            className="flex items-center gap-1 text-[11px] font-semibold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 transition-colors px-2.5 py-1 rounded-full"
          >
            <Plus className="w-3 h-3" />
            Add skill
          </button>
        </div>

        {showAddSkill && (
          <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3 flex flex-col gap-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
            <input
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-neutral-900"
              placeholder="Skill name (e.g. React Native)"
              value={newSkill.name}
              onChange={(e) => setNewSkill((s) => ({ ...s, name: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              autoFocus
            />
            <select
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none bg-white"
              value={newSkill.proficiency}
              onChange={(e) => setNewSkill((s) => ({ ...s, proficiency: e.target.value as UserSkill["proficiency"] }))}
            >
              {["Beginner", "Intermediate", "Advanced", "Expert"].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <button onClick={() => setShowAddSkill(false)} className="flex-1 text-xs py-1.5 rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-100 transition-colors">
                Cancel
              </button>
              <button onClick={addSkill} className="flex-1 text-xs py-1.5 rounded-lg bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition-colors">
                Add
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {draft.skills.map((skill) => (
            <div
              key={skill.id}
              className="group flex items-center gap-1.5 bg-white border border-neutral-200 rounded-full pl-3 pr-2 py-1.5 shadow-2xs"
            >
              {skill.verified && <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />}
              <span className="text-xs font-medium text-neutral-800">{skill.name}</span>
              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${profColor(skill.proficiency)}`}>
                {skill.proficiency.slice(0, 3)}
              </span>
              <button
                onClick={() => removeSkill(skill.id)}
                className="ml-0.5 text-neutral-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {draft.skills.length === 0 && (
            <p className="text-xs text-neutral-400 italic px-1">No skills added yet</p>
          )}
        </div>
      </section>

      {/* ── Proof of Work ───────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <SectionLabel icon={<Briefcase className="w-3.5 h-3.5" />} label="Proof of Work" />
          <button
            onClick={() => setShowAddWork((v) => !v)}
            className="flex items-center gap-1 text-[11px] font-semibold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 transition-colors px-2.5 py-1 rounded-full"
          >
            <Plus className="w-3 h-3" />
            Add
          </button>
        </div>

        {/* Add Proof of Work Form */}
        {showAddWork && (
          <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-3.5 flex flex-col gap-3 animate-in fade-in slide-in-from-top-1 duration-200">
            <input
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-neutral-900 bg-white"
              placeholder="Project title *"
              value={newWork.title}
              onChange={(e) => setNewWork((w) => ({ ...w, title: e.target.value }))}
              autoFocus
            />
            <textarea
              rows={2}
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-neutral-900 bg-white resize-none"
              placeholder="Short description of what you built…"
              value={newWork.description}
              onChange={(e) => setNewWork((w) => ({ ...w, description: e.target.value }))}
            />
            <input
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-neutral-900 bg-white"
              placeholder="Live link (optional)"
              value={newWork.linkUrl}
              onChange={(e) => setNewWork((w) => ({ ...w, linkUrl: e.target.value }))}
            />
            <input
              className="w-full text-xs border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-neutral-900 bg-white"
              placeholder="GitHub URL (optional)"
              value={newWork.githubUrl}
              onChange={(e) => setNewWork((w) => ({ ...w, githubUrl: e.target.value }))}
            />
            {/* Tags */}
            <div className="flex flex-col gap-1.5">
              <div className="flex gap-1.5">
                <input
                  className="flex-1 text-xs border border-neutral-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-neutral-900 bg-white"
                  placeholder="Add tag (e.g. React)"
                  value={newWorkTag}
                  onChange={(e) => setNewWorkTag(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                />
                <button onClick={addTag} className="text-[11px] font-semibold bg-neutral-200 hover:bg-neutral-300 px-2.5 rounded-lg transition-colors">
                  + Tag
                </button>
              </div>
              {(newWork.tags ?? []).length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {(newWork.tags ?? []).map((t) => (
                    <span key={t} className="flex items-center gap-1 text-[10px] bg-neutral-900 text-white px-2 py-0.5 rounded-full font-medium">
                      {t}
                      <button onClick={() => setNewWork((w) => ({ ...w, tags: w.tags?.filter((x) => x !== t) }))}>
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowAddWork(false)} className="flex-1 text-xs py-2 rounded-xl border border-neutral-200 text-neutral-500 hover:bg-neutral-100 transition-colors">
                Cancel
              </button>
              <button onClick={addProofOfWork} className="flex-1 text-xs py-2 rounded-xl bg-neutral-900 text-white font-semibold hover:bg-neutral-800 transition-colors">
                Add project
              </button>
            </div>
          </div>
        )}

        {/* Existing portfolio items */}
        {draft.portfolio.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            {draft.portfolio.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-neutral-200 rounded-xl p-3.5 flex flex-col gap-1.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-neutral-900 leading-snug">{item.title}</span>
                  <button
                    onClick={() => removeProofOfWork(item.id)}
                    className="text-neutral-300 hover:text-red-500 transition-colors shrink-0 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {item.description && (
                  <p className="text-[11px] text-neutral-500 leading-relaxed">{item.description}</p>
                )}
                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {item.tags.map((t) => (
                      <span key={t} className="text-[9px] font-mono bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-3 mt-1">
                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[11px] text-blue-600 font-medium hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Live demo
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[11px] text-neutral-600 font-medium hover:underline"
                    >
                      <Github className="w-3 h-3" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : !showAddWork ? (
          <button
            onClick={() => setShowAddWork(true)}
            className="w-full border-2 border-dashed border-neutral-200 rounded-xl py-5 text-xs text-neutral-400 font-medium hover:border-neutral-400 hover:text-neutral-600 transition-colors flex flex-col items-center gap-1.5"
          >
            <Briefcase className="w-5 h-5" />
            Add your first project or achievement
          </button>
        ) : null}
      </section>

      {/* ── Social Links ─────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-2">
        <SectionLabel icon={<Link2 className="w-3.5 h-3.5" />} label="Social Links" />
        <div className="bg-neutral-50 border border-neutral-100 rounded-xl divide-y divide-neutral-100">
          <SocialRow
            icon={<Github className="w-4 h-4 text-neutral-700" />}
            label="GitHub"
            value={draft.socialLinks.github ?? ""}
            placeholder="https://github.com/you"
            onChange={(v) => setDraft((d) => ({ ...d, socialLinks: { ...d.socialLinks, github: v } }))}
          />
          <SocialRow
            icon={<Linkedin className="w-4 h-4 text-blue-600" />}
            label="LinkedIn"
            value={draft.socialLinks.linkedin ?? ""}
            placeholder="https://linkedin.com/in/you"
            onChange={(v) => setDraft((d) => ({ ...d, socialLinks: { ...d.socialLinks, linkedin: v } }))}
          />
          <SocialRow
            icon={<Globe className="w-4 h-4 text-emerald-600" />}
            label="Portfolio"
            value={draft.socialLinks.portfolio ?? ""}
            placeholder="https://yoursite.com"
            onChange={(v) => setDraft((d) => ({ ...d, socialLinks: { ...d.socialLinks, portfolio: v } }))}
          />
          <SocialRow
            icon={<Twitter className="w-4 h-4 text-sky-500" />}
            label="Twitter/X"
            value={draft.socialLinks.twitter ?? ""}
            placeholder="https://x.com/you"
            onChange={(v) => setDraft((d) => ({ ...d, socialLinks: { ...d.socialLinks, twitter: v } }))}
          />
        </div>
      </section>

      {/* ── Joined info ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1.5 justify-center py-2">
        <MapPin className="w-3 h-3 text-neutral-300" />
        <span className="text-[10px] text-neutral-400">{draft.location}</span>
        <span className="text-neutral-200">·</span>
        <span className="text-[10px] text-neutral-400">Joined {draft.joinedDate}</span>
      </div>
    </div>
  );
};

// ── Sub-components ──────────────────────────────────────────────────────────

function SectionLabel({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-neutral-400">{icon}</span>
      <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{label}</span>
    </div>
  );
}

function FieldRow({
  label,
  value,
  placeholder = "",
  editing,
  onToggle,
  onEdit,
}: {
  label: string;
  value: string;
  placeholder?: string;
  editing: boolean;
  onToggle: () => void;
  onEdit: (v: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
      <span className="text-[11px] text-neutral-400 font-medium shrink-0 w-20">{label}</span>
      {editing ? (
        <div className="flex items-center gap-1.5 flex-1">
          <input
            className="flex-1 text-xs font-semibold text-neutral-900 bg-white border border-neutral-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onEdit(e.target.value)}
            autoFocus
          />
          <button onClick={onToggle} className="text-neutral-400 hover:text-neutral-700">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button
          className="flex items-center gap-1.5 flex-1 justify-end group"
          onClick={onToggle}
        >
          <span className="text-xs font-semibold text-neutral-900 text-right truncate">
            {value || <span className="text-neutral-400 font-normal italic">Add…</span>}
          </span>
          <Edit2 className="w-3 h-3 text-neutral-300 group-hover:text-neutral-600 transition-colors shrink-0" />
        </button>
      )}
    </div>
  );
}

function SocialRow({
  icon,
  label,
  value,
  placeholder,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center gap-3 px-3.5 py-2.5">
      <span className="shrink-0">{icon}</span>
      <span className="text-[11px] text-neutral-400 font-medium w-16 shrink-0">{label}</span>
      {editing ? (
        <div className="flex items-center gap-1.5 flex-1">
          <input
            className="flex-1 text-xs text-neutral-700 bg-white border border-neutral-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-neutral-900 min-w-0"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            autoFocus
            onBlur={() => setEditing(false)}
          />
          <button onClick={() => setEditing(false)} className="text-neutral-400 hover:text-neutral-700 shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button className="flex items-center gap-1.5 flex-1 group min-w-0" onClick={() => setEditing(true)}>
          <span className="text-xs text-neutral-900 truncate flex-1 text-left">
            {value
              ? value.replace(/^https?:\/\/(www\.)?/, "")
              : <span className="text-neutral-400 italic font-normal">Add link…</span>
            }
          </span>
          <Edit2 className="w-3 h-3 text-neutral-300 group-hover:text-neutral-600 transition-colors shrink-0" />
        </button>
      )}
    </div>
  );
}
