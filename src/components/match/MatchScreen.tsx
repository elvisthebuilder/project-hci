"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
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
  Plus,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

interface MatchScreenProps {
  onSwitchToRankings?: () => void;
}

interface CampusStory {
  id: string;
  studentId: string;
  name: string;
  tag: string;
  avatarUrl: string;
  storyImage: string;
  headline: string;
  detail: string;
  timeAgo: string;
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

  // Story Viewer state
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyReplyText, setStoryReplyText] = useState("");
  const [storyReplySuccess, setStoryReplySuccess] = useState(false);

  // Campus Stories Mock Data
  const campusStories: CampusStory[] = [
    {
      id: "story-1",
      studentId: "student-3",
      name: "Emmanuel",
      tag: "Flutter",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      storyImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
      headline: "Shipped v1.2 of CampusRide Shuttle Tracker",
      detail: "Live GPS telemetry is now running between Tesano Main and Abeka hostel routes. 60fps animations on budget Android phones!",
      timeAgo: "2h ago",
    },
    {
      id: "story-2",
      studentId: "student-2",
      name: "Akua",
      tag: "UI/UX",
      avatarUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
      storyImage: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      headline: "GCTU Student Portal Design Tokens",
      detail: "Just finished the complete typography and dark mode token system in Figma. Looking for a React peer to help build the component library.",
      timeAgo: "4h ago",
    },
    {
      id: "story-3",
      studentId: "student-1",
      name: "Kofi",
      tag: "Next.js",
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      storyImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      headline: "500+ Past Questions Indexed",
      detail: "Search latency dropped from 320ms to 42ms with our new edge indexing cache. Open to collaborators who want to add peer solution threads.",
      timeAgo: "6h ago",
    },
    {
      id: "story-4",
      studentId: "student-4",
      name: "Cynthia",
      tag: "AI & ML",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      storyImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      headline: "Makola Food Price Forecast Model",
      detail: "Trained our time-series model on 2 years of local market commodity prices. Hit 91.4% accuracy on validation set.",
      timeAgo: "8h ago",
    },
    {
      id: "story-5",
      studentId: "student-7",
      name: "Michael",
      tag: "IoT",
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      storyImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      headline: "ESP32 RFID Lab Access Control",
      detail: "Hardware prototype completed for the faculty lab door lock. Working on MQTT telemetry dashboard next.",
      timeAgo: "11h ago",
    },
  ];

  // Story Timer
  useEffect(() => {
    if (activeStoryIndex === null) {
      setStoryProgress(0);
      return;
    }

    const interval = 50; // update every 50ms
    const totalTime = 4500; // 4.5 seconds per story
    const step = (interval / totalTime) * 100;

    const timer = setInterval(() => {
      setStoryProgress((prev) => {
        if (prev >= 100) {
          // Advance to next story or close
          if (activeStoryIndex < campusStories.length - 1) {
            setActiveStoryIndex(activeStoryIndex + 1);
            return 0;
          } else {
            setActiveStoryIndex(null);
            return 0;
          }
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [activeStoryIndex, campusStories.length]);

  // Coming Soon series for the video chat modal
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

  const handleSendStoryReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeStoryIndex === null || !storyReplyText.trim()) return;
    const currentStory = campusStories[activeStoryIndex];
    sendMessage(currentStory.studentId, `Replying to your story (${currentStory.headline}): ${storyReplyText.trim()}`);
    setStoryReplySuccess(true);
    setTimeout(() => {
      setStoryReplySuccess(false);
      setStoryReplyText("");
    }, 1500);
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
    <div className="flex flex-col items-center w-full max-w-sm mx-auto px-2 pb-24">
      {/* Campus Stories Bar (Replaces the live video preview card) */}
      <div className="w-full mb-3.5">
        <div
          className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar select-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* User's Own Story Circle */}
          <div className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
            <div className="relative">
              <div className="w-14 h-14 rounded-full p-0.5 border border-dashed border-neutral-300 group-hover:border-neutral-500 transition-colors flex items-center justify-center">
                <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="md" />
              </div>
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-neutral-900 text-white flex items-center justify-center ring-2 ring-white">
                <Plus className="w-2.5 h-2.5" />
              </div>
            </div>
            <span className="text-[10px] text-neutral-500 font-medium">Your Build</span>
          </div>

          {/* Prodigy Stories Circles */}
          {campusStories.map((story, idx) => (
            <button
              key={story.id}
              onClick={() => {
                setActiveStoryIndex(idx);
                setStoryProgress(0);
              }}
              className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group focus:outline-none"
            >
              <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-blue-600 group-active:scale-95 transition-transform flex items-center justify-center">
                <div className="w-full h-full rounded-full p-0.5 bg-white flex items-center justify-center">
                  <Avatar src={story.avatarUrl} alt={story.name} size="md" />
                </div>
              </div>
              <span className="text-[10px] text-neutral-800 font-medium truncate max-w-[56px]">
                {story.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Prodigy Card - Compact Editorial Layout */}
      <div
        className={`w-full bg-white rounded-3xl border border-neutral-200/90 shadow-sm p-4 transition-all duration-300 ${
          direction === "left"
            ? "-translate-x-12 opacity-0 rotate-[-3deg]"
            : direction === "right"
            ? "translate-x-12 opacity-0 rotate-[3deg]"
            : "translate-x-0 opacity-100 rotate-0"
        }`}
      >
        {/* Top Row: Avatar + Identity + SB Pill */}
        <div className="flex items-start gap-3.5 mb-3">
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentProdigy.avatarUrl}
              alt={currentProdigy.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-1 ring-neutral-200"
            />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <h2 className="text-base font-bold text-neutral-900 tracking-tight truncate">
                  {currentProdigy.fullName}
                </h2>
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              </div>

              {/* SB Achievement Score Pill */}
              <div className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/80 px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold shrink-0">
                <Award className="w-3 h-3 text-amber-500" />
                <span>{currentProdigy.sbPoints.toLocaleString()} SB</span>
              </div>
            </div>

            <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
              {currentProdigy.headline}
            </p>

            <div className="flex items-center gap-2 mt-1 text-[11px] text-neutral-400">
              <span>{currentProdigy.programme.replace("BSc ", "")}</span>
              <span>•</span>
              <span className="text-neutral-500 font-medium">{currentProdigy.academicLevel}</span>
            </div>
          </div>
        </div>

        {/* Middle: Proof of Work / Featured Build Spotlight */}
        {currentProdigy.portfolio.length > 0 ? (
          <div className="p-3 bg-neutral-50/80 rounded-2xl border border-neutral-150 mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                Proof of Work
              </span>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded font-medium">
                {currentProdigy.availability}
              </span>
            </div>
            <div className="font-semibold text-xs text-neutral-900 truncate">
              {currentProdigy.portfolio[0].title}
            </div>
            <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
              {currentProdigy.portfolio[0].description}
            </p>
          </div>
        ) : (
          <div className="p-3 bg-neutral-50/80 rounded-2xl border border-neutral-150 mb-3 text-xs text-neutral-600 line-clamp-2">
            {currentProdigy.bio}
          </div>
        )}

        {/* Verified Abilities Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {currentProdigy.skills.slice(0, 4).map((skill) => (
            <span
              key={skill.id}
              className="text-[11px] bg-neutral-100 text-neutral-800 px-2.5 py-0.5 rounded-lg font-medium border border-neutral-200/60"
            >
              {skill.name}
            </span>
          ))}
          {currentProdigy.skills.length > 4 && (
            <span className="text-[10px] text-neutral-400 self-center font-medium pl-0.5">
              +{currentProdigy.skills.length - 4}
            </span>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2.5 border-t border-neutral-100 flex items-center justify-between gap-2">
          {/* Skip */}
          <button
            onClick={handleSkip}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 text-xs font-semibold active:scale-95 transition-all"
            title="Pass"
          >
            <X className="w-3.5 h-3.5 text-neutral-400" />
            <span>Skip</span>
          </button>

          {/* Video Call */}
          <button
            onClick={() => setIsVideoModalOpen(true)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-semibold active:scale-95 transition-all"
            title="Instant Video Call"
          >
            <Video className="w-3.5 h-3.5 text-neutral-300" />
            <span>Video</span>
          </button>

          {/* Connect */}
          <button
            onClick={handleConnect}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold active:scale-95 transition-all"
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

      {/* Vouch Feedback Toast */}
      {showVouchToast && (
        <div className="fixed top-16 z-50 bg-neutral-900 text-white px-3.5 py-1.5 rounded-full text-xs font-medium shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-3 duration-200">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>Awarded +20 SB to {currentProdigy.fullName.split(" ")[0]}</span>
        </div>
      )}

      {/* Full-Screen Instagram-Style Story Viewer */}
      {activeStoryIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-0 select-none animate-in fade-in duration-150">
          {/* Background Story Image covering entire screen */}
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={campusStories[activeStoryIndex].storyImage}
              alt="Story"
              className="w-full h-full object-cover"
            />
            {/* Scrim gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70" />
          </div>

          {/* Top Header: Story Bars + Student Info + Close */}
          <div className="relative z-20 pt-4 px-4 pb-2 flex flex-col gap-3">
            {/* Progress Bar Segments */}
            <div className="flex items-center gap-1 w-full">
              {campusStories.map((_, i) => (
                <div key={i} className="flex-1 h-0.5 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-75"
                    style={{
                      width:
                        i < activeStoryIndex
                          ? "100%"
                          : i === activeStoryIndex
                          ? `${storyProgress}%`
                          : "0%",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Profile Info & Close Button */}
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <Avatar
                  src={campusStories[activeStoryIndex].avatarUrl}
                  alt={campusStories[activeStoryIndex].name}
                  size="sm"
                  className="ring-1 ring-white/60"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-white">
                      {campusStories[activeStoryIndex].name}
                    </span>
                    <span className="text-[10px] text-white/70">
                      • {campusStories[activeStoryIndex].timeAgo}
                    </span>
                  </div>
                  <span className="text-[10px] text-amber-300 font-medium">
                    {campusStories[activeStoryIndex].tag} Build
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setActiveStoryIndex(null)}
                className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                aria-label="Close Story"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Left/Right Tap Zones for Story Navigation */}
          <div className="absolute inset-y-20 inset-x-0 z-10 flex">
            <button
              className="w-1/2 h-full opacity-0"
              onClick={() => {
                if (activeStoryIndex > 0) {
                  setActiveStoryIndex(activeStoryIndex - 1);
                  setStoryProgress(0);
                }
              }}
              aria-label="Previous Story"
            />
            <button
              className="w-1/2 h-full opacity-0"
              onClick={() => {
                if (activeStoryIndex < campusStories.length - 1) {
                  setActiveStoryIndex(activeStoryIndex + 1);
                  setStoryProgress(0);
                } else {
                  setActiveStoryIndex(null);
                }
              }}
              aria-label="Next Story"
            />
          </div>

          {/* Bottom Caption & Reply Bar */}
          <div className="relative z-20 p-4 pb-8 max-w-sm mx-auto w-full flex flex-col gap-3">
            <div className="bg-black/50 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-white">
              <h3 className="font-bold text-sm tracking-tight text-white mb-1">
                {campusStories[activeStoryIndex].headline}
              </h3>
              <p className="text-xs text-neutral-200 leading-relaxed">
                {campusStories[activeStoryIndex].detail}
              </p>
            </div>

            {/* Quick Reply Form */}
            <form onSubmit={handleSendStoryReply} className="flex items-center gap-2">
              <input
                type="text"
                value={storyReplyText}
                onChange={(e) => setStoryReplyText(e.target.value)}
                placeholder={`Reply to ${campusStories[activeStoryIndex].name}...`}
                className="flex-1 bg-white/20 backdrop-blur-md border border-white/25 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-neutral-300 focus:outline-none focus:ring-1 focus:ring-white"
              />
              <button
                type="submit"
                disabled={!storyReplyText.trim()}
                className="w-9 h-9 rounded-full bg-white text-black disabled:opacity-40 flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {storyReplySuccess && (
              <div className="text-center text-[11px] text-emerald-400 font-semibold animate-in fade-in">
                Reply delivered to messages!
              </div>
            )}
          </div>
        </div>
      )}

      {/* Video Modal (Triggered by Video button on Card) */}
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
