"use client";

import React, { useState, useEffect } from "react";
import { Download, Share, X } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_STORAGE_KEY = "skillbridge_install_dismissed_at";
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export const InstallPrompt: React.FC = () => {
  const { toast } = useToast();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosPrompt, setIsIosPrompt] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Skip if already running as an installed PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    if (isStandalone) return;

    // 2. Skip if recently dismissed
    try {
      const dismissedAt = localStorage.getItem(DISMISS_STORAGE_KEY);
      if (dismissedAt && Date.now() - Number(dismissedAt) < DISMISS_COOLDOWN_MS) {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    let showTimer: ReturnType<typeof setTimeout> | undefined;

    // 3. Chromium / Android native install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      showTimer = setTimeout(() => setIsVisible(true), 3000);
    };

    const handleAppInstalled = () => {
      setIsVisible(false);
      setDeferredPrompt(null);
      toast.success("SkillBridge installed on your device!");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    // 4. iOS Safari fallback (does not fire beforeinstallprompt)
    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
    if (isIos && isSafari) {
      setIsIosPrompt(true);
      showTimer = setTimeout(() => setIsVisible(true), 3500);
    }

    return () => {
      if (showTimer) clearTimeout(showTimer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [toast]);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setIsVisible(false);
      } else {
        handleDismiss();
      }
    } catch {
      handleDismiss();
    } finally {
      setDeferredPrompt(null);
    }
  };

  if (!isVisible || (!deferredPrompt && !isIosPrompt)) return null;

  return (
    <div
      role="dialog"
      aria-label="Install SkillBridge app"
      className="fixed top-20 left-4 right-4 sm:left-auto sm:right-6 sm:top-20 sm:w-[356px] z-40 bg-white/90 backdrop-blur-2xl border border-slate-200/80 rounded-2xl p-3.5 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] animate-in fade-in slide-in-from-top-4 duration-300"
    >
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icon-192.png"
          alt="SkillBridge"
          className="w-11 h-11 rounded-xl ring-1 ring-black/5 shadow-sm shrink-0"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-xs font-bold text-slate-900 tracking-tight truncate">
                Install SkillBridge
              </h3>
              <span className="px-1.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-[9px] font-bold uppercase tracking-wider shrink-0">
                App
              </span>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss install prompt"
              className="w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {isIosPrompt && !deferredPrompt ? (
            <div className="mt-2 px-2.5 py-2 rounded-xl bg-slate-50/90 border border-slate-200/70 text-[11px] text-slate-600 leading-relaxed">
              Tap{" "}
              <span className="inline-flex items-center gap-0.5 font-semibold text-slate-900">
                <Share className="w-3 h-3 text-blue-600 inline" /> Share
              </span>{" "}
              then{" "}
              <span className="font-semibold text-slate-900">
                Add to Home Screen
              </span>{" "}
              for instant full-screen access.
            </div>
          ) : (
            <>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Instant access, offline support &amp; full-screen stories.
              </p>
              <div className="flex items-center gap-2 mt-2.5">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] font-semibold shadow-sm active:scale-95 transition-all"
                >
                  <Download className="w-3 h-3" />
                  <span>Install</span>
                </button>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="px-3 py-1.5 rounded-full text-[11px] font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  Later
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
