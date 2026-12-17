export type Project = {
  id: string;
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  isFeatured: boolean;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  publishedAt: Date;
  tags: string[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  bio: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
  };
};

export const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Project_Vortex",
    description: "A decentralized AI infrastructure with real-time visualization.",
    content: "Detailed case study about Project Vortex...",
    imageUrl: "/projects/vortex.jpg",
    techStack: ["Next.js", "GPT-4", "Three.js"],
    githubUrl: "https://github.com",
    liveUrl: "https://vortex.ai",
    category: "work",
    isFeatured: true
  },
  {
    id: "2",
    title: "Quantum_Core",
    description: "High-performance data synchronization for multi-dimensional apps.",
    content: "Detailed case study about Quantum Core...",
    imageUrl: "/projects/quantum.jpg",
    techStack: ["GraphQL", "Node.js", "Redis"],
    githubUrl: "https://github.com",
    liveUrl: "https://quantum.core",
    category: "work",
    isFeatured: false
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Clean Architecture",
    slug: "future-clean-arch",
    content: "Full blog content here...",
    authorId: "admin",
    publishedAt: new Date("2024-03-24T10:00:00Z"),
    tags: ["Architecture", "Engineering"],
  },
  {
    id: "2",
    title: "AI Memory Persistence Patterns",
    slug: "ai-memory-patterns",
    content: "Exploring Redis vs. vector stores for cognitive agents...",
    authorId: "admin",
    publishedAt: new Date("2024-03-20T14:30:00Z"),
    tags: ["AI", "Database"],
  }
];

export const MOCK_USER: User = {
  id: "admin",
  name: "Antigravity Admin",
  email: "admin@antigravity.io",
  bio: "System Architect and Creative Engineer.",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};
