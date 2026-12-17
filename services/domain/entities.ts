export interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  content: string; // Markdown or Rich Text
  category: "work" | "experiment";
  isFeatured: boolean;
  date: string; // e.g., "Oct 2023"
  startDate: string;
  endDate: string;
  status: string; // e.g., "Completed", "In Progress"
  createdAt?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  publishedAt: string;
  tags: string[];
  status: "draft" | "published";
  category: string;
  date?: string;
}

export interface Resume {
  id: string;
  userId: string;
  objective: string;
  experienceTitle?: string;
  educationTitle?: string;
  skillsTitle?: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: string[]; // Linked project IDs or summaries
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-100
  category: string;
  icon?: string;
  isVisible?: boolean;
  showOnPortfolio?: boolean;
  showOnResume?: boolean;
  order?: number;
}

export interface Message {
  id: string;
  senderName: string;
  senderEmail: string;
  text: string;
  createdAt: string;
  aiResponse?: string;
}

// ─── Design Token Engine ───────────────────────────────────────
export interface ThemeConfig {
  name: string;
  mode: "dark" | "light";
  tokens: Record<string, string>;
  updatedAt: string;
}

export const DEFAULT_THEME_TOKENS: Record<string, string> = {
  primary: "#00f3ff",
  secondary: "#bc13fe",
  accent: "#06b6d4",
  background: "#000000",
  surface: "#0a0a0b",
  surfaceHover: "#111113",
  textPrimary: "#ffffff",
  textSecondary: "#9ca3af",
  border: "rgba(255,255,255,0.1)",
  success: "#4ade80",
  warning: "#fbbf24",
  error: "#ef4444",
  gradientFrom: "#00f3ff",
  gradientTo: "#bc13fe",
  glowPrimary: "rgba(0,243,255,0.2)",
  glowSecondary: "rgba(188,19,254,0.2)",
  navbarBg: "rgba(0,0,0,0.8)",
  cardBg: "rgba(255,255,255,0.02)",
  inputBg: "rgba(0,0,0,0.4)",
  buttonBg: "#00f3ff",
  buttonText: "#000000",
  buttonHover: "#06b6d4",
};
