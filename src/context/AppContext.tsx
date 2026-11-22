"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  StudentProfile,
  Project,
  Opportunity,
  Connection,
  Message,
  Notification,
  ConnectionStatus,
} from "@/types";
import { MOCK_STUDENTS } from "@/lib/mock-data/students";
import { MOCK_PROJECTS } from "@/lib/mock-data/projects";
import { MOCK_OPPORTUNITIES } from "@/lib/mock-data/opportunities";
import { INITIAL_CONNECTIONS } from "@/lib/mock-data/connections";
import { INITIAL_MESSAGES } from "@/lib/mock-data/messages";

interface AppContextType {
  currentUser: StudentProfile;
  isAuthenticated: boolean;
  students: StudentProfile[];
  projects: Project[];
  opportunities: Opportunity[];
  connections: Connection[];
  messages: Message[];
  notifications: Notification[];

  // Connection actions
  sendConnectionRequest: (targetStudentId: string, note?: string) => void;
  acceptConnectionRequest: (connectionId: string) => void;
  declineConnectionRequest: (connectionId: string) => void;
  cancelConnectionRequest: (targetStudentId: string) => void;
  getConnectionStatus: (targetStudentId: string) => ConnectionStatus;

  // Project actions
  createProject: (newProject: Omit<Project, "id" | "ownerId" | "ownerName" | "ownerAvatar" | "ownerProgramme" | "universityName" | "createdAt" | "interestedStudentIds" | "currentTeam">) => Project;
  expressProjectInterest: (projectId: string) => void;

  // Opportunity actions
  applyToOpportunity: (opportunityId: string) => void;

  // Messaging actions
  sendMessage: (receiverId: string, content: string) => void;

  // Profile actions
  updateCurrentUserProfile: (data: Partial<StudentProfile>) => void;

  // Auth & Switcher
  switchUser: (studentId: string) => void;
  login: (email: string) => boolean;
  logout: () => void;
  register: (data: { fullName: string; email: string; programme: string; academicLevel: any }) => void;
  
