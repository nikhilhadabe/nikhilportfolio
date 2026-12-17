# 📑 Master Overview: AI-Powered Futuristic Portfolio Platform

This is the definitive, end-to-end source of truth for the entire platform. Reference this document to understand the architecture, management modules, and integrated technologies.

---

## 🛠 System Core

### Objective
Create a **premium, Awwwards-level personal portfolio** that is fully modular, AI-integrated, and built on a strictly layered Clean Architecture.

### Repository Root: `/Users/shree/Desktop/UI:UX_Demo/portfolio`

---

## 🏗 Architectural Blueprint (Clean Architecture)

This project follows a **strict outward-to-inward dependency** structure, ensuring the business logic remains independent of UI or database frameworks.

| Layer | Component | Purpose |
| :--- | :--- | :--- |
| **Frontend** | `/apps/frontend` | Next.js 14, Three.js, GSAP, Apollo Client. |
| **Admin** | `/apps/admin-dashboard` | Next.js, Tailwind, Lucide, Apollo Client. |
| **API** | `/services/api-gateway` | GraphQL Gateway (Apollo Server) + Socket.io. |
| **Business** | `/services/application` | Services for AI (Ollama), GitHub, and Contacts. |
| **Domain** | `/services/domain` | Plain Entities (Project, Skill, Settings) & Repository Interfaces. |
| **Persistence** | `/services/data-access` | JSON Repository Implementation (Database simulation). |

---

## 🧭 Administrative Modules (CMS)

### 1. Projects Management (`/dashboard/projects`)
Full CRUD for showing your case studies.
- **Fields**: Title, Description, Tech Stack, Category (Work/Experiment), Images, URLs, Featured Status.
- **Media**: Integrated with the central file upload service.

### 2. Blog Management (`/dashboard/blog`)
Markdown-powered editorial engine.
- **Fields**: Title, Slug, Content, Tags, Category, Publication Date, Status (Draft/Published).
- **Frontend**: Rendered as interactive cards with a full-screen reading modal.

### 3. Dedicated Skills Management (`/dashboard/skills`) [NEW]
A standalone module for managing your technical arsenal.
- **CRUD**: Edit names, categories, and proficiency levels.
- **Logo Support**: Upload and manage high-contrast logos for every skill.
- **Visibility Toggle**: Dedicated "Show on Portfolio" switch to curate your public tech stack without deleting data.

### 4. Resume Builder (`/dashboard/resume`)
A live WYSIWYG A4 canvas editor.
- **AI Optimization**: Integrated with **Ollama (Llama 3)** to refine professional summaries.
- **PDF Engine**: On-the-fly ATS-friendly PDF generation via `@react-pdf/renderer`.
- **Sync**: Automatically pulls data from your Skills and Projects modules.

---

## 🎨 Design Token Engine (Global Theme System)

The platform uses a **22-token dynamic design system**. Every UI element consumes colors from these tokens, allowing for instant, global brand updates.

| Group | Key Tokens | Purpose |
| :--- | :--- | :--- |
| **Core** | `primary`, `secondary`, `accent` | Brand identity and primary CTAs. |
| **Surfaces** | `background`, `surface`, `cardBg`, `navbarBg` | Layering and depth (Glassmorphism). |
| **Text** | `textPrimary`, `textSecondary` | Readability and hierarchy. |
| **States** | `success`, `warning`, `error` | Feedback and status indicators. |
| **Effects** | `glowPrimary`, `glowSecondary`, `gradientFrom`, `gradientTo` | Futuristic ambient lighting and hero sections. |

**Live Sync**: Updates via `updateTheme` mutation trigger a **Socket.io broadcast**, updating the colors for all visitors in real-time.

---

## 🧠 Smart Systems

### AI Chatbot
A context-aware AI built into the frontend to guide visitors.
- **Context**: Dynamically injected from your Admin Settings.
- **Logic**: Uses **Ollama (Local Llama 3)** with a sophisticated system prompt.

### Real-Time Telemetry
Uses **Socket.io** to bridge systems.
- **Inbox**: Contact form submissions appear instantly in the Admin Dashboard with a toast notification.
- **Updates**: Theme changes are pushed to all browsers instantly.

---

## 🚦 Operational Guide

### Local Development
```bash
# Gateway (Port 4000)
cd services/api-gateway && npm run dev

# Admin (Port 3001)
cd apps/admin-dashboard && npm run dev

# Frontend (Port 3000)
cd apps/frontend && npm run dev
```

### Authentication
Protected by JWT. Token stored in cookies as `adminToken`.

---

## 🐛 Fix History & Schematics

| Feature | Fix Implemented |
| :--- | :--- |
| **Media** | Added `getMediaUrl` to resolve both relative and absolute paths across services. |
| **Auth** | Fixed 401 Unauthorized errors by correctly retrieving tokens from secure cookies. |
| **Sync** | Fixed data loss in Resume Builder by adding `experience` array to the update mutation. |
| **Layout** | Split monolithic About section into "Identity" and "Technical Arsenal" for visual clarity. |
| **Skills** | Implemented `isVisible` flag to allow skill-level content curation. |

---

**Last Updated**: 2026-03-28 (Final System Optimization)
