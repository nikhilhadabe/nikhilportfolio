# Nikhil Portfolio CMS: Master Documentation

## System Architecture

The Nikhil Portfolio CMS is a professional, corporate-grade SaaS platform built with a microservices-inspired architecture using Next.js, GraphQL, and MongoDB.

### 1. Technology Stack
- **Frontend/Admin**: Next.js 14+, Tailwind CSS, Apollo Client, Framer Motion.
- **Backend**: Node.js, Express, Apollo Server, Mongoose.
- **Database**: MongoDB (Production ready).
- **Styling**: Vanilla CSS & Tailwind for high-end aesthetics (Glassmorphism, Neon Accents).

---

## Core Features

### 1. Dynamic Theme Engine
A centralized color management system that allows global UI customization from the Admin Panel.
- **Primary Color**: Controls core neon accents and buttons.
- **Secondary Color**: Controls gradients and secondary highlights.
- **Accent Color**: Controls subtle UI details and micro-animations.
- **Surface Background**: Controls card and section backgrounds globally.

### 2. Project Management
- **Centralized Dashboard**: Track project counts and status.
- **Full CRUD**: Add, edit, and delete projects with professional metadata.
- **Timeline Tracking**: Support for `startDate` and `endDate` via intuitive dropdown selectors.
- **Featured Support**: Highlight key projects on the frontend.

### 3. Professional Resume Builder
- **ATS Friendly**: Generates clean, standard-compliant PDF resumes.
- **AI-Powered**: Integrated optimization engine using Llama 3 (Local) for objective synthesis.
- **Section Management**: Dynamic control over Education, Experience, and Technical Capabilities.

### 4. Blog & Content Strategy
- **Rich Text Support**: Markdown-ready content management.
- **Dynamic Tagging**: Tag-based categorization for articles.
- **Publication Workflow**: Support for Drafts and Published states.

---

## Operational Guide

### 1. Environment Configuration
Ensure `.env` files are configured in the root with valid MongoDB URIs and AI service endpoints.

### 2. Deployment
Run `npm install` followed by `npm run dev` to start all services (Frontend, Admin, API Gateway).

### 3. Security
- **Credentials**: Secured via standard environment variables.
- **Sanitization**: Automatic GraphQL input sanitization to prevent metadata injection errors.

---

## Maintenance & Stability
- **Mock Data**: Pre-configured in `services/data-access/src/mockData.ts` for rapid prototyping.
- **Theme Manager**: Real-time CSS custom property injection via `ThemeManager.tsx`.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop environments.