  // Notification actions
  markNotificationAsRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<StudentProfile[]>(MOCK_STUDENTS);
  const [currentUser, setCurrentUser] = useState<StudentProfile>(MOCK_STUDENTS[0]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(MOCK_OPPORTUNITIES);
  const [connections, setConnections] = useState<Connection[]>(INITIAL_CONNECTIONS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "notif-1",
      title: "New Connection Request",
      description: "Cynthia Boateng wants to connect regarding your Past Questions Portal.",
      type: "connection_request",
      timestamp: "Yesterday",
      isRead: false,
      actionUrl: "/connections",
    },
    {
      id: "notif-2",
      title: "Project Interest",
      description: "Emmanuel Osei-Bonsu expressed interest in CampusPulse GCTU.",
      type: "project_interest",
      timestamp: "2 days ago",
      isRead: false,
      actionUrl: "/projects/project-1",
    },
    {
      id: "notif-3",
      title: "New Opportunity Alert",
      description: "GCTU SRC posted a new UI/UX Designer role.",
      type: "opportunity_alert",
      timestamp: "3 days ago",
      isRead: true,
      actionUrl: "/opportunities/opp-2",
    },
  ]);

  // Load from localStorage on client mount if available
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("skillbridge_user");
      const savedAuth = localStorage.getItem("skillbridge_auth");
      const savedConn = localStorage.getItem("skillbridge_connections");
      const savedProjects = localStorage.getItem("skillbridge_projects");
      const savedMessages = localStorage.getItem("skillbridge_messages");
      const savedOpps = localStorage.getItem("skillbridge_opps");

      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      if (savedAuth !== null) setIsAuthenticated(savedAuth === "true");
      if (savedConn) setConnections(JSON.parse(savedConn));
      if (savedProjects) setProjects(JSON.parse(savedProjects));
      if (savedMessages) setMessages(JSON.parse(savedMessages));
      if (savedOpps) setOpportunities(JSON.parse(savedOpps));
    } catch {
      // Local storage unavailable or SSR fallback
    }
  }, []);

  // Sync state changes to localStorage
  const syncStorage = (key: string, data: any) => {
    try {
      localStorage.setItem(key, typeof data === "string" ? data : JSON.stringify(data));
    } catch {
      // Storage quota or SSR ignore
    }
  };

  const getConnectionStatus = (targetStudentId: string): ConnectionStatus => {
    if (targetStudentId === currentUser.id) return "not_connected";
    const conn = connections.find(
      (c) =>
        (c.userId === currentUser.id && c.connectedStudentId === targetStudentId) ||
        (c.userId === targetStudentId && c.connectedStudentId === currentUser.id)
    );
    if (!conn) return "not_connected";
    if (conn.status === "accepted") return "connected";
    if (conn.status === "pending") {
      return conn.initiatorId === currentUser.id ? "pending_sent" : "pending_received";
    }
    return "not_connected";
  };

  const sendConnectionRequest = (targetStudentId: string, note?: string) => {
    const existing = connections.find(
      (c) =>
        (c.userId === currentUser.id && c.connectedStudentId === targetStudentId) ||
        (c.userId === targetStudentId && c.connectedStudentId === currentUser.id)
    );

    if (existing) {
      if (existing.status === "pending" && existing.initiatorId !== currentUser.id) {
        // If they had already sent to us, accepting completes it
        acceptConnectionRequest(existing.id);
        return;
      }
      return;
    }

    const newConn: Connection = {
      id: `conn-${Date.now()}`,
      userId: currentUser.id,
      connectedStudentId: targetStudentId,
      status: "pending",
      createdAt: "Just now",
      initiatorId: currentUser.id,
      note: note || "Hi, I'd like to connect on SkillBridge!",
    };

    const updated = [newConn, ...connections];
    setConnections(updated);
    syncStorage("skillbridge_connections", updated);

    // Target student notification
    const targetStudent = students.find((s) => s.id === targetStudentId);
    if (targetStudent) {
      const newNotif: Notification = {
        id: `notif-${Date.now()}`,
        title: "Connection Request Sent",
        description: `You sent a connection request to ${targetStudent.fullName}.`,
        type: "connection_request",
        timestamp: "Just now",
        isRead: false,
        actionUrl: `/students/${targetStudentId}`,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  const acceptConnectionRequest = (connectionId: string) => {
    const updated = connections.map((c) =>
      c.id === connectionId ? { ...c, status: "accepted" as const } : c
    );
    setConnections(updated);
    syncStorage("skillbridge_connections", updated);

    const conn = connections.find((c) => c.id === connectionId);
    if (conn) {
      const otherId = conn.userId === currentUser.id ? conn.connectedStudentId : conn.userId;
      const otherStudent = students.find((s) => s.id === otherId);
      if (otherStudent) {
        setNotifications((prev) => [
          {
            id: `notif-${Date.now()}`,
            title: "Connection Connected",
            description: `You are now connected with ${otherStudent.fullName}!`,
            type: "connection_accepted",
            timestamp: "Just now",
            isRead: false,
            actionUrl: `/students/${otherId}`,
          },
          ...prev,
        ]);
      }
    }
  };

  const declineConnectionRequest = (connectionId: string) => {
    const updated = connections.filter((c) => c.id !== connectionId);
    setConnections(updated);
    syncStorage("skillbridge_connections", updated);
  };

  const cancelConnectionRequest = (targetStudentId: string) => {
    const updated = connections.filter(
      (c) =>
        !(
          (c.userId === currentUser.id && c.connectedStudentId === targetStudentId) ||
          (c.userId === targetStudentId && c.connectedStudentId === currentUser.id)
        )
    );
    setConnections(updated);
    syncStorage("skillbridge_connections", updated);
  };

  const createProject = (
    newProjectData: Omit<
      Project,
      "id" | "ownerId" | "ownerName" | "ownerAvatar" | "ownerProgramme" | "universityName" | "createdAt" | "interestedStudentIds" | "currentTeam"
    >
  ): Project => {
    const created: Project = {
      ...newProjectData,
      id: `project-${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.fullName,
      ownerAvatar: currentUser.avatarUrl,
      ownerProgramme: `${currentUser.programme} • ${currentUser.academicLevel}`,
      universityName: currentUser.universityName,
      createdAt: "Just now",
      interestedStudentIds: [],
      currentTeam: [
        {
          studentId: currentUser.id,
          fullName: currentUser.fullName,
          avatarUrl: currentUser.avatarUrl,
          role: "Project Lead",
          programme: currentUser.programme,
        },
      ],
    };

    const updated = [created, ...projects];
    setProjects(updated);
    syncStorage("skillbridge_projects", updated);

    // Update current user project count
    const updatedUser = { ...currentUser, projectsCount: currentUser.projectsCount + 1 };
    setCurrentUser(updatedUser);
    syncStorage("skillbridge_user", updatedUser);

    return created;
  };

  const expressProjectInterest = (projectId: string) => {
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        const alreadyInterested = p.interestedStudentIds.includes(currentUser.id);
        const nextIds = alreadyInterested
          ? p.interestedStudentIds.filter((id) => id !== currentUser.id)
          : [...p.interestedStudentIds, currentUser.id];
        return { ...p, interestedStudentIds: nextIds };
      }
      return p;
    });

    setProjects(updated);
    syncStorage("skillbridge_projects", updated);
  };

  const applyToOpportunity = (opportunityId: string) => {
    const updated = opportunities.map((opp) => {
      if (opp.id === opportunityId) {
        const alreadyApplied = opp.appliedStudentIds.includes(currentUser.id);
        const nextIds = alreadyApplied
          ? opp.appliedStudentIds.filter((id) => id !== currentUser.id)
          : [...opp.appliedStudentIds, currentUser.id];
        const nextCount = alreadyApplied ? opp.applicantsCount - 1 : opp.applicantsCount + 1;
        return { ...opp, appliedStudentIds: nextIds, applicantsCount: nextCount };
      }
      return opp;
    });

    setOpportunities(updated);
    syncStorage("skillbridge_opps", updated);
  };

  const sendMessage = (receiverId: string, content: string) => {
    if (!content.trim()) return;

    const convId = `conv-${receiverId}`;
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: convId,
      senderId: currentUser.id,
      receiverId: receiverId,
      content: content.trim(),
      timestamp: "Just now",
      isRead: true,
    };

    const updated = [...messages, newMsg];
    setMessages(updated);
    syncStorage("skillbridge_messages", updated);
  };

  const updateCurrentUserProfile = (data: Partial<StudentProfile>) => {
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    syncStorage("skillbridge_user", updated);

    // Also update in students array
    const updatedStudents = students.map((s) => (s.id === currentUser.id ? updated : s));
    setStudents(updatedStudents);
  };

  const switchUser = (studentId: string) => {
    const target = students.find((s) => s.id === studentId);
    if (target) {
      setCurrentUser(target);
      setIsAuthenticated(true);
      syncStorage("skillbridge_user", target);
      syncStorage("skillbridge_auth", "true");
    }
  };

  const login = (email: string) => {
    const found = students.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      setIsAuthenticated(true);
      syncStorage("skillbridge_user", found);
      syncStorage("skillbridge_auth", "true");
      return true;
    }
    // Fallback to default user
    setIsAuthenticated(true);
    syncStorage("skillbridge_auth", "true");
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    syncStorage("skillbridge_auth", "false");
  };

  const register = (data: {
    fullName: string;
    email: string;
    programme: string;
    academicLevel: any;
  }) => {
    const newUser: StudentProfile = {
      id: `student-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80`,
      headline: `${data.academicLevel} ${data.programme} Student at GCTU`,
      bio: "Passionate university student eager to collaborate, share skills, and build impact-driven projects.",
      universityId: "gctu",
      universityName: "Ghana Communication Technology University",
      faculty: "Faculty of Computing and Information Systems",
      programme: data.programme,
      academicLevel: data.academicLevel,
      graduationYear: 2027,
      availability: "Available for collaboration",
      skills: [
        {
          id: `sk-${Date.now()}-1`,
          name: "JavaScript",
          category: "Software Engineering",
          proficiency: "Intermediate",
          endorsementsCount: 1,
        },
        {
          id: `sk-${Date.now()}-2`,
          name: "Problem Solving",
          category: "Software Engineering",
          proficiency: "Intermediate",
          endorsementsCount: 2,
        },
      ],
      interests: ["Collaborative Projects", "Student Networking", "Tech Events"],
      portfolio: [],
      previousProjects: [],
      location: "Tesano Campus, Accra",
      socialLinks: {},
      joinedDate: "November 2026",
      connectionCount: 0,
      projectsCount: 0,
      sbPoints: 120,
    };

    setStudents([newUser, ...students]);
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    syncStorage("skillbridge_user", newUser);
    syncStorage("skillbridge_auth", "true");
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        students,
        projects,
        opportunities,
        connections,
        messages,
        notifications,
        sendConnectionRequest,
        acceptConnectionRequest,
        declineConnectionRequest,
        cancelConnectionRequest,
        getConnectionStatus,
        createProject,
        expressProjectInterest,
        applyToOpportunity,
        sendMessage,
        updateCurrentUserProfile,
        switchUser,
        login,
        logout,
        register,
        markNotificationAsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
