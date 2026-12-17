import { NextRequest, NextResponse } from "next/server";
import { buildSchema, graphql } from "graphql";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import resumeData from "@/data/resume.json";
import settingsData from "@/data/settings.json";
import blogData from "@/data/blog.json";
import { getDb, getListOrSeed, getSingletonOrSeed } from "@/lib/mongo";

const schema = buildSchema(`
  type Project {
    id: ID!
    title: String!
    description: String!
    techStack: [String!]
    imageUrl: String
    githubUrl: String
    liveUrl: String
    content: String
    category: String!
    isFeatured: Boolean!
    date: String
    startDate: String
    endDate: String
    status: String!
    createdAt: String!
  }

  type BlogPost {
    id: ID!
    title: String!
    slug: String!
    content: String!
    authorId: String!
    tags: [String!]!
    publishedAt: String!
    status: String!
    category: String!
    date: String
  }

  type ContactMessage {
    id: ID!
    name: String!
    email: String!
    message: String!
    status: String!
    createdAt: String!
  }

  type Experience {
    id: ID!
    company: String!
    role: String!
    duration: String!
    description: String!
  }

  type Education {
    institution: String!
    degree: String!
    year: String!
  }

  type Skill {
    id: ID!
    name: String!
    level: Int!
    category: String!
    icon: String
    isVisible: Boolean
    showOnPortfolio: Boolean
    showOnResume: Boolean
    order: Int
  }

  type Resume {
    objective: String!
    educationTitle: String
    experienceTitle: String
    skillsTitle: String
    education: [Education!]!
    experience: [Experience!]!
    skills: [Skill!]!
    projects: [Project!]!
  }

  type Settings {
    brandColorPrimary: String!
    brandColorSecondary: String!
    brandColorAccent: String!
    brandColorSurface: String!
    adminName: String!
    adminBio: String!
    profileImage: String
    githubUrl: String
    linkedinUrl: String
    twitterUrl: String
    instagramUrl: String
    facebookUrl: String
    aboutMeImages: [String!]
  }

  type ChatMessage {
    id: ID!
    text: String!
    aiResponse: String
    createdAt: String!
  }

  type Query {
    projects: [Project!]!
    project(id: ID!): Project
    blogPosts: [BlogPost!]!
    blogPost(slug: String!): BlogPost
    experiences: [Experience!]!
    settings: Settings!
    resume: Resume!
    skills: [Skill!]!
    chatHistory: [ChatMessage!]!
  }

  type Mutation {
    sendMessage(name: String!, email: String!, message: String!): ContactMessage!
    askAI(query: String!, context: String): String!
  }
`);

const EXPERIENCES = [
  {
    id: "exp-1",
    company: "Noventis Pvt Ltd., Pune",
    role: "Gen AI Developer",
    duration: "Dec 2025 – Present",
    description:
      "Building AI-powered computer vision services (people, vehicle, face and number-plate recognition) using Python, FastAPI and ONNX Runtime, alongside scalable React.js & Node.js platforms.",
  },
  {
    id: "exp-2",
    company: "AI & Computer Vision R&D",
    role: "Desktop HDR & Vision Systems Engineer",
    duration: "2025 – 2026",
    description:
      "Engineered a 100% offline 9-stage AI Real Estate HDR Editor (PyQt6, PyTorch, YOLOv8-seg, SAM 2, LibRaw) running on Apple Silicon MPS and NVIDIA CUDA with 86 automated tests.",
  },
  {
    id: "exp-3",
    company: "Full-Stack & Fintech Systems",
    role: "Backend & Platform Engineer",
    duration: "2024 – 2025",
    description:
      "Built a TransUnion CIBIL & CRIF Highmark credit platform (Java 21, Spring Boot 3, PostgreSQL) and a multi-tenant Manufacturing ERP (TypeScript, Node.js, Prisma, MySQL, 4,700+ tests).",
  },
];

async function generateGroundedReply(query: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  const projectList = (projectsData as any[]).map((p) => `- ${p.title}: ${p.description}`).join("\n");
  const skillList = (skillsData as any[]).map((s) => s.name).join(", ");

  if (apiKey && !apiKey.includes("xxxx")) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `You are NH_BOT, the AI assistant for Nikhil Hadbe (Gen AI Developer at Noventis Pvt Ltd., Pune). Answer concisely and accurately using only this grounded info:\nSummary: ${resumeData.objective}\nSkills: ${skillList}\nProjects:\n${projectList}\nContact: nikhilhadabe31@gmail.com | +91 9021388541`,
            },
            { role: "user", content: query },
          ],
          max_tokens: 300,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const content = json?.choices?.[0]?.message?.content;
        if (content) return content;
      }
    } catch {
      // Fall back to deterministic grounded reply
    }
  }

  const q = query.toLowerCase();
  if (q.includes("project")) {
    return `Nikhil has built 5 key systems: ${(projectsData as any[]).map((p) => p.title).join(", ")}. Ask about any of them for architecture details!`;
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return `Nikhil's core stack includes ${skillList}.`;
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire")) {
    return `You can reach Nikhil at nikhilhadabe31@gmail.com or +91 9021388541 (Pune, Maharashtra, India).`;
  }
  return `Hi! I'm NH_BOT. Nikhil Hadbe is a Gen AI Developer at Noventis Pvt Ltd., Pune, specializing in Computer Vision (YOLO, ONNX Runtime), LLMs/RAG, Python/FastAPI, Java/Spring Boot, React/Next.js, and AWS. Ask me about his projects, skills, or experience!`;
}

const rootValue = {
  projects: () => getListOrSeed("cms_projects", projectsData as any[]),
  project: async ({ id }: { id: string }) => {
    const list = await getListOrSeed("cms_projects", projectsData as any[]);
    return list.find((p) => p.id === id) || null;
  },
  blogPosts: () => getListOrSeed("cms_blogs", blogData as any[]),
  blogPost: async ({ slug }: { slug: string }) => {
    const list = await getListOrSeed("cms_blogs", blogData as any[]);
    return list.find((b) => b.slug === slug) || null;
  },
  experiences: () => EXPERIENCES,
  settings: () => getSingletonOrSeed("cms_singletons", "settings", settingsData as any),
  resume: async () => {
    const [resume, skills, projects] = await Promise.all([
      getSingletonOrSeed("cms_singletons", "resume", resumeData as any),
      getListOrSeed("cms_skills", skillsData as any[]),
      getListOrSeed("cms_projects", projectsData as any[]),
    ]);
    return {
      ...resume,
      skills: skills.filter((s: any) => s.showOnResume !== false),
      projects: projects.length > 0 ? projects : (resume.projects || []),
    };
  },
  skills: () => getListOrSeed("cms_skills", skillsData as any[]),
  chatHistory: () => [],
  sendMessage: async ({ name, email, message }: { name: string; email: string; message: string }) => {
    const item = {
      id: Date.now().toString(),
      name,
      email,
      message,
      status: "Unread",
      createdAt: new Date().toISOString(),
    };
    const db = await getDb();
    if (db) {
      await db.collection("cms_contact_messages").insertOne({ ...item });
    }
    return item;
  },
  askAI: async ({ query }: { query: string }) => generateGroundedReply(query),
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await graphql({
      schema,
      source: body.query,
      rootValue,
      variableValues: body.variables,
      operationName: body.operationName,
    });
    return NextResponse.json(result, { status: 200 });
  } catch (err: any) {
    return NextResponse.json(
      { errors: [{ message: err?.message || "GraphQL execution error" }] },
      { status: 400 }
    );
  }
}
