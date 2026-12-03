"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { StudentProfile } from "@/types";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/context/ToastContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatSB } from "@/lib/utils/format";
import {
  Video,
  X,
  MessageSquare,
  Award,
  CheckCircle2,
  Check,
  GraduationCap,
  MapPin,
  ArrowRight,
  RotateCcw,
  Send,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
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
  const { students, currentUser, sendConnectionRequest, cancelConnectionRequest, getConnectionStatus, sendMessage } = useApp();
  const { toast } = useToast();

  const matchCandidates = students.filter((s) => s.id !== currentUser.id);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isDmModalOpen, setIsDmModalOpen] = useState(false);
  const [dmText, setDmText] = useState("");
  const [dmSentSuccess, setDmSentSuccess] = useState(false);
  const [vouchedIds, setVouchedIds] = useState<string[]>([]);
  const [justConnectedId, setJustConnectedId] = useState<string | null>(null);

  const [isCardExpanded, setIsCardExpanded] = useState(false);

  // Story Viewer state
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyReplyText, setStoryReplyText] = useState("");
  const [storyReplySuccess, setStoryReplySuccess] = useState(false);
  const [isHoldingStory, setIsHoldingStory] = useState(false);
  const [isReplyFocused, setIsReplyFocused] = useState(false);
  const holdStartTimeRef = useRef<number>(0);
  const [isMounted, setIsMounted] = useState(false);

  // Instagram-style swipe-down to dismiss gesture
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDraggingDown, setIsDraggingDown] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Lock body scroll when Story Viewer is open
  useEffect(() => {
    if (activeStoryIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeStoryIndex]);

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

  const isStoryPaused =
    isHoldingStory ||
    isReplyFocused ||
    storyReplyText.length > 0 ||
    storyReplySuccess ||
    isDraggingDown;

  // Story Timer (60fps requestAnimationFrame; pauses immediately on hold, reply, or swipe-down)
  useEffect(() => {
    if (activeStoryIndex === null) {
      setStoryProgress(0);
      setIsHoldingStory(false);
      setIsReplyFocused(false);
      return;
    }

    if (isStoryPaused) return;

    const totalTime = 4500;
    let frameId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      const increment = (delta / totalTime) * 100;

      setStoryProgress((prev) => Math.min(100, prev + increment));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [activeStoryIndex, isStoryPaused]);

  // Ensure hold state always clears immediately when pointer/touch is released anywhere
  useEffect(() => {
    if (!isHoldingStory) return;

    const releaseHold = () => setIsHoldingStory(false);
    window.addEventListener("pointerup", releaseHold);
    window.addEventListener("pointercancel", releaseHold);
    window.addEventListener("touchend", releaseHold);
    window.addEventListener("touchcancel", releaseHold);

    return () => {
      window.removeEventListener("pointerup", releaseHold);
      window.removeEventListener("pointercancel", releaseHold);
      window.removeEventListener("touchend", releaseHold);
      window.removeEventListener("touchcancel", releaseHold);
    };
  }, [isHoldingStory]);

  // Advance to next story when progress reaches 100%
  useEffect(() => {
    if (activeStoryIndex === null || storyProgress < 100) return;

    if (activeStoryIndex < campusStories.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
      setStoryProgress(0);
    } else {
      setActiveStoryIndex(null);
      setStoryProgress(0);
    }
  }, [storyProgress, activeStoryIndex, campusStories.length]);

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
    setIsCardExpanded(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % matchCandidates.length);
      setDirection(null);
    }, 200);
  };

  const handleConnect = () => {
    if (!currentProdigy) return;
    const connStatus = getConnectionStatus(currentProdigy.id);
    const isConnectedOrJustSent = justConnectedId === currentProdigy.id || connStatus === "connected" || connStatus === "pending_sent";

    // Instant Unadd / Cancel toggle
    if (isConnectedOrJustSent) {
      cancelConnectionRequest(currentProdigy.id);
      setJustConnectedId(null);
      toast.info(`Removed connection with ${currentProdigy.fullName.split(" ")[0]}`, { duration: 2000 });
      return;
    }

    // Prefill with a welcoming default connection note
    const defaultNote = `Hi ${currentProdigy.fullName.split(" ")[0]}, I saw your profile on SkillBridge and would love to connect and collaborate with you!`;
    setDmText(defaultNote);
    setIsDmModalOpen(true);
  };

  const handleSendDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProdigy || !dmText.trim()) return;

    const studentToConnect = currentProdigy;
    sendMessage(studentToConnect.id, dmText.trim());
    sendConnectionRequest(studentToConnect.id, dmText.trim());
    setDmSentSuccess(true);
    setJustConnectedId(studentToConnect.id);

    setTimeout(() => {
      setDmSentSuccess(false);
      setIsDmModalOpen(false);
      setDmText("");
    }, 900);
  };

  const handleVouch = () => {
    if (!currentProdigy || vouchedIds.includes(currentProdigy.id)) return;
    setVouchedIds([...vouchedIds, currentProdigy.id]);
    toast.success(`Awarded +20 SB to ${currentProdigy.fullName.split(" ")[0]}`, { duration: 2000 });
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
    <div className="flex flex-col items-center w-full max-w-sm mx-auto px-2 pb-20">
      {/* Campus Stories Bar with Hidden Scrollbar */}
      <div className="w-full shrink-0 mb-2">
        <div
          className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 no-scrollbar select-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* User's Own Story Circle */}
          <div className="flex flex-col items-center gap-1 shrink-0 cursor-pointer group">
            <div className="relative">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full p-0.5 border border-dashed border-neutral-300 group-hover:border-neutral-500 transition-colors flex items-center justify-center">
                <Avatar src={currentUser.avatarUrl} alt={currentUser.fullName} size="sm" />
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-neutral-900 text-white flex items-center justify-center ring-2 ring-white">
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
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-blue-600 group-active:scale-95 transition-transform flex items-center justify-center">
                <div className="w-full h-full rounded-full p-0.5 bg-white flex items-center justify-center">
                  <Avatar src={story.avatarUrl} alt={story.name} size="sm" />
                </div>
              </div>
              <span className="text-[10px] text-neutral-800 font-medium truncate max-w-[52px] sm:max-w-[56px]">
                {story.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Prodigy Card Container */}
      <div
        className={`relative w-full h-[470px] sm:h-[490px] mb-5 transition-all duration-300 ${
          direction === "left"
            ? "-translate-x-12 opacity-0 rotate-[-3deg]"
            : direction === "right"
            ? "translate-x-12 opacity-0 rotate-[3deg]"
            : "translate-x-0 opacity-100 rotate-0"
        }`}
      >
        <div className="relative w-full h-full rounded-[28px] sm:rounded-[32px] overflow-hidden border border-neutral-200/90 shadow-md">
          {/* Background Full Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentProdigy.avatarUrl}
            alt={currentProdigy.fullName}
            className="absolute inset-0 w-full h-full object-cover select-none"
          />

          {/* Atmospheric Lighting Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-black/25" />

          {/* Top Bar inside Card: School Favicon Logo + Formatted SB Points */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
            {/* School Crest Logo + Level Badge */}
            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full text-white text-[11px] font-medium shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/gctu-logo.png"
                alt="GCTU Crest"
                className="w-4 h-4 object-contain rounded-xs"
              />
              <span>{currentProdigy.academicLevel}</span>
            </div>

            {/* Formatted SB Score: No card around it, number bigger than icon */}
            <div className="flex items-center gap-1.5 text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-base sm:text-lg font-bold font-mono tracking-tight text-amber-300 leading-none">
                {formatSB(currentProdigy.sbPoints)}
              </span>
            </div>
          </div>

          {/* Bottom Card Content Info */}
          <div className="absolute bottom-6 inset-x-4 text-white z-10 flex flex-col gap-2.5">
            {/* Name + Verified Check */}
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                  {currentProdigy.fullName}
                </h2>
                <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-400/20" />
              </div>

              {/* Just One Line text below their name */}
              <p className="text-xs text-neutral-200 truncate mt-0.5 drop-shadow-sm select-none">
                {currentProdigy.headline}
              </p>

              {/* See More Toggle Button (only when collapsed) */}
              {!isCardExpanded && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCardExpanded(true);
                  }}
                  className="text-[11px] font-semibold text-white/95 hover:text-white flex items-center gap-1 mt-1 transition-colors drop-shadow-sm select-none"
                >
                  <span className="underline underline-offset-2">See more</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Expanded content — flows bare like the rest, no card */}
            {isCardExpanded && (
              <div className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-1 duration-200">
                <div className="flex items-center gap-2 text-[11px] text-neutral-300">
                  <span className="font-medium text-white/90">
                    {currentProdigy.programme.replace("BSc ", "")}
                  </span>
                  <span className="text-white/30">·</span>
                  <span className="text-emerald-400 font-semibold">
                    {currentProdigy.availability}
                  </span>
                </div>

                <p className="text-[11px] text-neutral-200 leading-relaxed drop-shadow-sm">
                  {currentProdigy.bio}
                </p>

                {currentProdigy.portfolio.length > 0 && (
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-neutral-400">
                      Proof of Work
                    </span>
                    <span className="text-[11px] font-semibold text-white drop-shadow-sm">
                      {currentProdigy.portfolio[0].title}
                    </span>
                    {currentProdigy.portfolio[0].description && (
                      <span className="text-[10px] text-neutral-300 line-clamp-2">
                        {currentProdigy.portfolio[0].description}
                      </span>
                    )}
                  </div>
                )}

                {/* See Less button placed at the bottom of the revealed text */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCardExpanded(false);
                  }}
                  className="text-[11px] font-semibold text-white/95 hover:text-white flex items-center gap-1 mt-0.5 transition-colors drop-shadow-sm select-none self-start"
                >
                  <span className="underline underline-offset-2">See less</span>
                  <ChevronDown className="w-3 h-3 rotate-180" />
                </button>
              </div>
            )}

            {/* Major Skills (EXCLUDED from see more, and capsuled with card rounded style) */}
            <div className="flex flex-wrap gap-1.5">
              {currentProdigy.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill.id}
                  className="text-[10px] bg-black/50 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full font-medium shadow-sm"
                >
                  {skill.name}
                </span>
              ))}
            </div>

            {/* Bottom Actions Row: Left Video | Center Cutout Gap | Right Next/Skip Arrow */}
            <div className="flex items-center justify-between pt-1 px-1">
              {/* Instant Video Button on Left */}
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white flex items-center justify-center active:scale-90 transition-all shadow-sm"
                title="Instant Video Call"
                aria-label="Video Call"
              >
                <Video className="w-5 h-5 text-neutral-100" />
              </button>

              {/* Skip / Next Button on Right (Arrow icon) */}
              <button
                onClick={handleSkip}
                className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white flex items-center justify-center active:scale-90 transition-all shadow-sm"
                title="Next Prodigy"
                aria-label="Next Prodigy"
              >
                <ArrowRight className="w-5 h-5 text-neutral-100" />
              </button>
            </div>
          </div>

          {/* Semicircular Cutout Notch Scoop at Bottom Center */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-neutral-50 border border-neutral-200/90 pointer-events-none z-10" />
        </div>

        {/* Floating Round Black Plus / Green Check Connect Button centered in the Cutout Scoop */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
          {(() => {
            const connStatus = getConnectionStatus(currentProdigy.id);
            // Only green if currentUser has actively sent a request or is connected
            const isConnectedOrSentByMe = justConnectedId === currentProdigy.id || connStatus === "connected" || connStatus === "pending_sent";

            return (
              <button
                key={currentProdigy.id}
                onClick={handleConnect}
                className={`group w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-500 ease-out active:scale-90 cursor-pointer ${
                  isConnectedOrSentByMe
                    ? "bg-emerald-600 text-white shadow-[0_10px_25px_rgba(16,185,129,0.45),0_0_0_4px_#f9fafb] hover:bg-emerald-700 hover:shadow-[0_10px_25px_rgba(16,185,129,0.6)] scale-105"
                    : "bg-neutral-950 text-white hover:bg-neutral-800 shadow-[0_10px_25px_rgba(0,0,0,0.4),0_0_0_4px_#f9fafb]"
                }`}
                title={isConnectedOrSentByMe ? "Connected / Sent! Click to unadd" : "Connect with student"}
                aria-label={isConnectedOrSentByMe ? "Click to unadd student" : "Connect"}
              >
                <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center">
                  <Plus
                    className={`w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5] absolute inset-0 transition-all duration-400 ease-in-out ${
                      isConnectedOrSentByMe
                        ? "opacity-0 rotate-90 scale-50 pointer-events-none"
                        : "opacity-100 rotate-0 scale-100"
                    }`}
                  />
                  <Check
                    className={`w-6 h-6 sm:w-7 sm:h-7 stroke-[3] absolute inset-0 text-white transition-all duration-500 ease-out ${
                      isConnectedOrSentByMe
                        ? "opacity-100 rotate-0 scale-100 animate-in zoom-in-75 group-hover:scale-110"
                        : "opacity-0 -rotate-90 scale-50 pointer-events-none"
                    }`}
                  />
                </div>
              </button>
            );
          })()}
        </div>
      </div>

      {/* Vouch Action & Deck Position Indicator */}
      <div className="mt-1 flex items-center justify-between w-full px-1">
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

      {/* Full-Screen Instagram-Style Story Viewer — Portal so it covers the app header entirely */}
      {isMounted && activeStoryIndex !== null && createPortal(
        <div
          className="fixed inset-0 z-[99999] w-screen h-[100dvh] overflow-hidden select-none touch-none flex flex-col justify-between"
          style={{
            transform: isDraggingDown ? `translateY(${dragOffsetY}px)` : "translateY(0px)",
            transition: isDraggingDown ? "none" : "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
            opacity: isDraggingDown ? Math.max(0.4, 1 - dragOffsetY / 300) : 1,
          }}
          onContextMenu={(e) => e.preventDefault()}
          onPointerUp={() => setIsHoldingStory(false)}
          onPointerCancel={() => setIsHoldingStory(false)}
          onTouchStart={(e) => {
            setTouchStartY(e.touches[0].clientY);
            setIsDraggingDown(false);
            setDragOffsetY(0);
          }}
          onTouchMove={(e) => {
            if (touchStartY === null) return;
            const dy = e.touches[0].clientY - touchStartY;
            if (dy > 0) {
              setIsDraggingDown(true);
              setDragOffsetY(dy);
            }
          }}
          onTouchEnd={() => {
            if (dragOffsetY > 90) {
              // threshold met — dismiss
              setActiveStoryIndex(null);
            }
            setIsDraggingDown(false);
            setDragOffsetY(0);
            setTouchStartY(null);
          }}
        >
          {/* Pull-down indicator pill */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 w-10 h-1 rounded-full bg-white/40" />

          {/* Background Story Image */}
          <div className="absolute inset-0 z-0 bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={campusStories[activeStoryIndex].storyImage}
              alt="Story"
              className="w-full h-full object-cover select-none"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/70" />
          </div>

          {/* Top: Story Progress Bars + Profile Info + Close */}
          <div className="relative z-20 pt-7 px-4 pb-2 flex flex-col gap-2.5 max-w-md mx-auto w-full">
            {/* Progress Bars */}
            <div className="flex items-center gap-1.5 w-full">
              {campusStories.map((_, i) => {
                const scale =
                  i < activeStoryIndex
                    ? 1
                    : i === activeStoryIndex
                    ? storyProgress / 100
                    : 0;
                return (
                  <div key={i} className="flex-1 h-[3px] rounded-full bg-white/30 overflow-hidden">
                    <div
                      className="h-full w-full bg-white origin-left will-change-transform"
                      style={{
                        transform: `scaleX(${scale})`,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Profile row */}
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <Avatar
                  src={campusStories[activeStoryIndex].avatarUrl}
                  alt={campusStories[activeStoryIndex].name}
                  size="sm"
                  className="ring-2 ring-white/80 shadow-lg"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-white">
                      {campusStories[activeStoryIndex].name}
                    </span>
                    <span className="text-[11px] text-white/60">
                      · {campusStories[activeStoryIndex].timeAgo}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/gctu-logo.png" alt="GCTU" className="w-3 h-3 object-contain" />
                    <span className="text-[10px] text-amber-300 font-semibold">
                      {campusStories[activeStoryIndex].tag}
                    </span>
                  </div>
                </div>
              </div>

              {/* Close (X) */}
              <button
                onClick={() => setActiveStoryIndex(null)}
                className="w-9 h-9 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center active:scale-90 transition-transform border border-white/15"
                aria-label="Close Story"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Left / Right invisible tap zones (fills middle area) */}
          <div
            className="absolute z-10"
            style={{ top: 110, bottom: 220, left: 0, right: 0, display: "flex" }}
            onPointerDown={() => {
              holdStartTimeRef.current = Date.now();
              setIsHoldingStory(true);
            }}
            onPointerUp={() => setIsHoldingStory(false)}
            onPointerCancel={() => setIsHoldingStory(false)}
            onPointerLeave={() => setIsHoldingStory(false)}
          >
            <button
              className="w-2/5 h-full opacity-0"
              onClick={() => {
                if (Date.now() - holdStartTimeRef.current > 200 || isDraggingDown) return;
                if (activeStoryIndex > 0) {
                  setActiveStoryIndex(activeStoryIndex - 1);
                  setStoryProgress(0);
                }
              }}
              aria-label="Previous Story"
            />
            <button
              className="w-3/5 h-full opacity-0"
              onClick={() => {
                if (Date.now() - holdStartTimeRef.current > 200 || isDraggingDown) return;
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

          {/* Bottom Caption + Reply (pinned to bottom) */}
          <div className="relative z-20 p-4 pb-8 sm:pb-10 max-w-md mx-auto w-full flex flex-col gap-3 mt-auto">
            <div className="flex flex-col gap-1 text-white px-1">
              <h3 className="font-bold text-sm sm:text-base tracking-tight text-white leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                {campusStories[activeStoryIndex].headline}
              </h3>
              <p className="text-xs text-neutral-200 leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                {campusStories[activeStoryIndex].detail}
              </p>
            </div>

            <form onSubmit={handleSendStoryReply} className="flex items-center gap-2">
              <input
                type="text"
                value={storyReplyText}
                onChange={(e) => setStoryReplyText(e.target.value)}
                onFocus={() => setIsReplyFocused(true)}
                onBlur={() => setIsReplyFocused(false)}
                placeholder={`Reply to ${campusStories[activeStoryIndex].name}...`}
                className="flex-1 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-white/50"
              />
              <button
                type="submit"
                disabled={!storyReplyText.trim()}
                className="w-10 h-10 rounded-full bg-white text-black disabled:opacity-40 flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {storyReplySuccess && (
              <div className="text-center text-xs text-emerald-400 font-semibold animate-in fade-in">
                Reply sent!
              </div>
            )}
          </div>
        </div>,
        document.body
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

      {/* Direct DM / Connection Note Modal */}
      <Modal
        isOpen={isDmModalOpen}
        onClose={() => setIsDmModalOpen(false)}
        title={`Connect with ${currentProdigy.fullName}`}
        description="Personalize your connection note or use the default message below to connect."
      >
        {dmSentSuccess ? (
          <div className="text-center py-6 flex flex-col items-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-2" />
            <h4 className="font-semibold text-neutral-900 text-sm">Connection Request Sent</h4>
            <p className="text-xs text-neutral-500 mt-1 max-w-xs">
              Your connection note has been delivered to {currentProdigy.fullName}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSendDm} className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5 p-2.5 bg-neutral-50 rounded-xl border border-neutral-200">
              <Avatar src={currentProdigy.avatarUrl} alt={currentProdigy.fullName} size="sm" />
              <div className="min-w-0">
                <span className="font-semibold text-xs text-neutral-900 block truncate">
                  {currentProdigy.fullName} · {formatSB(currentProdigy.sbPoints)}
                </span>
                <span className="text-[11px] text-neutral-500 block truncate">
                  {currentProdigy.headline}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-neutral-800">Connection note</label>
                <span className="text-[11px] text-neutral-400">{dmText.length}/300</span>
              </div>
              <textarea
                rows={3}
                maxLength={300}
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                placeholder="Include a friendly note to connect..."
                required
                className="w-full text-xs p-3 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-100">
              <Button type="button" variant="ghost" size="sm" onClick={() => setIsDmModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={!dmText.trim()} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" />
                <span>Send Request</span>
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
