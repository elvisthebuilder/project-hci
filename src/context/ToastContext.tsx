"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
  WifiOff,
  X,
} from "lucide-react";

export type AlertVariant = "error" | "success" | "warning" | "info";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  message: string;
  variant?: AlertVariant;
  duration?: number;
  action?: ToastAction;
}

interface ToastItem extends ToastOptions {
  id: string;
  variant: AlertVariant;
}

export interface BannerOptions {
  message: string;
  variant?: AlertVariant;
  dismissible?: boolean;
}

interface ToastContextType {
  isOnline: boolean;
  showToast: (options: ToastOptions | string) => string;
  dismissToast: (id: string) => void;
  showBanner: (options: BannerOptions | string) => void;
  clearBanner: () => void;
  toast: {
    error: (message: string, options?: Omit<ToastOptions, "message" | "variant">) => string;
    success: (message: string, options?: Omit<ToastOptions, "message" | "variant">) => string;
    warning: (message: string, options?: Omit<ToastOptions, "message" | "variant">) => string;
    info: (message: string, options?: Omit<ToastOptions, "message" | "variant">) => string;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const VARIANT_STYLES: Record<
  AlertVariant,
  {
    banner: string;
    toastIcon: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  error: {
    banner: "bg-rose-600 text-white border-b border-rose-700",
    toastIcon: "text-rose-400",
    Icon: AlertCircle,
  },
  warning: {
    banner: "bg-amber-500 text-slate-950 border-b border-amber-600",
    toastIcon: "text-amber-400",
    Icon: AlertTriangle,
  },
  success: {
    banner: "bg-emerald-600 text-white border-b border-emerald-700",
    toastIcon: "text-emerald-400",
    Icon: CheckCircle2,
  },
  info: {
    banner: "bg-blue-600 text-white border-b border-blue-700",
    toastIcon: "text-blue-400",
    Icon: Info,
  },
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [banner, setBanner] = useState<BannerOptions | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const wasOfflineRef = useRef<boolean>(false);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions | string): string => {
      const normalized: ToastOptions =
        typeof options === "string" ? { message: options } : options;
      const variant: AlertVariant = normalized.variant ?? "info";
      const duration =
        normalized.duration ?? (variant === "error" ? 5000 : 3000);
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setToasts((prev) => [...prev.slice(-3), { ...normalized, id, variant }]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismissToast]
  );

  const showBanner = useCallback((options: BannerOptions | string) => {
    const normalized: BannerOptions =
      typeof options === "string" ? { message: options } : options;
    setBanner({
      variant: "error",
      dismissible: true,
      ...normalized,
    });
  }, []);

  const clearBanner = useCallback(() => {
    setBanner(null);
  }, []);

  // Monitor browser online/offline status
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncInitial = () => {
      const online = navigator.onLine;
      setIsOnline(online);
      wasOfflineRef.current = !online;
    };
    syncInitial();

    const handleOffline = () => {
      wasOfflineRef.current = true;
      setIsOnline(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      if (wasOfflineRef.current) {
        wasOfflineRef.current = false;
        showToast({
          message: "Back online",
          variant: "success",
          duration: 2500,
        });
      }
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, [showToast]);

  // Clean up any pending toast timers on unmount
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const toast = {
    error: (message: string, opts?: Omit<ToastOptions, "message" | "variant">) =>
      showToast({ ...opts, message, variant: "error" }),
    success: (message: string, opts?: Omit<ToastOptions, "message" | "variant">) =>
      showToast({ ...opts, message, variant: "success" }),
    warning: (message: string, opts?: Omit<ToastOptions, "message" | "variant">) =>
      showToast({ ...opts, message, variant: "warning" }),
    info: (message: string, opts?: Omit<ToastOptions, "message" | "variant">) =>
      showToast({ ...opts, message, variant: "info" }),
  };

  const activeBanner: (BannerOptions & { isOffline?: boolean }) | null = !isOnline
    ? {
        message: "No internet connection — you are currently offline.",
        variant: "error",
        dismissible: false,
        isOffline: true,
      }
    : banner;

  return (
    <ToastContext.Provider
      value={{
        isOnline,
        showToast,
        dismissToast,
        showBanner,
        clearBanner,
        toast,
      }}
    >
      {/* Inline Top Status / Error Banner — sits above the SkillBridge header and shifts content down */}
      {activeBanner && (
        <div
          role="alert"
          aria-live="assertive"
          className={`w-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
            VARIANT_STYLES[activeBanner.variant ?? "error"].banner
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 relative pr-6">
            {activeBanner.isOffline ? (
              <WifiOff className="w-4 h-4 shrink-0" />
            ) : (
              (() => {
                const BannerIcon =
                  VARIANT_STYLES[activeBanner.variant ?? "error"].Icon;
                return <BannerIcon className="w-4 h-4 shrink-0" />;
              })()
            )}
            <span className="text-center leading-snug">
              {activeBanner.message}
            </span>
            {activeBanner.dismissible && (
              <button
                type="button"
                onClick={clearBanner}
                aria-label="Dismiss alert"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-black/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {children}

      {/* Floating Global Toast Viewport */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 w-full max-w-md px-4 pointer-events-none"
        >
          {toasts.map((item) => {
            const { toastIcon, Icon } = VARIANT_STYLES[item.variant];
            return (
              <div
                key={item.id}
                role="status"
                className="pointer-events-auto bg-neutral-900 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-xl border border-neutral-800 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3 duration-200 max-w-full"
              >
                <Icon className={`w-4 h-4 shrink-0 ${toastIcon}`} />
                <span className="truncate">{item.message}</span>
                {item.action && (
                  <button
                    type="button"
                    onClick={() => {
                      item.action?.onClick();
                      dismissToast(item.id);
                    }}
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 underline shrink-0 ml-1"
                  >
                    {item.action.label}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  aria-label="Dismiss notification"
                  className="text-neutral-400 hover:text-white transition-colors shrink-0 ml-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
