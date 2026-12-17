import { NextRequest, NextResponse } from "next/server";
import { buildSchema, graphql } from "graphql";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import resumeData from "@/data/resume.json";
import settingsData from "@/data/settings.json";
import blogData from "@/data/blog.json";
import themeData from "@/data/theme.json";
import contactMessagesData from "@/data/contact_messages.json";

const schema = buildSchema(`
  scalar JSON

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

  type Theme {
    name: String!
    mode: String!
    tokens: JSON!
    updatedAt: String!
  }

  type Query {
    projects: [Project!]!
    blogPosts: [BlogPost!]!
    settings: Settings!
    getTheme: Theme!
    resume: Resume!
    skills: [Skill!]!
    contactMessages: [ContactMessage!]!
  }

  type Mutation {
    login(email: String!, password: String!): String!
    optimizeResume(experience: String!): String!
    updateSettings(
      brandColorPrimary: String
      brandColorSecondary: String
      brandColorAccent: String
      brandColorSurface: String
      adminName: String
      adminBio: String
      profileImage: String
      githubUrl: String
      linkedinUrl: String
      twitterUrl: String
      instagramUrl: String
      facebookUrl: String
      aboutMeImages: [String!]
    ): Settings!
    updateTheme(tokens: JSON!): Theme!
    resetTheme: Theme!
    createSkill(
      name: String!
      level: Int!
      category: String!
      icon: String
      isVisible: Boolean
      showOnPortfolio: Boolean
      showOnResume: Boolean
      order: Int
    ): Skill!
    updateSkill(
      id: ID!
      name: String
      level: Int
      category: String
      icon: String
      isVisible: Boolean
      showOnPortfolio: Boolean
      showOnResume: Boolean
      order: Int
    ): Skill!
    deleteSkill(id: ID!): Boolean!
    updateResume(
      objective: String
      educationTitle: String
      experienceTitle: String
      skillsTitle: String
      education: [String]
      skills: [String]
      experience: [String]
    ): Resume!
    createProject(
      title: String!
      description: String!
      techStack: [String!]!
      imageUrl: String
      githubUrl: String
      liveUrl: String
      content: String
      category: String!
      isFeatured: Boolean
      date: String
      startDate: String
      endDate: String
      status: String
    ): Project!
    updateProject(
      id: ID!
      title: String
      description: String
      techStack: [String!]
      imageUrl: String
      githubUrl: String
      liveUrl: String
      content: String
      category: String
      isFeatured: Boolean
      date: String
      startDate: String
      endDate: String
      status: String
    ): Project!
    deleteProject(id: ID!): Boolean!
    createBlogPost(
      title: String!
      content: String!
      tags: [String!]!
      status: String!
      category: String!
      date: String
    ): BlogPost!
    updateBlogPost(
      id: ID!
      title: String
      content: String
      tags: [String!]
      status: String
      category: String
      date: String
    ): BlogPost!
    deleteBlogPost(id: ID!): Boolean!
    markMessageAsRead(id: ID!): ContactMessage!
    deleteMessage(id: ID!): Boolean!
  }
`);

let projectsStore: any[] = [...(projectsData as any[])];
let blogsStore: any[] = [...(blogData as any[])];
let skillsStore: any[] = [...(skillsData as any[])];
let messagesStore: any[] = [...(contactMessagesData as any[])];
let resumeStore: any = { ...resumeData };
let settingsStore: any = { ...settingsData };
let themeStore: any = { ...themeData };

