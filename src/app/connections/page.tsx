"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConnectButton } from "@/components/shared/ConnectButton";
import {
  Users,
  UserPlus,
  UserCheck,
  Clock,
  Check,
  X,
  MessageSquare,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function ConnectionsPage() {
  const {
    currentUser,
    students,
    connections,
    acceptConnectionRequest,
    declineConnectionRequest,
    cancelConnectionRequest,
    getConnectionStatus,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"connections" | "incoming" | "outgoing" | "suggested">("connections");
  const [declinedToast, setDeclinedToast] = useState<{ id: string; studentName: string } | null>(null);

  // Filter connections
  const acceptedConnections = connections.filter((c) => c.status === "accepted");

  const incomingRequests = connections.filter(
    (c) => c.status === "pending" && c.connectedStudentId === currentUser.id
  );

  const outgoingRequests = connections.filter(
    (c) => c.status === "pending" && c.userId === currentUser.id
  );

  // Suggested students (students who aren't currently connected or requested)
  const suggestedStudents = students.filter((s) => {
    if (s.id === currentUser.id) return false;
    const status = getConnectionStatus(s.id);
    return status === "not_connected";
  });

  return (
    <AppShell>
      <div className="flex flex-col gap-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                My Student Network
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Manage your academic collaborators, respond to connection invites, and discover new peers with complementary abilities at GCTU.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="default" size="md">
              <span>{acceptedConnections.length} Active Connections</span>
            </Badge>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-px">
          <button
            onClick={() => setActiveTab("connections")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === "connections"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>Connected Students</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.2 rounded-full">
              {acceptedConnections.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("incoming")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === "incoming"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>Incoming Requests</span>
            {incomingRequests.length > 0 && (
              <span className="text-xs bg-blue-600 text-white font-bold px-2 py-0.2 rounded-full">
                {incomingRequests.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("outgoing")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === "outgoing"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>Sent Requests</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.2 rounded-full">
              {outgoingRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("suggested")}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
              activeTab === "suggested"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Suggested Peers</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.2 rounded-full">
              {suggestedStudents.length}
            </span>
          </button>
        </div>

        {/* Tab Content: Connected Students */}
        {activeTab === "connections" && (
          <div>
            {acceptedConnections.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {acceptedConnections.map((conn) => {
                  const partnerId =
                    conn.userId === currentUser.id
                      ? conn.connectedStudentId
                      : conn.userId;
                  const partner = students.find((s) => s.id === partnerId);
                  if (!partner) return null;

                  return (
                    <Card key={conn.id} className="p-4 flex flex-col justify-between">
                      <div className="flex items-start gap-3">
                        <Link href={`/students/${partner.id}`}>
                          <Avatar
                            src={partner.avatarUrl}
                            alt={partner.fullName}
                            size="md"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/students/${partner.id}`}
                            className="font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-600 truncate block"
                          >
                            {partner.fullName}
                          </Link>
                          <span className="text-xs text-slate-500 block truncate">
                            {partner.programme} • {partner.academicLevel}
                          </span>
                          <span className="text-[11px] text-slate-400 block mt-0.5">
                            Connected {conn.createdAt}
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link href={`/students/${partner.id}`}>
                          <Button size="sm" variant="ghost">
                            Profile
                          </Button>
                        </Link>
                        <Link href={`/messages`}>
                          <Button size="sm" variant="secondary">
                            <MessageSquare className="w-3.5 h-3.5 mr-1 text-slate-600" />
                            <span>Message</span>
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={<Users className="w-6 h-6" />}
                title="No connections yet"
                description="Explore student profiles and send connection requests to grow your network at GCTU."
                action={
                  <Button variant="primary" size="sm" onClick={() => setActiveTab("suggested")}>
                    Find Students to Connect
                  </Button>
                }
              />
            )}
          </div>
        )}

        {/* Tab Content: Incoming Requests */}
        {activeTab === "incoming" && (
          <div>
            {declinedToast && (
              <div className="mb-4 p-3.5 bg-slate-900 text-white rounded-xl shadow-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-200">
                <span className="text-xs sm:text-sm font-medium">
                  Ignored request from <strong>{declinedToast.studentName}</strong>.
                </span>
                <button
                  onClick={() => {
                    acceptConnectionRequest(declinedToast.id);
                    setDeclinedToast(null);
                  }}
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 underline ml-3 shrink-0"
                >
                  Undo Action
                </button>
              </div>
            )}
            {incomingRequests.length > 0 ? (
              <div className="flex flex-col gap-3">
                {incomingRequests.map((req) => {
                  const sender = students.find((s) => s.id === req.userId);
                  if (!sender) return null;

                  return (
                    <Card key={req.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <Link href={`/students/${sender.id}`}>
                          <Avatar
                            src={sender.avatarUrl}
                            alt={sender.fullName}
                            size="lg"
                          />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            href={`/students/${sender.id}`}
                            className="font-bold text-slate-900 text-sm hover:text-blue-600 block truncate"
                          >
                            {sender.fullName}
                          </Link>
                          <span className="text-xs text-slate-500 block truncate">
                            {sender.programme} • {sender.academicLevel}
                          </span>
                          {req.note && (
                            <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 mt-2 italic max-w-xl">
                              "{req.note}"
                            </p>
                          )}
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            Received {req.createdAt}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            declineConnectionRequest(req.id);
                            setDeclinedToast({ id: req.id, studentName: sender.fullName });
                            setTimeout(() => setDeclinedToast(null), 6000);
                          }}
                          className="text-slate-600 hover:text-rose-600 hover:border-rose-300"
                        >
                          <X className="w-3.5 h-3.5 mr-1 text-slate-400" />
                          <span>Ignore</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => acceptConnectionRequest(req.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                          <Check className="w-3.5 h-3.5 mr-1" />
                          <span>Accept</span>
                        </Button>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={<UserCheck className="w-6 h-6" />}
                title="No incoming requests"
                description="When other students ask to connect with you, their invitations will appear right here."
              />
            )}
          </div>
        )}

        {/* Tab Content: Outgoing Requests */}
        {activeTab === "outgoing" && (
          <div>
            {outgoingRequests.length > 0 ? (
              <div className="flex flex-col gap-3">
                {outgoingRequests.map((req) => {
                  const target = students.find((s) => s.id === req.connectedStudentId);
                  if (!target) return null;

                  return (
                    <Card key={req.id} className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <Link href={`/students/${target.id}`}>
                          <Avatar
                            src={target.avatarUrl}
                            alt={target.fullName}
                            size="md"
                          />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            href={`/students/${target.id}`}
                            className="font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-600 block truncate"
                          >
                            {target.fullName}
                          </Link>
                          <span className="text-xs text-slate-500 block truncate">
                            {target.programme} • {target.academicLevel}
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            Sent {req.createdAt}
                          </span>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => cancelConnectionRequest(target.id)}
                        className="text-xs text-rose-600 hover:bg-rose-50 border-rose-200"
                      >
                        Cancel Request
                      </Button>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={<Clock className="w-6 h-6" />}
                title="No outgoing requests"
                description="You haven't sent any pending connection requests."
              />
            )}
          </div>
        )}

        {/* Tab Content: Suggested Peers */}
        {activeTab === "suggested" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestedStudents.map((student) => (
              <Card key={student.id} className="p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3">
                    <Avatar
                      src={student.avatarUrl}
                      alt={student.fullName}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/students/${student.id}`}
                        className="font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-600 block truncate"
                      >
                        {student.fullName}
                      </Link>
                      <span className="text-xs text-slate-500 block truncate">
                        {student.programme}
                      </span>
                      <span className="text-[10px] text-blue-600 font-semibold block mt-0.5">
                        {student.availability}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mt-3 line-clamp-2">
                    {student.bio}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/students/${student.id}`}
                    className="text-xs text-slate-500 hover:text-slate-800 font-medium"
                  >
                    View Details
                  </Link>
                  <ConnectButton
                    studentId={student.id}
                    studentName={student.fullName}
                    size="sm"
                  />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
