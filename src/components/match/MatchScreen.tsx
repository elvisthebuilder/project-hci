"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SkillBadge } from "@/components/shared/SkillBadge";
import { Modal } from "@/components/ui/Modal";
import {
  Video,
  X,
  Heart,
  MessageSquare,
  Sparkles,
  Trophy,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Flame,
  ArrowRight,
  RotateCcw,
  Send,
  Zap,
  Info,
  Radio,
} from "lucide-react";

interface MatchScreenProps {
  onSwitchToRankings?: () => void;
}

export const MatchScreen: React.FC<MatchScreenProps> = ({ onSwitchToRankings }) => {
  const { students, currentUser, sendConnectionRequest, getConnectionStatus, sendMessage } = useApp();

  // Filter out self from match deck
  const matchCandidates = students.filter((s) => s.id !== currentUser.id);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isDmModalOpen, setIsDmModalOpen] = useState(false);
  const [dmText, setDmText] = useState("");
  const [dmSentSuccess, setDmSentSuccess] = useState(false);
  const [vouchedIds, setVouchedIds] = useState<string[]>([]);
  const [showVouchToast, setShowVouchToast] = useState(false);

  // Animated series text sequence as requested by user:
  // "Coming Soon... , You'll be able to video chat a prodigy here..., You can skip prodigies , you can accept , you can connect"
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
        <Trophy className="w-16 h-16 text-amber-500 mb-4 animate-bounce" />
        <h2 className="text-xl font-bold text-slate-900">You&apos;ve viewed all prodigies!</h2>
        <p className="text-xs text-slate-500 max-w-sm mt-2 mb-6">
          Check out the Campus Leaderboard to see where everyone ranks by SB points.
        </p>
        <Button variant="primary" onClick={() => setCurrentIndex(0)}>
          <RotateCcw className="w-4 h-4 mr-2" />
          <span>Reset Match Deck</span>
        </Button>
      </div>
    );
  }

  const isVouched = vouchedIds.includes(currentProdigy.id);
  const connStatus = getConnectionStatus(currentProdigy.id);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto px-4 pb-24 pt-2">
      {/* Dynamic Animated Teaser Banner at Top */}
      <div className="w-full mb-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-2xl p-3 shadow-md border border-white/20">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-100">
            <Radio className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Instant Video Match</span>
          </div>
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="text-[10px] bg-white/20 hover:bg-white/30 backdrop-blur-md px-2.5 py-0.5 rounded-full font-semibold transition-colors"
          >
            Preview Live
          </button>
        </div>

        {/* The rotating series text */}
        <div className="h-6 flex items-center overflow-hidden">
          <p
            key={seriesIndex}
            className="text-xs sm:text-sm font-semibold tracking-tight text-white animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            ✨ {comingSoonSeries[seriesIndex]}
          </p>
        </div>
      </div>

      {/* Main Prodigy Match Card (Tinder / Swipe style) */}
      <div
        className={`w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden transition-all duration-300 ${
          direction === "left"
            ? "-translate-x-12 opacity-0 rotate-[-4deg]"
            : direction === "right"
            ? "translate-x-12 opacity-0 rotate-[4deg]"
            : "translate-x-0 opacity-100 rotate-0"
        }`}
      >
        {/* Card Header & Photo */}
        <div className="relative h-72 sm:h-80 w-full bg-slate-900 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentProdigy.avatarUrl}
            alt={currentProdigy.fullName}
            className="w-full h-full object-cover"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

          {/* SB Points Pill (SkillBridge Achievement Points) */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full text-xs font-black shadow-lg">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>{currentProdigy.sbPoints.toLocaleString()} SB</span>
          </div>

          {/* Academic Level & University Badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-blue-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
            <span>{currentProdigy.academicLevel}</span>
          </div>

          {/* Bottom Card Identity Info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black tracking-tight text-white drop-shadow-sm">
                {currentProdigy.fullName}
              </h2>
              <CheckCircle2 className="w-5 h-5 text-blue-400 fill-blue-400/20" />
            </div>

            <p className="text-xs text-slate-200 font-medium mt-0.5 line-clamp-1">
              {currentProdigy.headline}
            </p>

            <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-300">
              <span className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-blue-300" />
                <span>{currentProdigy.programme.replace("BSc ", "")}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-300" />
                <span>{currentProdigy.location.split(",")[0]}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Card Body Details */}
        <div className="p-5 flex flex-col gap-4">
          {/* Availability / Intent Tag */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{currentProdigy.availability}</span>
            </div>

            <Link
              href={`/students/${currentProdigy.id}`}
              className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-0.5"
            >
              <span>Full Portfolio</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Bio Snippet */}
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
            {currentProdigy.bio}
          </p>

          {/* Superpower Skills */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
              <span>Prodigy Superpowers</span>
              <span className="text-slate-400 font-normal">Ranked by SB Vouches</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentProdigy.skills.slice(0, 4).map((skill) => (
                <SkillBadge
                  key={skill.id}
                  name={skill.name}
                  proficiency={skill.proficiency}
                  verified={skill.verified}
                  size="sm"
                />
              ))}
              {currentProdigy.skills.length > 4 && (
                <span className="text-[11px] text-slate-400 self-center font-medium pl-1">
                  +{currentProdigy.skills.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Featured Proof of Work / Project */}
          {currentProdigy.portfolio.length > 0 && (
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Featured Build
              </span>
              <span className="text-xs font-bold text-slate-900 block truncate">
                {currentProdigy.portfolio[0].title}
              </span>
              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                {currentProdigy.portfolio[0].description}
              </p>
            </div>
          )}
        </div>

        {/* Match Deck Action Controls */}
        <div className="px-5 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-3">
          {/* Skip / Pass Button */}
          <button
            onClick={handleSkip}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50/50 text-xs font-bold shadow-xs active:scale-95 transition-all"
            title="Pass to next prodigy"
          >
            <X className="w-4 h-4 text-rose-500" />
            <span>Pass</span>
          </button>

          {/* Instant Video Call Button (Features the Coming Soon Series) */}
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 text-xs font-bold shadow-md shadow-indigo-500/20 active:scale-95 transition-all"
            title="Instant Video Chat"
          >
            <Video className="w-4 h-4 text-amber-300" />
            <span>Video Call</span>
          </button>

          {/* Direct DM / Connect Button */}
          <button
            onClick={handleConnect}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all"
            title="Send Direct Message or Collaboration Pitch"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Connect</span>
          </button>
        </div>
      </div>

      {/* Vouch / Endorse Button below card */}
      <div className="mt-3 flex items-center justify-between w-full px-2">
        <button
          onClick={handleVouch}
          disabled={isVouched}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
            isVouched
              ? "bg-amber-100 text-amber-800 border border-amber-200"
              : "bg-white border border-slate-200 text-slate-700 hover:border-amber-300 hover:text-amber-600 shadow-2xs"
          }`}
        >
          <Flame className={`w-3.5 h-3.5 ${isVouched ? "text-amber-500 fill-amber-500" : "text-amber-500"}`} />
          <span>{isVouched ? "Vouched! (+20 SB)" : "Vouch for Skill (+20 SB)"}</span>
        </button>

        <span className="text-[11px] text-slate-400">
          Candidate {currentIndex + 1} of {matchCandidates.length}
        </span>
      </div>

      {/* Vouch Toast Feedback */}
      {showVouchToast && (
        <div className="fixed top-20 z-50 bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>You awarded +20 SB points to {currentProdigy.fullName.split(" ")[0]}!</span>
        </div>
      )}

      {/* Video Chat "Coming Soon" Interactive Modal with Series Transitions */}
      <Modal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Instant Video Chat"
        description="Connect face-to-face with campus prodigies in real time."
        maxWidth="md"
      >
        <div className="flex flex-col gap-4">
          {/* Simulated Video Feed Window */}
          <div className="relative aspect-video w-full rounded-2xl bg-slate-950 overflow-hidden flex flex-col items-center justify-center border border-slate-800 text-center p-6">
            {/* Glowing animated halo */}
            <div className="absolute inset-0 bg-radial from-indigo-500/20 via-transparent to-transparent animate-pulse" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-3">
                <Avatar
                  src={currentProdigy.avatarUrl}
                  alt={currentProdigy.fullName}
                  size="xl"
                  className="ring-4 ring-indigo-500/50 shadow-2xl"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
              </div>

              <h4 className="font-bold text-white text-base">
                {currentProdigy.fullName}
              </h4>
              <span className="text-xs text-indigo-300 font-semibold mt-0.5">
                {currentProdigy.headline}
              </span>

              {/* Series text transition inside video screen */}
              <div className="mt-4 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 max-w-xs">
                <span className="text-xs text-amber-300 font-black uppercase tracking-wider block mb-0.5">
                  SkillBridge Live Match
                </span>
                <p className="text-xs text-white font-medium">
                  {comingSoonSeries[seriesIndex]}
                </p>
              </div>
            </div>

            {/* Video Controls Bar */}
            <div className="absolute bottom-3 left-0 right-0 px-4 flex items-center justify-center gap-3">
              <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 px-4 py-2 rounded-full flex items-center gap-4 text-slate-300 text-xs">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Ready for Live Pairing</span>
                </span>
              </div>
            </div>
          </div>

          {/* Explanation bullets */}
          <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl text-xs text-blue-900 flex flex-col gap-1.5">
            <div className="flex items-center gap-2 font-bold text-blue-950">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>How Instant Video Matching Works:</span>
            </div>
            <p className="text-blue-800 leading-relaxed">
              When activated, students can hop into 15-minute live screen-sharing sessions to debug code, conduct UX reviews, or pitch project ideas.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsVideoModalOpen(false)}
            >
              Close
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
              <span>Send Direct DM Instead</span>
            </Button>
          </div>
        </div>
      </Modal>

      {/* Direct DM / Connect Pitch Modal */}
      <Modal
        isOpen={isDmModalOpen}
        onClose={() => setIsDmModalOpen(false)}
        title={`Connect with ${currentProdigy.fullName}`}
        description={`Send a direct message, project pitch, or request a peer mentorship session.`}
      >
        {dmSentSuccess ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-2 animate-bounce" />
            <h4 className="font-bold text-slate-900 text-base">Message & Match Request Sent!</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Your message was sent to {currentProdigy.fullName}. You can continue chatting in the Messages tab.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSendDm} className="flex flex-col gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <Avatar src={currentProdigy.avatarUrl} alt={currentProdigy.fullName} size="md" />
              <div className="min-w-0">
                <span className="font-bold text-xs text-slate-900 block truncate">
                  {currentProdigy.fullName} ({currentProdigy.sbPoints} SB)
                </span>
                <span className="text-[11px] text-blue-600 font-semibold block truncate">
                  {currentProdigy.headline}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Your Message or Collaboration Proposal:
              </label>
              <textarea
                rows={3}
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                placeholder={`Hi ${currentProdigy.fullName.split(" ")[0]}, I saw your ${currentProdigy.skills[0]?.name || "skills"} portfolio. I'd love to collaborate on...`}
                required
                className="w-full text-xs sm:text-sm p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsDmModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={!dmText.trim()}
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                <span>Send Proposal</span>
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