const rootValue = {
  projects: () => projectsStore,
  blogPosts: () => blogsStore,
  settings: () => settingsStore,
  getTheme: () => themeStore,
  skills: () => skillsStore,
  contactMessages: () =>
    messagesStore.filter((m) => m && typeof m.name === "string" && typeof m.message === "string"),
  resume: () => ({
    ...resumeStore,
    skills: skillsStore.filter((s) => s.showOnResume !== false),
  }),
  login: ({ email, password }: { email: string; password: string }) => {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@yourexample.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "securepassword123";
    if (email === adminEmail && password === adminPassword) {
      return Buffer.from(JSON.stringify({ email, role: "admin", iat: Date.now() })).toString("base64");
    }
    throw new Error("Invalid credentials");
  },
  optimizeResume: ({ experience }: { experience: string }) => experience,
  updateSettings: (args: any) => {
    settingsStore = { ...settingsStore, ...args };
    return settingsStore;
  },
  updateTheme: ({ tokens }: { tokens: any }) => {
    themeStore = {
      ...themeStore,
      tokens: { ...(themeStore.tokens || {}), ...tokens },
      updatedAt: new Date().toISOString(),
    };
    return themeStore;
  },
  resetTheme: () => {
    themeStore = { ...themeData, updatedAt: new Date().toISOString() };
    return themeStore;
  },
  createSkill: (args: any) => {
    const item = {
      id: Date.now().toString(),
      isVisible: true,
      showOnPortfolio: true,
      showOnResume: true,
      order: skillsStore.length + 1,
      ...args,
    };
    skillsStore = [...skillsStore, item];
    return item;
  },
  updateSkill: ({ id, ...rest }: any) => {
    skillsStore = skillsStore.map((s) => (s.id === id ? { ...s, ...rest } : s));
    return skillsStore.find((s) => s.id === id);
  },
  deleteSkill: ({ id }: { id: string }) => {
    skillsStore = skillsStore.filter((s) => s.id !== id);
    return true;
  },
  updateResume: (args: any) => {
    resumeStore = {
      ...resumeStore,
      objective: args.objective ?? resumeStore.objective,
      educationTitle: args.educationTitle ?? resumeStore.educationTitle,
      experienceTitle: args.experienceTitle ?? resumeStore.experienceTitle,
      skillsTitle: args.skillsTitle ?? resumeStore.skillsTitle,
      education: args.education ? args.education.map((s: string) => JSON.parse(s)) : resumeStore.education,
      experience: args.experience ? args.experience.map((s: string) => JSON.parse(s)) : resumeStore.experience,
    };
    return { ...resumeStore, skills: skillsStore.filter((s) => s.showOnResume !== false) };
  },
  createProject: (args: any) => {
    const item = {
      id: Date.now().toString(),
      ...args,
      status: args.status || "Completed",
      isFeatured: Boolean(args.isFeatured),
      createdAt: new Date().toISOString(),
    };
    projectsStore = [item, ...projectsStore];
    return item;
  },
  updateProject: ({ id, ...rest }: any) => {
    projectsStore = projectsStore.map((p) => (p.id === id ? { ...p, ...rest } : p));
    return projectsStore.find((p) => p.id === id);
  },
  deleteProject: ({ id }: { id: string }) => {
    projectsStore = projectsStore.filter((p) => p.id !== id);
    return true;
  },
  createBlogPost: (args: any) => {
    const item = {
      id: Date.now().toString(),
      slug: args.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      authorId: "admin",
      publishedAt: new Date().toISOString(),
      ...args,
    };
    blogsStore = [item, ...blogsStore];
    return item;
  },
  updateBlogPost: ({ id, ...rest }: any) => {
    blogsStore = blogsStore.map((b) => (b.id === id ? { ...b, ...rest } : b));
    return blogsStore.find((b) => b.id === id);
  },
  deleteBlogPost: ({ id }: { id: string }) => {
    blogsStore = blogsStore.filter((b) => b.id !== id);
    return true;
  },
  markMessageAsRead: ({ id }: { id: string }) => {
    messagesStore = messagesStore.map((m) => (m.id === id ? { ...m, status: "Read" } : m));
    return messagesStore.find((m) => m.id === id);
  },
  deleteMessage: ({ id }: { id: string }) => {
    messagesStore = messagesStore.filter((m) => m.id !== id);
    return true;
  },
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
