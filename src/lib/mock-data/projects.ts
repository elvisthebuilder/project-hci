import { Project } from "@/types";

export const MOCK_PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "CampusPulse GCTU",
    tagline: "Live campus shuttle tracker, lecture hall availability, and cafeteria rush hour radar.",
    description: "A student-engineered real-time telemetry app helping over 6,000 GCTU students know exactly when campus buses depart Tesano main campus and which study halls are empty.",
    fullDescription: `
CampusPulse was born out of everyday campus friction: students waiting 45 minutes for shuttles without knowing if one is en route, or walking to Block C only to discover all seminar rooms are locked or packed.

### What We Are Building
- **GPS Shuttle Telemetry:** Lightweight GPS beacons installed on the Tesano-Abeka shuttle vans streaming coordinates via WebSockets.
- **Lecture Hall & Lab Occupancy:** Crowdsourced check-ins and schedule-synced room availability indicators.
- **Campus Noticeboard:** Verified announcements from SRC and Department executives.

### Tech Architecture
- **Frontend / Client:** Next.js PWA for desktop/web + Flutter mobile app for iOS/Android.
- **Backend:** Node.js WebSocket gateway with Redis pub/sub.
- **Database:** PostgreSQL on Supabase with PostGIS for geo-fencing.
- **Map Layer:** Mapbox GL & OpenStreetMap data for Tesano campus bounds.

### Milestones Completed
1. Campus map polygon mapped and verified with physical GPS walk.
2. Web dashboard prototype live for SRC test dispatchers.
3. Alpha testing with 3 driver handsets currently underway.
    `.trim(),
    category: "Web & Mobile Application",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-1",
    ownerName: "Kofi Mensah",
    ownerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Computer Science • Level 400",
    universityName: "Ghana Communication Technology University",
    status: "Recruiting Collaborators",
    requiredSkills: ["Flutter", "Figma", "Node.js", "PostgreSQL", "Tailwind CSS"],
    openRoles: [
      {
        title: "UI/UX Mobile Designer",
        skills: ["Figma", "Design Systems", "Prototyping"],
        spots: 1,
      },
      {
        title: "Mobile Engineer (Flutter)",
        skills: ["Flutter", "Dart", "Google Maps SDK"],
        spots: 1,
      },
      {
        title: "DevOps & Deployment",
        skills: ["Docker", "GitHub Actions", "Linux"],
        spots: 1,
      },
    ],
    currentTeam: [
      {
        studentId: "student-1",
        fullName: "Kofi Mensah",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
        role: "Project Founder & Backend Lead",
        programme: "BSc Computer Science",
      },
      {
        studentId: "student-2",
        fullName: "Akua Serwaa",
        avatarUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
        role: "Lead Product Designer",
        programme: "BSc Information Technology",
      },
    ],
    collaborationAvailability: "Seeking Flutter Dev & DevOps Engineer",
    interestedStudentIds: ["student-3", "student-9"],
    createdAt: "2 weeks ago",
    githubUrl: "https://github.com/kofi-mensah-gctu/campus-pulse",
    demoUrl: "https://campuspulse.gctu.dev",
    stage: "Beta Prototype",
  },
  {
    id: "project-2",
    title: "AgriVision AI",
    tagline: "Computer vision mobile diagnosis for cassava mosaic disease and maize blight in Ghanaian farms.",
    description: "An offline-first mobile assistant enabling peri-urban and rural farmers to photograph crop leaves and receive instant disease classification and eco-friendly treatment advice in English and Twi.",
    fullDescription: `
AgriVision AI was initiated to tackle food insecurity by bringing machine learning to the farmer's pocket without requiring continuous 4G connectivity.

### How It Works
- The farmer opens the app and snaps a photo of a sick cassava or maize leaf.
- A quantized MobileNetV3 / YOLOv8 model runs directly on the smartphone (or lightweight edge endpoint).
- The system highlights lesions, outputs confidence score, and provides actionable recommendations in Twi or English voice prompts.

### What We Need Help With
We have gathered over 4,000 labeled images from the Ministry of Food & Agriculture research station in Fumesua. We need mobile engineers to package the ONNX model into a smooth Flutter camera interface and backend engineers to maintain the online sync engine.
    `.trim(),
    category: "Machine Learning & Mobile",
    coverImage: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-4",
    ownerName: "Cynthia Boateng",
    ownerAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Data Science & Analytics • Level 300",
    universityName: "Ghana Communication Technology University",
    status: "Recruiting Collaborators",
    requiredSkills: ["Python", "PyTorch", "Flutter", "OpenCV", "FastAPI"],
    openRoles: [
      {
        title: "Flutter Mobile Developer",
        skills: ["Flutter", "Camera Plugin", "TensorFlow Lite"],
        spots: 1,
      },
      {
        title: "FastAPI Backend Developer",
        skills: ["FastAPI", "Python", "Docker"],
        spots: 1,
      },
    ],
    currentTeam: [
      {
        studentId: "student-4",
        fullName: "Cynthia Boateng",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        role: "ML Research & Lead",
        programme: "BSc Data Science",
      },
      {
        studentId: "student-10",
        fullName: "Blessing Dadzie",
        avatarUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80",
        role: "Computer Vision Specialist",
        programme: "BSc Computer Science",
      },
    ],
    collaborationAvailability: "Seeking Flutter Dev with camera integration experience",
    interestedStudentIds: ["student-3"],
    createdAt: "1 month ago",
    githubUrl: "https://github.com/cynthiab/agrivision-core",
    stage: "Active Development",
  },
  {
    id: "project-3",
    title: "PayBridge Student Escrow",
    tagline: "Cryptographic escrow system for peer student gadget trades, textbooks, and freelance milestone protection.",
    description: "Solving peer trade scams on campus WhatsApp groups. Holds student funds in a verified mutual escrow until both parties confirm gadget delivery or project completion.",
    fullDescription: `
Students frequently lose money buying secondhand laptops, phones, or paying student designers on campus without guarantees. PayBridge creates a trusted peer-to-peer verification escrow.

### Core Architecture
- Dual-signature milestone confirmation.
- Mobile money (MTN MoMo, Telecel Cash) webhook listeners via Paystack / Hubtel sandboxes.
- Strict session management and tamper-proof audit trails.
    `.trim(),
    category: "Fintech & Security",
    coverImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-6",
    ownerName: "Dzifa Foli",
    ownerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Computer Science • Level 400",
    universityName: "Ghana Communication Technology University",
    status: "Recruiting Collaborators",
    requiredSkills: ["Go (Golang)", "Next.js", "Network Security", "PostgreSQL", "Docker"],
    openRoles: [
      {
        title: "Frontend Lead (Next.js)",
        skills: ["Next.js", "TypeScript", "Tailwind CSS"],
        spots: 1,
      },
      {
        title: "Security Auditor",
        skills: ["Penetration Testing", "Network Security"],
        spots: 1,
      },
    ],
    currentTeam: [
      {
        studentId: "student-6",
        fullName: "Dzifa Foli",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
        role: "Backend & Ledger Architect",
        programme: "BSc Computer Science",
      },
      {
        studentId: "student-5",
        fullName: "Kwabena Appiah",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        role: "Security & Penetration Tester",
        programme: "BSc Information Technology",
      },
    ],
    collaborationAvailability: "Seeking Next.js Frontend Developer",
    interestedStudentIds: ["student-1"],
    createdAt: "3 weeks ago",
    stage: "Architecture & Design",
  },
  {
    id: "project-4",
    title: "EcoSort GCTU",
    tagline: "Automated smart recycling bin with ultrasonic fill telemetry and plastic sorter.",
    description: "An IoT hardware initiative targeting plastic bottle waste around GCTU food spots. Bins alert sanitation staff when 85% full and grant student loyalty points for recycling.",
    fullDescription: `
Plastic waste in tertiary institutions requires automated sorting and incentives. EcoSort combines ultrasonic sensors, an ESP32 microcontroller, and a gamified student web dashboard.
    `.trim(),
    category: "Hardware & Embedded Systems",
    coverImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-7",
    ownerName: "Michael Antwi",
    ownerAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Telecommunications Engineering • Level 300",
    universityName: "Ghana Communication Technology University",
    status: "Recruiting Collaborators",
    requiredSkills: ["Arduino / IoT", "ESP32 & C++", "Next.js", "MQTT Protocols"],
    openRoles: [
      {
        title: "Web Dashboard Developer",
        skills: ["Next.js", "Tailwind CSS", "MQTT Protocols"],
        spots: 1,
      },
    ],
    currentTeam: [
      {
        studentId: "student-7",
        fullName: "Michael Antwi",
        avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
        role: "Hardware & Sensor Specialist",
        programme: "BSc Telecomms Engineering",
      },
    ],
    collaborationAvailability: "Open for 1 Web Developer",
    interestedStudentIds: ["student-9"],
    createdAt: "1 month ago",
    stage: "Hardware Prototype Testing",
  },
  {
    id: "project-5",
    title: "UniVault Ghana",
    tagline: "Crowdsourced past examination papers, syllabus breakdowns, and lecture slide annotations.",
    description: "Centralized learning repository created by students for students, featuring course codes, past exams dating back to 2018, and community-verified solutions.",
    fullDescription: `
Finding past questions shouldn't require begging course reps on WhatsApp. UniVault categorizes every course by semester, level, and lecturer format with full-text search and dark mode reading.
    `.trim(),
    category: "Education Technology",
    coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-3",
    ownerName: "Emmanuel Osei-Bonsu",
    ownerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Software Engineering • Level 400",
    universityName: "Ghana Communication Technology University",
    status: "Active Development",
    requiredSkills: ["Flutter", "Next.js", "Firebase", "TypeScript"],
    openRoles: [
      {
        title: "Content & Verification Curators",
        skills: ["Technical Writing", "Academic Verification"],
        spots: 2,
      },
    ],
    currentTeam: [
      {
        studentId: "student-3",
        fullName: "Emmanuel Osei-Bonsu",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        role: "Mobile Lead",
        programme: "BSc Software Engineering",
      },
      {
        studentId: "student-11",
        fullName: "Portia Nyarko",
        avatarUrl: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=400&q=80",
        role: "Agile Project Manager",
        programme: "BSc Information Technology",
      },
    ],
    collaborationAvailability: "Seeking Course Coordinators & Curators",
    interestedStudentIds: [],
    createdAt: "2 months ago",
    stage: "Beta Testing",
  },
  {
    id: "project-6",
    title: "CampusSafe Alert",
    tagline: "Discreet one-tap security beacon and emergency dispatch for off-campus student hostels.",
    description: "A community safety network allowing students commuting between Tesano campus and nearby hostels to trigger instant location-tagged alerts to campus security and trusted peers.",
    fullDescription: `
Off-campus hostels around Abeka, Tesano, and Lapaz can sometimes have unlit walkways. CampusSafe enables quick panic-press broadcasting to security patrols with live battery and GPS updates.
    `.trim(),
    category: "Safety & Security",
    coverImage: "https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=1200&q=80",
    ownerId: "student-5",
    ownerName: "Kwabena Appiah",
    ownerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    ownerProgramme: "BSc Information Technology • Level 400",
    universityName: "Ghana Communication Technology University",
    status: "Recruiting Collaborators",
    requiredSkills: ["Network Security", "React", "Node.js", "WebSockets"],
    openRoles: [
      {
        title: "React Web Dashboard Developer",
        skills: ["React", "Leaflet", "Tailwind CSS"],
        spots: 1,
      },
    ],
    currentTeam: [
      {
        studentId: "student-5",
        fullName: "Kwabena Appiah",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        role: "Security & Architecture Lead",
        programme: "BSc Information Technology",
      },
    ],
    collaborationAvailability: "Open for 1 Web Frontend Developer",
    interestedStudentIds: ["student-1"],
    createdAt: "2 weeks ago",
    stage: "Requirements Specification",
  },
];
