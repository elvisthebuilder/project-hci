# SkillBridge — GCTU Student Skill Discovery & Collaboration Platform

**SkillBridge** is a modern, high-fidelity web platform prototype designed for **Ghana Communication Technology University (GCTU)** to connect students based on their technical skills, creative talents, and collaboration interests.

---

## 🌟 Vision & Value Proposition

> **"Discover talent. Connect. Collaborate. Grow."**

SkillBridge addresses core university networking challenges:
- **Discover Hidden Talent:** Students can search peers by verified technical skills (Next.js, Flutter, Figma, Machine Learning, IoT), faculty, programme, and availability.
- **Form Impactful Project Teams:** Students post collaborative project initiatives with specific open roles.
- **Skill Monetization & Gigs:** Student founders and campus units post paid projects, stipends, and research roles.
- **Multi-University Architecture:** Modeled for GCTU with parameterized institutional attributes ready for nationwide tertiary expansion (KNUST, UG, Ashesi).

---

## 🚀 Getting Started

The project is built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, and **pnpm**.

### 1. Install dependencies
```bash
pnpm install
```

### 2. Start the Development Server
```bash
pnpm dev
# Or run production build
pnpm build
pnpm start
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧭 Platform Journey & Key Routes

| Route | View | Key Interactive Capabilities |
| :--- | :--- | :--- |
| `/` | **Public Landing Page** | Hero, GCTU trust badges, featured skills, talent preview, projects, opportunities preview, workflow. |
| `/discover` | **Student Discovery** | Multi-faceted search by name/skill, category filters, programme filter, level filter, university selector. |
| `/students/[id]` | **Student Profile** | Public portfolio, verified skills, proficiencies, endorsements, academic track, interactive Connect & Message actions. |
| `/projects` | **Collaborative Projects** | Project listings, required skills, open spots, and interactive **"Create Project"** modal. |
| `/projects/[id]` | **Project Detail** | Architecture breakdown, team members, open roles, and interactive **"Join / Express Interest"** modal. |
| `/opportunities` | **Opportunities & Gigs** | Paid milestones, campus initiatives, research stipends, and **"Apply"** simulation modal. |
| `/opportunities/[id]` | **Opportunity Detail** | Requirements, owner info, deadline, and application pitch submission. |
| `/connections` | **Student Network** | Active connections, incoming request management (Accept/Decline), outgoing requests, and suggested peers. |
| `/messages` | **Student Messaging** | Real-time simulated chat with conversation list, search, thread history, and instant reply simulations. |
| `/dashboard` | **Student Overview** | Welcome pulse, profile strength meter, network analytics, recommended projects & opportunities. |
| `/profile` | **Profile Management** | Edit name, bio, programme, level, skills, and interests with live state persistence. |
| `/login` & `/register` | **Authentication** | Realistic sign-in/registration with a **1-click Persona Switcher** for stakeholder demonstrations. |
| `/about` | **About SkillBridge** | Institutional context, software engineering project vision, and multi-university architecture. |

---

## 🎭 Persona Switcher (For Demonstration & Lecturers)

In the top navigation bar, click the **"GCTU Demo Switcher"** to instantly test mutual interactions between different student personas:
- **Kofi Mensah** (BSc Computer Science, Level 400 • Full-Stack Engineer)
- **Akua Serwaa** (BSc Information Technology, Level 300 • UI/UX Designer)
- **Emmanuel Osei-Bonsu** (BSc Software Engineering, Level 400 • Flutter Engineer)
- **Cynthia Boateng** (BSc Data Science & Analytics, Level 300 • ML Specialist)
- **Kwabena Appiah** (BSc Information Technology, Level 400 • Cybersecurity Analyst)
- **Dzifa Foli** (BSc Computer Science, Level 400 • Backend Architect)

Switching personas allows you to immediately experience how incoming connection requests, chat conversations, and project interests update across the prototype in real time.
