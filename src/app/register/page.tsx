"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { MOCK_UNIVERSITIES } from "@/lib/mock-data/universities";
import { ShieldCheck, ArrowRight, GraduationCap } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useApp();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [university, setUniversity] = useState("gctu");
  const [programme, setProgramme] = useState("BSc Computer Science");
  const [academicLevel, setAcademicLevel] = useState("Level 300");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    register({
      fullName,
      email,
      programme,
      academicLevel,
    });

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 bg-slate-50 py-12">
      <div className="w-full max-w-lg flex flex-col gap-6">
        {/* Logo header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-sm">
              SB
            </div>
            <span className="font-extrabold text-2xl text-slate-900 tracking-tight">
              SkillBridge
            </span>
          </Link>
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span>Student Registration • Ghana Communication Technology University</span>
          </div>
        </div>

        {/* Register Card */}
        <Card className="p-6 sm:p-8 bg-white border border-slate-200/90 shadow-md rounded-2xl">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-slate-900">Create your student profile</h1>
            <p className="text-xs text-slate-500 mt-1">
              Join students across faculties to discover collaborators, post projects, and access opportunities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Samuel K. Darko"
              required
            />

            <Input
              label="University Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. sdarko@gctu.edu.gh"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Institution</label>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full h-10 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
              >
                {MOCK_UNIVERSITIES.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} {u.isActive ? "(Active Pilot)" : "(Coming Soon)"}
                  </option>
                ))}
              </select>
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
                <label className="text-xs font-semibold text-slate-700">Academic Level</label>
                <select
                  value={academicLevel}
                  onChange={(e) => setAcademicLevel(e.target.value)}
                  className="w-full h-10 px-3 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                >
                  <option value="Level 100">Level 100</option>
                  <option value="Level 200">Level 200</option>
                  <option value="Level 300">Level 300</option>
                  <option value="Level 400">Level 400</option>
                </select>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-500 leading-normal">
              Notice: This is a high-fidelity prototype simulating authentication locally. Account creation immediately signs you into the prototype environment.
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full mt-2">
              <span>Complete Registration</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>
        </Card>

        {/* Footer Link */}
        <p className="text-center text-xs text-slate-500">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-blue-600 hover:underline">
            Sign into existing account
          </Link>
        </p>
      </div>
    </div>
  );
}
