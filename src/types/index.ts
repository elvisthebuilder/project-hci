export type University = {
  id: string;
  name: string;
  shortName: string;
  location: string;
  logoUrl?: string;
  campus: string;
  isActive: boolean;
};

export type SkillCategory =
  | "Software Engineering"
  | "UI/UX & Product Design"
  | "Data Science & AI"
  | "Mobile App Development"
  | "Cybersecurity & Networks"
  | "Cloud & DevOps"
  | "Content, Media & Branding"
  | "Hardware & Embedded Systems";

export type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type UserSkill = {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
  endorsementsCount: number;
  verified?: boolean;
};

export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  linkUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  tags: string[];
};

export type StudentProfile = {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string;
  headline: string;
  bio: string;
  universityId: string;
  universityName: string;
  faculty: string;
  programme: string;
  academicLevel: "Level 100" | "Level 200" | "Level 300" | "Level 400";
  graduationYear: number;
  availability: "Available for collaboration" | "Available for gigs" | "Open to hackathons" | "Busy with coursework" | "Open to Mentor & Peer Tutoring";
  skills: UserSkill[];
  skillsToLearn?: string[];
  isMentor?: boolean;
  interests: string[];
  portfolio: PortfolioItem[];
  previousProjects: {
    id: string;
    title: string;
    role: string;
    year: string;
    description: string;
  }[];
  location: string;
  gpaTrack?: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
    twitter?: string;
  };
  joinedDate: string;
  connectionCount: number;
  projectsCount: number;
  sbPoints: number;
};

export type ProjectTeamMember = {
  studentId: string;
  fullName: string;
  avatarUrl: string;
  role: string;
  programme: string;
};

export type OpenRole = {
  title: string;
  skills: string[];
  spots: number;
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  category: string;
  coverImage: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  ownerProgramme: string;
  universityName: string;
  status: "Recruiting Collaborators" | "Active Development" | "Beta Prototype" | "Completed";
  requiredSkills: string[];
  openRoles: OpenRole[];
  currentTeam: ProjectTeamMember[];
  collaborationAvailability: string;
  interestedStudentIds: string[];
  createdAt: string;
  githubUrl?: string;
  demoUrl?: string;
  stage: string;
};

export type Opportunity = {
  id: string;
  title: string;
  type: "Paid Project" | "Freelance / Gig" | "Student Collaboration" | "Campus Initiative" | "Research Assistance";
  organization: string;
  compensation: string;
  isPaid: boolean;
  location: string;
  description: string;
  requirements: string[];
  requiredSkills: string[];
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  ownerProgramme?: string;
  deadline: string;
  applicantsCount: number;
  appliedStudentIds: string[];
  status: "Active" | "Closing Soon" | "Filled";
  createdAt: string;
};

export type ConnectionStatus = "connected" | "pending_sent" | "pending_received" | "not_connected";

export type Connection = {
  id: string;
  userId: string;
  connectedStudentId: string;
  status: "accepted" | "pending" | "declined";
  createdAt: string;
  initiatorId: string;
  note?: string;
};

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
};

export type Conversation = {
  id: string;
  participantId: string;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  type: "connection_request" | "connection_accepted" | "project_interest" | "new_message" | "opportunity_alert";
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
};
