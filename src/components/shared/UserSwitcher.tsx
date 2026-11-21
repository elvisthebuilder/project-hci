"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Check, ChevronDown, UserCheck, Shield } from "lucide-react";

export const UserSwitcher: React.FC = () => {
  const { currentUser, students, switchUser } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200/90 bg-slate-50/80 hover:bg-slate-100 hover:border-slate-300 text-xs font-medium text-slate-700 transition-colors"
        title="Demo: Switch Persona to test mutual connection & messaging interactions"
      >
        <span className="flex items-center gap-1.5">
          <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="sm" />
          <span className="font-semibold text-slate-800 max-w-[100px] truncate hidden sm:inline">
            {currentUser.fullName}
          </span>
        </span>
        <span className="text-[10px] text-blue-600 bg-blue-50 font-bold px-1.5 py-0.5 rounded border border-blue-200/60 hidden md:inline">
          GCTU Demo Switcher
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-xl border border-slate-200/90 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-slate-100 mb-1">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-900 uppercase tracking-wider">
              <Shield className="w-3 h-3 text-blue-600" />
              <span>Prototype Persona Switcher</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Switch active GCTU student to experience 2-way messaging, incoming connection requests, and project applications.
            </p>
          </div>

          <div className="max-h-64 overflow-y-auto px-1">
            {students.slice(0, 6).map((student) => {
              const isSelected = student.id === currentUser.id;
              return (
                <button
                  key={student.id}
                  onClick={() => {
                    switchUser(student.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between text-xs transition-colors ${
                    isSelected
                      ? "bg-blue-50/70 text-blue-900 font-semibold"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar src={student.avatarUrl} alt={student.fullName} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate font-medium">{student.fullName}</div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {student.programme} • {student.academicLevel}
                      </div>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
