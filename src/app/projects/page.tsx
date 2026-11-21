"use client";

import React, { useState, useMemo } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Layers, Plus, Search, Sparkles, Filter, CheckCircle2 } from "lucide-react";

export default function ProjectsPage() {
  const { projects, createProject, currentUser, isAuthenticated } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Form states for creating a new project
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState("Web & Mobile Application");
  const [skillsInput, setSkillsInput] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80");
  const [createdSuccess, setCreatedSuccess] = useState(false);

  const categories = [
    "All",
    "Web & Mobile Application",
    "Machine Learning & Mobile",
    "Fintech & Security",
    "Hardware & Embedded Systems",
    "Education Technology",
    "Safety & Security",
  ];

  const statuses = [
    "All",
    "Recruiting Collaborators",
    "Active Development",
    "Beta Prototype",
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesTagline = project.tagline.toLowerCase().includes(q);
        const matchesSkills = project.requiredSkills.some((s) => s.toLowerCase().includes(q));
        if (!matchesTitle && !matchesTagline && !matchesSkills) return false;
      }

      if (selectedCategory !== "All" && project.category !== selectedCategory) {
        return false;
      }

      if (selectedStatus !== "All" && project.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [projects, searchQuery, selectedCategory, selectedStatus]);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !tagline.trim()) return;

    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    createProject({
      title: title.trim(),
      tagline: tagline.trim(),
      description: tagline.trim(),
      fullDescription: description.trim() || tagline.trim(),
      category,
      coverImage: coverUrl,
      status: "Recruiting Collaborators",
      requiredSkills: skills.length > 0 ? skills : ["Next.js", "TypeScript", "Tailwind CSS"],
      openRoles: [
        {
          title: roleTitle || "Frontend Collaborator",
          skills: skills.slice(0, 3),
          spots: 1,
        },
      ],
      collaborationAvailability: `Seeking ${roleTitle || "Collaborators"}`,
      stage: "Active Development",
    });

    setCreatedSuccess(true);
    setTimeout(() => {
      setCreatedSuccess(false);
      setIsCreateModalOpen(false);
      setTitle("");
      setTagline("");
      setSkillsInput("");
      setRoleTitle("");
      setDescription("");
    }, 1200);
  };

  return (
    <AppShell>
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Collaborative Student Projects
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Explore initiatives built by GCTU students. Find open roles, review tech stacks, and team up on impactful real-world software and hardware builds.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <Button
                variant="primary"
                onClick={() => setIsCreateModalOpen(true)}
                className="shadow-sm shadow-blue-500/20"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                <span>Create New Project</span>
              </Button>
            ) : (
              <Badge variant="default" size="md">
                <span>{projects.length} Active Projects</span>
              </Badge>
            )}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 max-w-lg">
            <Input
              placeholder="Search projects by title, concept, or required skill (e.g. Flutter, Next.js)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
              className="h-10 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Layers className="w-6 h-6" />}
            title="No projects found"
            description="No active projects match your search or filter settings. Try broadening your keywords or create a new student project."
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedStatus("All");
                }}
              >
                Clear Filters
              </Button>
            }
          />
        )}
      </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Post a New Student Project"
        description="Share what you are building and recruit collaborators with complementary skills at GCTU."
        maxWidth="lg"
      >
        {createdSuccess ? (
          <div className="text-center py-8 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2 animate-bounce" />
            <h4 className="font-bold text-slate-900 text-lg">Project Created Successfully!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Your project is now published and visible to all students on the platform.
            </p>
          </div>
        ) : (
          <form onSubmit={handleCreateProject} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Project Title"
                placeholder="e.g. CampusRide Telemetry"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs font-medium px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                >
                  <option value="Web & Mobile Application">Web & Mobile Application</option>
                  <option value="Machine Learning & Mobile">Machine Learning & Mobile</option>
                  <option value="Fintech & Security">Fintech & Security</option>
                  <option value="Hardware & Embedded Systems">Hardware & Embedded Systems</option>
                  <option value="Education Technology">Education Technology</option>
                  <option value="Safety & Security">Safety & Security</option>
                </select>
              </div>
            </div>

            <Input
              label="Short Tagline (1 sentence)"
              placeholder="e.g. Live GPS tracker for campus shuttles and lecture room availability"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Required Skills (comma separated)"
                placeholder="e.g. Next.js, Flutter, Figma, Supabase"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />

              <Input
                label="Primary Role Needed"
                placeholder="e.g. UI/UX Designer or Mobile Developer"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Detailed Project Description & Milestones
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the background problem, tech architecture, what is completed so far, and what skills you are looking for..."
                className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsCreateModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Publish Project
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </AppShell>
  );
}
