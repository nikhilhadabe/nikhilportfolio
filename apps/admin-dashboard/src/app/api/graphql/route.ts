import { NextRequest, NextResponse } from "next/server";
import { buildSchema, graphql } from "graphql";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";
import resumeData from "@/data/resume.json";
import settingsData from "@/data/settings.json";
import blogData from "@/data/blog.json";
import themeData from "@/data/theme.json";
import contactMessagesData from "@/data/contact_messages.json";
import { getDb, getListOrSeed, getSingletonOrSeed, upsertSingleton } from "@/lib/mongo";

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

const rootValue = {
  projects: () => getListOrSeed("cms_projects", projectsData as any[]),
  blogPosts: () => getListOrSeed("cms_blogs", blogData as any[]),
  settings: () => getSingletonOrSeed("cms_singletons", "settings", settingsData as any),
  getTheme: () => getSingletonOrSeed("cms_singletons", "theme", themeData as any),
  skills: () => getListOrSeed("cms_skills", skillsData as any[]),
  contactMessages: async () => {
    const msgs = await getListOrSeed("cms_contact_messages", contactMessagesData as any[]);
    return msgs
      .filter((m) => m && typeof m.name === "string" && typeof m.message === "string")
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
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
  login: ({ email, password }: { email: string; password: string }) => {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@yourexample.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "securepassword123";
    if (email === adminEmail && password === adminPassword) {
      return Buffer.from(JSON.stringify({ email, role: "admin", iat: Date.now() })).toString("base64");
    }
    throw new Error("Invalid credentials");
  },
  optimizeResume: ({ experience }: { experience: string }) => experience,
  updateSettings: (args: any) =>
    upsertSingleton("cms_singletons", "settings", args, settingsData as any),
  updateTheme: ({ tokens }: { tokens: any }) =>
    upsertSingleton(
      "cms_singletons",
      "theme",
      { tokens, updatedAt: new Date().toISOString() },
      themeData as any
    ),
  resetTheme: () =>
    upsertSingleton(
      "cms_singletons",
      "theme",
      { ...(themeData as any), updatedAt: new Date().toISOString() },
      themeData as any
    ),
  createSkill: async (args: any) => {
    const existing = await getListOrSeed("cms_skills", skillsData as any[]);
    const item = {
      id: Date.now().toString(),
      isVisible: true,
      showOnPortfolio: true,
      showOnResume: true,
      order: existing.length + 1,
      ...args,
    };
    const db = await getDb();
    if (db) await db.collection("cms_skills").insertOne({ ...item });
    return item;
  },
  updateSkill: async ({ id, ...rest }: any) => {
    await getListOrSeed("cms_skills", skillsData as any[]);
    const db = await getDb();
    if (db) {
      await db.collection("cms_skills").updateOne({ id }, { $set: rest });
      return db.collection("cms_skills").findOne({ id }, { projection: { _id: 0 } });
    }
    return { id, ...rest };
  },
  deleteSkill: async ({ id }: { id: string }) => {
    await getListOrSeed("cms_skills", skillsData as any[]);
    const db = await getDb();
    if (db) await db.collection("cms_skills").deleteOne({ id });
    return true;
  },
  updateResume: async (args: any) => {
    const patch: any = {};
    if (args.objective !== undefined) patch.objective = args.objective;
    if (args.educationTitle !== undefined) patch.educationTitle = args.educationTitle;
    if (args.experienceTitle !== undefined) patch.experienceTitle = args.experienceTitle;
    if (args.skillsTitle !== undefined) patch.skillsTitle = args.skillsTitle;
    if (args.education) patch.education = args.education.map((s: string) => JSON.parse(s));
    if (args.experience) patch.experience = args.experience.map((s: string) => JSON.parse(s));
    const updated = await upsertSingleton("cms_singletons", "resume", patch, resumeData as any);
    const skills = await getListOrSeed("cms_skills", skillsData as any[]);
    return { ...updated, skills: skills.filter((s: any) => s.showOnResume !== false) };
  },
  createProject: async (args: any) => {
    await getListOrSeed("cms_projects", projectsData as any[]);
    const item = {
      id: Date.now().toString(),
      ...args,
      status: args.status || "Completed",
      isFeatured: Boolean(args.isFeatured),
      createdAt: new Date().toISOString(),
    };
    const db = await getDb();
    if (db) await db.collection("cms_projects").insertOne({ ...item });
    return item;
  },
  updateProject: async ({ id, ...rest }: any) => {
    await getListOrSeed("cms_projects", projectsData as any[]);
    const db = await getDb();
    if (db) {
      await db.collection("cms_projects").updateOne({ id }, { $set: rest });
      return db.collection("cms_projects").findOne({ id }, { projection: { _id: 0 } });
    }
    return { id, ...rest };
  },
  deleteProject: async ({ id }: { id: string }) => {
    await getListOrSeed("cms_projects", projectsData as any[]);
    const db = await getDb();
    if (db) await db.collection("cms_projects").deleteOne({ id });
    return true;
  },
  createBlogPost: async (args: any) => {
    await getListOrSeed("cms_blogs", blogData as any[]);
    const item = {
      id: Date.now().toString(),
      slug: args.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      authorId: "admin",
      publishedAt: new Date().toISOString(),
      ...args,
    };
    const db = await getDb();
    if (db) await db.collection("cms_blogs").insertOne({ ...item });
    return item;
  },
  updateBlogPost: async ({ id, ...rest }: any) => {
    await getListOrSeed("cms_blogs", blogData as any[]);
    const db = await getDb();
    if (db) {
      await db.collection("cms_blogs").updateOne({ id }, { $set: rest });
      return db.collection("cms_blogs").findOne({ id }, { projection: { _id: 0 } });
    }
    return { id, ...rest };
  },
  deleteBlogPost: async ({ id }: { id: string }) => {
    await getListOrSeed("cms_blogs", blogData as any[]);
    const db = await getDb();
    if (db) await db.collection("cms_blogs").deleteOne({ id });
    return true;
  },
  markMessageAsRead: async ({ id }: { id: string }) => {
    await getListOrSeed("cms_contact_messages", contactMessagesData as any[]);
    const db = await getDb();
    if (db) {
      await db.collection("cms_contact_messages").updateOne({ id }, { $set: { status: "Read" } });
      return db.collection("cms_contact_messages").findOne({ id }, { projection: { _id: 0 } });
    }
    return { id, status: "Read" };
  },
  deleteMessage: async ({ id }: { id: string }) => {
    await getListOrSeed("cms_contact_messages", contactMessagesData as any[]);
    const db = await getDb();
    if (db) await db.collection("cms_contact_messages").deleteOne({ id });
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
