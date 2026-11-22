"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { Modal } from "@/components/ui/Modal";
import {
  Video,
  X,
  MessageSquare,
  Award,
  CheckCircle2,
  GraduationCap,
  MapPin,
  ArrowRight,
  RotateCcw,
  Send,
  Radio,
  SlidersHorizontal,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

interface MatchScreenProps {
  onSwitchToRankings?: () => void;
}

export const MatchScreen: React.FC<MatchScreenProps> = ({ onSwitchToRankings }) => {
  const { students, currentUser, sendConnectionRequest, getConnectionStatus, sendMessage } = useApp();

  const matchCandidates = students.filter((s) => s.id !== currentUser.id);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isDmModalOpen, setIsDmModalOpen] = useState(false);
  const [dmText, setDmText] = useState("");
  const [dmSentSuccess, setDmSentSuccess] = useState(false);
  const [vouchedIds, setVouchedIds] = useState<string[]>([]);
  const [showVouchToast, setShowVouchToast] = useState(false);

  // Animated series text sequence:
  const comingSoonSeries = [
    "Coming Soon...",
    "You'll be able to video chat a prodigy here...",
    "You can skip prodigies...",
    "You can accept...",
    "You can connect...",
  ];
  const [seriesIndex, setSeriesIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeriesIndex((prev) => (prev + 1) % comingSoonSeries.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [comingSoonSeries.length]);

  const currentProdigy = matchCandidates[currentIndex];

  const handleSkip = () => {
    setDirection("left");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % matchCandidates.length);
      setDirection(null);
    }, 200);
  };

  const handleConnect = () => {
    if (!currentProdigy) return;
    setIsDmModalOpen(true);
  };

  const handleSendDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProdigy || !dmText.trim()) return;

    sendMessage(currentProdigy.id, dmText.trim());
    sendConnectionRequest(currentProdigy.id, dmText.trim());
    setDmSentSuccess(true);

    setTimeout(() => {
      setDmSentSuccess(false);
      setIsDmModalOpen(false);
      setDmText("");
      handleSkip();
    }, 1200);
  };

  const handleVouch = () => {
    if (!currentProdigy || vouchedIds.includes(currentProdigy.id)) return;
    setVouchedIds([...vouchedIds, currentProdigy.id]);
    setShowVouchToast(true);
    setTimeout(() => setShowVouchToast(false), 2000);
  };

  if (!currentProdigy) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 min-h-[60vh]">
        <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700 mb-4">
          <Award className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-semibold text-neutral-900 tracking-tight">
          You have viewed all prodigies
        </h2>
        <p className="text-xs text-neutral-500 max-w-xs mt-1.5 mb-6 leading-relaxed">
          Explore the Campus Leaderboard to review students by SB achievement points.
        </p>
        <Button variant="outline" size="sm" onClick={() => setCurrentIndex(0)}>
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          <span>Reset Deck</span>
        </Button>
      </div>
    );
  }

  const isVouched = vouchedIds.includes(currentProdigy.id);

  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto px-2 pb-24 pt-1">
      {/* Sleek Ticker / Series Banner */}
      <div className="w-full mb-3 rounded-2xl bg-white border border-neutral-200/90 p-3 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="tracking-wide uppercase text-[10px] font-bold text-neutral-400">
              Live Video Match
            </span>
          </div>

          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="text-[11px] font-medium text-neutral-900 hover:text-blue-600 flex items-center gap-0.5 transition-colors"
          >
            <span>Preview</span>
            <ChevronRight className="w-3 h-3 text-neutral-400" />
          </button>
        </div>

        {/* Series transition line */}
        <div className="h-5 flex items-center overflow-hidden">
          <p
            key={seriesIndex}
            className="text-xs text-neutral-700 font-medium animate-in fade-in slide-in-from-bottom-1 duration-200"
          >
            {comingSoonSeries[seriesIndex]}
          </p>
        </div>
      </div>

      {/* Main Prodigy Card */}
      <div
        className={`w-full bg-white rounded-3xl border border-neutral-200/90 shadow-sm overflow-hidden transition-all duration-300 ${
          direction === "left"
            ? "-translate-x-12 opacity-0 rotate-[-3deg]"
            : direction === "right"
            ? "translate-x-12 opacity-0 rotate-[3deg]"
            : "translate-x-0 opacity-100 rotate-0"
        }`}
      >
        {/* Photo Container */}
        <div className="relative h-72 w-full bg-neutral-950 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentProdigy.avatarUrl}
            alt={currentProdigy.fullName}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />

          {/* SB Score Pill */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 bg-neutral-950/80 backdrop-blur-md border border-neutral-700/60 text-amber-300 px-2.5 py-1 rounded-full text-xs font-semibold shadow-xs">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentProdigy.sbPoints.toLocaleString()} SB</span>
          </div>

          {/* Academic Level */}
          <div className="absolute top-3.5 right-3.5 bg-neutral-900/80 backdrop-blur-md text-neutral-200 text-[11px] font-medium px-2.5 py-1 rounded-full border border-neutral-700/50">
            <span>{currentProdigy.academicLevel}</span>
          </div>

          {/* Student Info on Photo Overlay */}
          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-bold tracking-tight text-white">
                {currentProdigy.fullName}
              </h2>
              <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-400/20" />
            </div>

            <p className="text-xs text-neutral-300 font-normal mt-0.5 line-clamp-1">
              {currentProdigy.headline}
            </p>

            <div className="flex items-center gap-2 mt-1.5 text-[11px] text-neutral-400">
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-neutral-400" />
                <span>{currentProdigy.programme.replace("BSc ", "")}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-neutral-400" />
                <span>{currentProdigy.location.split(",")[0]}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Body Details */}
        <div className="p-4 flex flex-col gap-3.5">
          {/* Availability */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-600 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{currentProdigy.availability}</span>
            </span>

            <Link
              href={`/students/${currentProdigy.id}`}
              className="text-xs text-neutral-500 hover:text-neutral-900 flex items-center gap-0.5 transition-colors font-medium"
            >
              <span>View Profile</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Bio */}
          <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
            {currentProdigy.bio}
          </p>

          {/* Verified Superpower Skills */}
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
              Verified Abilities
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentProdigy.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill.id}
                  className="text-[11px] bg-neutral-100 text-neutral-800 px-2.5 py-0.5 rounded-lg border border-neutral-200/70 font-medium"
                >
                  {skill.name}
                </span>
              ))}
              {currentProdigy.skills.length > 4 && (
                <span className="text-[11px] text-neutral-400 self-center font-medium pl-0.5">
                  +{currentProdigy.skills.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Featured Project */}
          {currentProdigy.portfolio.length > 0 && (
            <div className="p-2.5 bg-neutral-50 rounded-xl border border-neutral-200/70">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block mb-0.5">
                Proof of Work
              </span>
              <span className="text-xs font-semibold text-neutral-900 block truncate">
                {currentProdigy.portfolio[0].title}
              </span>
              <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                {currentProdigy.portfolio[0].description}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons: 3 clean, intentional triggers */}
        <div className="p-3 bg-neutral-50/80 border-t border-neutral-100 flex items-center justify-between gap-2.5">
          {/* Skip */}
          <button
            onClick={handleSkip}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-700 hover:text-neutral-900 hover:border-neutral-300 text-xs font-semibold shadow-2xs active:scale-95 transition-all"
            title="Pass"
          >
            <X className="w-3.5 h-3.5 text-neutral-400" />
            <span>Skip</span>
          </button>

          {/* Video Call */}
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-semibold shadow-xs active:scale-95 transition-all"
            title="Instant Video Call"
          >
            <Video className="w-3.5 h-3.5 text-neutral-300" />
            <span>Video</span>
          </button>

          {/* Connect / DM */}
          <button
            onClick={handleConnect}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold shadow-xs active:scale-95 transition-all"
            title="Message"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect</span>
          </button>
        </div>
      </div>

      {/* Vouch Action */}
      <div className="mt-2.5 flex items-center justify-between w-full px-1">
        <button
          onClick={handleVouch}
          disabled={isVouched}
          className={`flex items-center gap-1 text-[11px] font-medium px-3 py-1 rounded-full transition-all ${
            isVouched
              ? "bg-amber-50 text-amber-900 border border-amber-200"
              : "bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 shadow-2xs"
          }`}
        >
          <Award className="w-3.5 h-3.5 text-amber-600" />
          <span>{isVouched ? "Vouched (+20 SB)" : "Vouch for Ability (+20 SB)"}</span>
        </button>

        <span className="text-[10px] text-neutral-400 font-mono">
          {currentIndex + 1} / {matchCandidates.length}
        </span>
      </div>

      {/* Vouch Feedback */}
      {showVouchToast && (
        <div className="fixed top-16 z-50 bg-neutral-900 text-white px-3.5 py-1.5 rounded-full text-xs font-medium shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-3 duration-200">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>Awarded +20 SB to {currentProdigy.fullName.split(" ")[0]}</span>
        </div>
      )}

      {/* Video Modal */}
      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Instant Video Pairing"
        description="One-on-one live technical exchanges with campus prodigies."
        maxWidth="md"
      >
        <div className="flex flex-col gap-4">
          <div className="relative aspect-video w-full rounded-2xl bg-neutral-950 overflow-hidden flex flex-col items-center justify-center border border-neutral-800 text-center p-6">
            <div className="relative z-10 flex flex-col items-center">
              <Avatar
                src={currentProdigy.avatarUrl}
                alt={currentProdigy.fullName}
                size="lg"
                className="ring-2 ring-neutral-700 shadow-xl mb-2.5"
              />

              <h4 className="font-semibold text-white text-sm">
                {currentProdigy.fullName}
              </h4>
              <span className="text-xs text-neutral-400 mt-0.5">
                {currentProdigy.headline}
              </span>

              <div className="mt-4 px-3.5 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                <p className="text-xs text-neutral-200 font-medium">
                  {comingSoonSeries[seriesIndex]}
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-600 flex flex-col gap-1">
            <span className="font-semibold text-neutral-900">What to expect:</span>
            <p className="leading-relaxed">
              Real-time video pairing allows students to conduct code reviews, test mobile builds, or review design tokens live with peer leaders.
            </p>
          </div>

          <div className="flex items-center justify-between gap-2.5 pt-1 border-t border-neutral-100">
            <Button variant="outline" size="sm" onClick={() => setIsVideoModalOpen(false)}>
              Back
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setIsVideoModalOpen(false);
                setIsDmModalOpen(true);
              }}
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              <span>Send Message Instead</span>
            </Button>
          </div>
        </div>
      </Modal>

      {/* Direct DM Modal */}
      <Modal
        isOpen={isDmModalOpen}
        onClose={() => setIsDmModalOpen(false)}
        title={`Message ${currentProdigy.fullName}`}
        description="Send a collaboration proposal or ask a question."
      >
        {dmSentSuccess ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-2" />
            <h4 className="font-semibold text-neutral-900 text-sm">Message Delivered</h4>
            <p className="text-xs text-neutral-500 mt-1 max-w-xs">
              Your proposal has been forwarded to {currentProdigy.fullName}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSendDm} className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5 p-2.5 bg-neutral-50 rounded-xl border border-neutral-200">
              <Avatar src={currentProdigy.avatarUrl} alt={currentProdigy.fullName} size="sm" />
              <div className="min-w-0">
                <span className="font-semibold text-xs text-neutral-900 block truncate">
                  {currentProdigy.fullName} · {currentProdigy.sbPoints} SB
                </span>
                <span className="text-[11px] text-neutral-500 block truncate">
                  {currentProdigy.headline}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-700">Proposal note</label>
              <textarea
                rows={3}
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                placeholder={`Hi ${currentProdigy.fullName.split(" ")[0]}, I saw your ${currentProdigy.skills[0]?.name || "work"} and would love to collaborate on...`}
                required
                className="w-full text-xs p-2.5 border border-neutral-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-100">
              <Button type="button" variant="ghost" size="sm" onClick={() => setIsDmModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={!dmText.trim()}>
                <Send className="w-3.5 h-3.5 mr-1.5" />
                <span>Send</span>
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
