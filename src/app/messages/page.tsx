"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  MessageSquare,
  Search,
  Send,
  User,
  CheckCheck,
  Sparkles,
  Phone,
  Video,
  Info,
} from "lucide-react";

export default function MessagesPage() {
  const { currentUser, students, messages, sendMessage } = useApp();

  const [activePartnerId, setActivePartnerId] = useState<string>("student-2");
  const [inputText, setInputText] = useState("");
  const [searchPartner, setSearchPartner] = useState("");

  // Get list of partners with whom we have conversation
  const conversationPartners = useMemo(() => {
    // Collect all partner IDs from messages
    const partnerIds = new Set<string>();
    messages.forEach((m) => {
      if (m.senderId === currentUser.id) partnerIds.add(m.receiverId);
      if (m.receiverId === currentUser.id) partnerIds.add(m.senderId);
    });

    // Make sure student-2 and student-3 are present if list is empty
    if (partnerIds.size === 0) {
      partnerIds.add("student-2");
      partnerIds.add("student-3");
    }

    const partnerList = Array.from(partnerIds)
      .map((id) => students.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => s !== undefined && s.id !== currentUser.id);

    if (searchPartner.trim()) {
      return partnerList.filter((p) =>
        p.fullName.toLowerCase().includes(searchPartner.toLowerCase())
      );
    }

    return partnerList;
  }, [messages, currentUser, students, searchPartner]);

  // Current active partner
  const activePartner =
    students.find((s) => s.id === activePartnerId) || conversationPartners[0] || students[1];

  // Messages between current user and active partner
  const threadMessages = useMemo(() => {
    return messages.filter(
      (m) =>
        (m.senderId === currentUser.id && m.receiverId === activePartner?.id) ||
        (m.senderId === activePartner?.id && m.receiverId === currentUser.id)
    );
  }, [messages, currentUser, activePartner]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activePartner) return;
    sendMessage(activePartner.id, inputText);
    setInputText("");
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
              Messages
            </h1>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Simulated Student Chat
          </span>
        </div>

        {/* Messaging Layout (Split screen) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[620px] max-h-[720px]">
          {/* Conversation List Sidebar (Col 4) */}
          <div className="md:col-span-4 border-r border-slate-200 flex flex-col bg-slate-50/50">
            {/* Search */}
            <div className="p-3.5 border-b border-slate-200/80 bg-white">
              <Input
                placeholder="Search conversations..."
                value={searchPartner}
                onChange={(e) => setSearchPartner(e.target.value)}
                icon={<Search className="w-3.5 h-3.5" />}
                className="h-9 text-xs"
              />
            </div>

            {/* Conversation Partners */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {conversationPartners.map((partner) => {
                const isSelected = activePartner?.id === partner.id;

                // Find last message
                const lastMsg = messages
                  .filter(
                    (m) =>
                      (m.senderId === currentUser.id && m.receiverId === partner.id) ||
                      (m.senderId === partner.id && m.receiverId === currentUser.id)
                  )
                  .slice(-1)[0];

                return (
                  <button
                    key={partner.id}
                    onClick={() => setActivePartnerId(partner.id)}
                    className={`w-full p-3.5 flex items-start gap-3 text-left transition-colors ${
                      isSelected
                        ? "bg-blue-50/70 border-l-3 border-blue-600"
                        : "hover:bg-slate-100/60"
                    }`}
                  >
                    <Avatar
                      src={partner.avatarUrl}
                      alt={partner.fullName}
                      size="md"
                      status="online"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="font-bold text-xs text-slate-900 truncate">
                          {partner.fullName}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {lastMsg ? lastMsg.timestamp.split(",")[0] : "Recently"}
                        </span>
                      </div>
                      <span className="text-[11px] text-blue-600 font-medium block truncate">
                        {partner.programme.replace("BSc ", "")}
                      </span>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {lastMsg ? lastMsg.content : "Start a conversation..."}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Conversation Chat Window (Col 8) */}
          <div className="md:col-span-8 flex flex-col h-full bg-white">
            {activePartner ? (
              <>
                {/* Chat Top Bar */}
                <div className="p-4 border-b border-slate-200/80 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3 min-w-0">
                    <Link href={`/students/${activePartner.id}`}>
                      <Avatar
                        src={activePartner.avatarUrl}
                        alt={activePartner.fullName}
                        size="md"
                        status="online"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        href={`/students/${activePartner.id}`}
                        className="font-bold text-sm text-slate-900 hover:text-blue-600 truncate block"
                      >
                        {activePartner.fullName}
                      </Link>
                      <span className="text-[11px] text-emerald-600 font-semibold block">
                        Online • {activePartner.availability}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400">
                    <Link href={`/students/${activePartner.id}`}>
                      <Button variant="ghost" size="sm" className="text-xs">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Messages Stream */}
                <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/40">
                  <div className="text-center my-2">
                    <span className="text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 px-3 py-1 rounded-full uppercase tracking-wider">
                      Conversation with {activePartner.fullName}
                    </span>
                  </div>

                  {threadMessages.map((msg) => {
                    const isMe = msg.senderId === currentUser.id;
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                            isMe
                              ? "bg-blue-600 text-white rounded-br-xs"
                              : "bg-white text-slate-800 border border-slate-200 rounded-bl-xs"
                          }`}
                        >
                          {msg.content}
                        </div>
                        <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400 px-1">
                          <span>{msg.timestamp}</span>
                          {isMe && <CheckCheck className="w-3 h-3 text-blue-500" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Message Input Box */}
                <form
                  onSubmit={handleSend}
                  className="p-3.5 border-t border-slate-200/90 bg-white flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={`Message ${activePartner.fullName.split(" ")[0]}...`}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 focus:bg-white transition-all"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={!inputText.trim()}
                    className="rounded-xl px-4"
                  >
                    <Send className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">Send</span>
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
                Select a conversation on the left to start messaging.
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
