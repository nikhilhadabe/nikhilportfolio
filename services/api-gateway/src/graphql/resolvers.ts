import { ProjectService } from '../../../application/src/services/ProjectService';
import { BlogService } from '../../../application/src/services/BlogService';
import { AIService } from '../../../application/src/services/AIService';
import { AuthService } from '../../../application/src/services/AuthService';
import { GithubService } from '../../../application/src/services/GithubService';
import { GraphQLScalarType, Kind } from 'graphql';
import { Server } from 'socket.io';

// JSON Scalar for theme tokens
const JSONScalar = new GraphQLScalarType({
  name: 'JSON',
  description: 'Arbitrary JSON value',
  serialize(value: any) { return value; },
  parseValue(value: any) { return value; },
  parseLiteral(ast: any) {
    if (ast.kind === Kind.OBJECT) {
      return parseObject(ast);
    }
    return null;
  },
});

function parseObject(ast: any): any {
  const value: Record<string, any> = {};
  ast.fields.forEach((field: any) => {
    value[field.name.value] = parseLiteralValue(field.value);
  });
  return value;
}

function parseLiteralValue(ast: any): any {
  switch (ast.kind) {
    case Kind.STRING: return ast.value;
    case Kind.INT: return parseInt(ast.value, 10);
    case Kind.FLOAT: return parseFloat(ast.value);
    case Kind.BOOLEAN: return ast.value;
    case Kind.OBJECT: return parseObject(ast);
    case Kind.LIST: return ast.values.map(parseLiteralValue);
    default: return null;
  }
}

export const createResolvers = (
  projectService: ProjectService,
  blogService: BlogService,
  aiService: AIService,
  authService: AuthService,
  githubService: GithubService,
  experienceRepo: any,
  settingsRepo: any,
  resumeRepo: any,
  themeRepo: any,
  contactService: any,
  skillRepo: any,
  messageRepo: any,
  io: Server
) => ({
  JSON: JSONScalar,
  Query: {
    projects: () => projectService.getAllProjects(),
    project: (parent: any, { id }: { id: string }) => projectService.getProjectById(id),
    blogPosts: () => blogService.getAllPosts(),
    blogPost: (parent: any, { slug }: { slug: string }) => blogService.getPostBySlug(slug),
    experiences: () => experienceRepo.getAll(),
    githubStats: (parent: any, { username }: { username: string }) => githubService.getContributionStats(username),
    settings: () => settingsRepo.get(),
    resume: async () => {
      const resume = await resumeRepo.findOne();
      const allSkills = await skillRepo.findAll();
      
      // Inject skills from the global pool that are marked for resume
      return {
        ...resume,
        skills: allSkills.filter((skill: any) => skill.showOnResume === true)
      };
    },
    getTheme: () => themeRepo.get(),
    messages: async (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return contactService.getMessages();
    },
    chatHistory: async () => {
      // Return the most recent 50 AI chat messages
      const history = await messageRepo.findAll();
      return history.slice(0, 50);
    },
    skills: () => skillRepo.findAll(),
    skill: (parent: any, { id }: { id: string }) => skillRepo.findById(id),
  },
  Mutation: {
    createProject: (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      // Provide defaults for optional fields
      const projectData = {
        ...args,
        imageUrl: args.imageUrl || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
        content: args.content || "",
        techStack: args.techStack || [],
        date: args.date || "",
        startDate: args.startDate || "",
        endDate: args.endDate || "",
      };
      return projectService.createProject(projectData);
    },
    updateProject: (parent: any, { id, ...data }: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return projectService.updateProject(id, data);
    },
    deleteProject: (parent: any, { id }: { id: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return projectService.deleteProject(id);
    },
    
    createBlogPost: (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      const postData = {
        ...args,
        authorId: context.user?.email || 'admin'
      };
      return blogService.createPost(postData);
    },
    deleteBlogPost: (parent: any, { id }: { id: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return blogService.deletePost(id);
    },
    updateBlogPost: (parent: any, { id, ...data }: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return blogService.updatePost(id, data);
    },

    sendMessage: async (parent: any, { name, email, message }: { name: string, email: string, message: string }) => {
      const msg = await contactService.sendMessage(name, email, message);
      io.emit("new_message", msg);
      return msg;
    },
    markMessageAsRead: async (parent: any, { id }: { id: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return contactService.markAsRead(id);
    },
    deleteMessage: async (parent: any, { id }: { id: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return contactService.deleteMessage(id);
    },

    askAI: (parent: any, { query, context: ctx }: { query: string; context: string }) => 
      aiService.generateResponse(query, [{ role: "system", content: ctx }]),
      
    optimizeResume: (parent: any, { experience }: { experience: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return aiService.optimizeResume(experience);
    },

    updateSettings: (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return settingsRepo.update(args);
    },

    // ─── Design Token Engine ─────────────────────────────
    updateTheme: async (parent: any, { tokens }: { tokens: Record<string, string> }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      const updatedTheme = await themeRepo.update(tokens);
      // Broadcast to all connected clients in real-time
      io.emit("theme_update", updatedTheme);
      return updatedTheme;
    },

    resetTheme: async (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      const resetTheme = await themeRepo.reset();
      io.emit("theme_update", resetTheme);
      return resetTheme;
    },

    updateResume: (parent: any, { education, skills, experience, ...rest }: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      const parsedEducation = education ? education.map((e: string) => JSON.parse(e)) : undefined;
      const parsedSkills = skills ? skills.map((s: string) => JSON.parse(s)) : undefined;
      const parsedExperience = experience ? experience.map((e: string) => JSON.parse(e)) : undefined;
      
      return resumeRepo.update({ 
        ...rest, 
        education: parsedEducation, 
        skills: parsedSkills,
        experience: parsedExperience
      });
    },

    createSkill: (parent: any, args: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return skillRepo.create(args);
    },
    updateSkill: (parent: any, { id, ...data }: any, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return skillRepo.update(id, data);
    },
    deleteSkill: (parent: any, { id }: { id: string }, context: any) => {
      if (!context.user) throw new Error('Unauthorized');
      return skillRepo.delete(id);
    },
      
    login: (parent: any, { email, password }: any) => authService.login(email, password),
  }
});
