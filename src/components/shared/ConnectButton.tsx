"use client";

import React, { useState } from "react";
import { UserPlus, Clock, Check, UserCheck, MessageSquare } from "lucide-react";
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
    sendConnectionRequest(studentId, note);
    setIsModalOpen(false);
    setNote("");
  };

  const handleAcceptIncoming = () => {
    const conn = connections.find(
      (c) =>
        (c.userId === studentId && c.connectedStudentId === currentUser.id) ||
        (c.connectedStudentId === studentId && c.userId === currentUser.id)
    );
    if (conn) {
      acceptConnectionRequest(conn.id);
    }
  };

  const handleCancel = () => {
    cancelConnectionRequest(studentId);
  };

  if (status === "connected") {
    return (
      <div className="inline-flex items-center gap-1.5">
        <Button
          size={size}
          variant="outline"
          className={`border-emerald-200 text-emerald-700 bg-emerald-50/60 hover:bg-emerald-100/60 cursor-default ${className || ""}`}
        >
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>Connected</span>
        </Button>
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
        className={`text-slate-600 border-dashed hover:border-rose-300 hover:text-rose-600 ${className || ""}`}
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
        className={`bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs ${className || ""}`}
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
        className={className}
      >
        <UserPlus className="w-3.5 h-3.5" />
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
            <label className="text-xs font-semibold text-slate-700">
              Personalized Note (Optional)
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Hi! I saw your projects on SkillBridge and would love to collaborate..."
              className="w-full text-sm p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-blue-600"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
            <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSend}>
              Send Connection Request
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
