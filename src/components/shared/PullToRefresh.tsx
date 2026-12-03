"use client";

import React, { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowDown } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh?: () => Promise<void> | void;
}

const MAX_PULL = 88;
const TRIGGER_THRESHOLD = 60;

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  children,
  onRefresh,
}) => {
  const router = useRouter();
  const { isOnline, toast } = useToast();

  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startYRef = useRef<number | null>(null);
  const isPullingRef = useRef(false);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (isRefreshing) return;
      // Only start pull-to-refresh when scrolled to the very top and no modal/story is locking body scroll
      if (
        window.scrollY > 0 ||
        document.body.style.overflow === "hidden" ||
        e.touches.length !== 1
      ) {
        startYRef.current = null;
        return;
      }
      startYRef.current = e.touches[0].clientY;
      isPullingRef.current = false;
    },
    [isRefreshing]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (startYRef.current === null || isRefreshing) return;
      if (window.scrollY > 0) {
        startYRef.current = null;
        setPullDistance(0);
        return;
      }

      const dy = e.touches[0].clientY - startYRef.current;
      if (dy > 6) {
        isPullingRef.current = true;
        // Rubber-band resistance
        const damped = Math.min(MAX_PULL, dy * 0.45);
        setPullDistance(damped);
      } else if (dy <= 0 && isPullingRef.current) {
        setPullDistance(0);
      }
    },
    [isRefreshing]
  );

  const handleTouchEnd = useCallback(async () => {
    if (startYRef.current === null) return;
    startYRef.current = null;

    if (!isPullingRef.current) return;
    isPullingRef.current = false;

    if (pullDistance >= TRIGGER_THRESHOLD) {
      if (!isOnline) {
        setPullDistance(0);
        toast.error("You're offline — couldn't refresh");
        return;
      }

      setIsRefreshing(true);
      setPullDistance(52);

      try {
        if (onRefresh) {
          await onRefresh();
        } else {
          router.refresh();
        }
        await new Promise((res) => setTimeout(res, 550));
        toast.success("Feed refreshed", { duration: 1800 });
      } catch {
        toast.error("Failed to refresh. Please try again.");
      } finally {
        setIsRefreshing(false);
        setPullDistance(0);
      }
    } else {
      setPullDistance(0);
    }
  }, [pullDistance, isOnline, onRefresh, router, toast]);

  const readyToRelease = pullDistance >= TRIGGER_THRESHOLD;

  return (
    <div
      className="relative flex-1 flex flex-col w-full"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Inline Pull-to-Refresh Indicator */}
      <div
        aria-hidden={pullDistance === 0 && !isRefreshing}
        className="w-full flex items-center justify-center overflow-hidden transition-[height,opacity] duration-200 ease-out"
        style={{
          height: `${pullDistance}px`,
          opacity: pullDistance > 8 || isRefreshing ? 1 : 0,
        }}
      >
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs text-[11px] font-medium text-slate-600">
          {isRefreshing ? (
            <>
              <Loader2 className="w-3.5 h-3.5 text-blue-600 animate-spin" />
              <span>Refreshing...</span>
            </>
          ) : (
            <>
              <ArrowDown
                className={`w-3.5 h-3.5 text-blue-600 transition-transform duration-150 ${
                  readyToRelease ? "rotate-180" : ""
                }`}
              />
              <span>{readyToRelease ? "Release to refresh" : "Pull to refresh"}</span>
            </>
          )}
        </div>
      </div>

      {children}
    </div>
  );
};
