"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { ShieldCheck, ArrowRight, GraduationCap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, students, switchUser } = useApp();

  const [email, setEmail] = useState("kmensah.cs22@gctu.edu.gh");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your student email");
      return;
    }
    login(email);
    router.push("/dashboard");
  };

  const handleQuickLogin = (studentId: string) => {
    switchUser(studentId);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 bg-slate-50">
      <div className="w-full max-w-md flex flex-col gap-6">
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
            <span>Ghana Communication Technology University (GCTU)</span>
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-6 sm:p-8 bg-white border border-slate-200/90 shadow-md rounded-2xl">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-slate-900">Sign in to SkillBridge</h1>
            <p className="text-xs text-slate-500 mt-1">
              Enter your student credentials or click a demo persona below to explore.
            </p>
          </div>

          {error && (
            <div className="p-3 mb-4 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Student Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. kmensah.cs22@gctu.edu.gh"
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

            <Button type="submit" variant="primary" size="md" className="w-full mt-2">
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>

          {/* Prototype Demo Fast-Switcher */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              1-Click Demo Personas (Stakeholder Review):
            </span>
            <div className="flex flex-col gap-2">
              {students.slice(0, 3).map((student) => (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => handleQuickLogin(student.id)}
                  className="w-full text-left p-2 rounded-lg border border-slate-100 bg-slate-50/70 hover:bg-slate-100 flex items-center justify-between transition-colors text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Avatar src={student.avatarUrl} alt={student.fullName} size="sm" />
                    <div className="min-w-0">
                      <span className="font-bold text-slate-900 block truncate">
                        {student.fullName}
                      </span>
                      <span className="text-[10px] text-slate-500 block truncate">
                        {student.programme} ({student.academicLevel})
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-blue-600 font-semibold shrink-0">
                    Sign in →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Footer Link */}
        <p className="text-center text-xs text-slate-500">
          New to SkillBridge?{" "}
          <Link href="/register" className="font-semibold text-blue-600 hover:underline">
            Register student profile
          </Link>
        </p>
      </div>
    </div>
  );
}
