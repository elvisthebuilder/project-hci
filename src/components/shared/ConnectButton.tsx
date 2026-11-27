"use client";

import React, { useState } from "react";
import { UserPlus, Clock, Check, UserCheck, MessageSquare, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/context/AppContext";
import Link from "next/link";

interface ConnectButtonProps {
  studentId: string;
  studentName: string;
  size?: "sm" | "md";
  className?: string;
  showChatIfConnected?: boolean;
}

export const ConnectButton: React.FC<ConnectButtonProps> = ({
  studentId,
  studentName,
  size = "md",
  className,
  showChatIfConnected = false,
}) => {
  const {
    currentUser,
    isAuthenticated,
    getConnectionStatus,
    sendConnectionRequest,
    acceptConnectionRequest,
    cancelConnectionRequest,
    connections,
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [note, setNote] = useState("");
  const [isTransitioning, setIsTransitioning] = useState(false);

  if (!isAuthenticated) {
    return (
      <Link href="/login">
        <Button size={size} variant="primary" className={className}>
          <UserPlus className="w-3.5 h-3.5" />
          <span>Connect</span>
        </Button>
      </Link>
    );
  }

  if (currentUser.id === studentId) {
    return (
      <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
        Your Profile
      </span>
    );
  }

  const status = getConnectionStatus(studentId);

  const handleSend = () => {
    setIsModalOpen(false);
    setIsTransitioning(true);
    sendConnectionRequest(studentId, note);
    setNote("");
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1800);
  };

  const handleAcceptIncoming = () => {
    setIsTransitioning(true);
    const conn = connections.find(
      (c) =>
        (c.userId === studentId && c.connectedStudentId === currentUser.id) ||
        (c.connectedStudentId === studentId && c.userId === currentUser.id)
    );
    if (conn) {
      acceptConnectionRequest(conn.id);
    }
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1800);
  };

  const handleCancel = () => {
    cancelConnectionRequest(studentId);
  };

  // Success state with fluid animation (either during transition or when connected)
  if (isTransitioning) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex items-center justify-center gap-1.5 font-medium rounded-lg shadow-sm transition-all duration-500 ease-out bg-emerald-600 text-white ring-2 ring-emerald-500/30 scale-105 animate-in zoom-in-95 ${
          size === "sm" ? "text-xs px-3 py-1.5" : "text-sm px-4 py-2"
        } ${className || ""}`}
      >
        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/40 animate-pulse">
          <Check className="w-3.5 h-3.5 text-white animate-in zoom-in-75 duration-300 stroke-[2.5]" />
        </span>
        <span className="tracking-tight font-semibold">Sent!</span>
      </button>
    );
  }

  if (status === "connected") {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          disabled
          className={`inline-flex items-center justify-center gap-1.5 font-medium rounded-lg border border-emerald-200 text-emerald-700 bg-emerald-50/80 cursor-default transition-all duration-300 ease-out ${
            size === "sm" ? "text-xs px-3 py-1.5" : "text-sm px-4 py-2"
          } ${className || ""}`}
        >
          <span className="flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-600">
            <Check className="w-3 h-3 stroke-[2.5]" />
          </span>
          <span>Connected</span>
        </button>
        {showChatIfConnected && (
          <Link href="/messages">
            <Button size={size} variant="secondary" title={`Message ${studentName}`}>
              <MessageSquare className="w-3.5 h-3.5 text-slate-600" />
            </Button>
          </Link>
        )}
      </div>
    );
  }

  if (status === "pending_sent") {
    return (
      <Button
        size={size}
        variant="outline"
        onClick={handleCancel}
        title="Click to cancel pending request"
        className={`text-slate-600 border-dashed hover:border-rose-300 hover:text-rose-600 transition-all duration-200 ${className || ""}`}
      >
        <Clock className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
        <span>Pending</span>
      </Button>
    );
  }

  if (status === "pending_received") {
    return (
      <Button
        size={size}
        variant="primary"
        onClick={handleAcceptIncoming}
        className={`bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-all duration-300 ${className || ""}`}
      >
        <UserCheck className="w-3.5 h-3.5" />
        <span>Accept Request</span>
      </Button>
    );
  }

  return (
    <>
      <Button
        size={size}
        variant="primary"
        onClick={() => setIsModalOpen(true)}
        className={`group transition-all duration-200 active:scale-95 ${className || ""}`}
      >
        <UserPlus className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
        <span>Connect</span>
      </Button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Connect with ${studentName}`}
        description="Include an optional friendly note introducing yourself or what you'd love to collaborate on."
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="connect-note" className="text-xs font-semibold text-slate-700">
                Personalized Note (Optional)
              </label>
              <span className={`text-[11px] ${note.length > 250 ? "text-amber-600 font-medium" : "text-slate-400"}`}>
                {note.length}/300
              </span>
            </div>
            <textarea
              id="connect-note"
              rows={3}
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Hi! I saw your projects on SkillBridge and would love to collaborate..."
              className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2 border-t border-slate-100">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsModalOpen(false)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSend}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Send Connection Request</span>
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
