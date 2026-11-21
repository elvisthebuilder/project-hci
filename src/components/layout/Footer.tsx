import React from "react";
import Link from "next/link";
import { GraduationCap, Heart, Github, Globe } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & GCTU Focus */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-base">
                SB
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                SkillBridge
              </span>
              <span className="text-[10px] text-blue-400 bg-blue-950/80 border border-blue-800 px-2 py-0.5 rounded-full font-medium">
                GCTU Edition
              </span>
            </div>
            <p className="text-slate-400 text-xs max-w-md leading-relaxed mt-1">
              SkillBridge connects university students based on skills, talents, and collaboration interests.
              Built for Ghana Communication Technology University (GCTU) with modular architecture for nationwide university expansion.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-2">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              <span>Tesano Campus • Faculty of Computing & Information Systems</span>
            </div>
          </div>

          {/* Col 2: Platform Navigation */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Explore Platform
            </h4>
            <Link href="/discover" className="hover:text-white transition-colors">
              Discover Student Talent
            </Link>
            <Link href="/projects" className="hover:text-white transition-colors">
              Collaborative Projects
            </Link>
            <Link href="/opportunities" className="hover:text-white transition-colors">
              Opportunities & Gigs
            </Link>
            <Link href="/connections" className="hover:text-white transition-colors">
              Student Network
            </Link>
          </div>

          {/* Col 3: Community & University Expansion */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Institution & Scope
            </h4>
            <Link href="/about" className="hover:text-white transition-colors">
              About SkillBridge
            </Link>
            <span className="text-slate-500">GCTU Tesano (Active)</span>
            <span className="text-slate-600">KNUST (Coming Soon)</span>
            <span className="text-slate-600">Univ. of Ghana (Coming Soon)</span>
            <span className="text-slate-600">Ashesi (Coming Soon)</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} SkillBridge Prototype. Developed for GCTU Software Engineering Project.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
              <span>for GCTU Students</span>
            </span>
            <span>•</span>
            <span className="text-slate-400">High-Fidelity Interactive Prototype</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
