import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { GraphQLScalarType, Kind } from 'graphql';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { typeDefs } from './graphql/schema';
import { createResolvers } from './graphql/resolvers';
import { ProjectService } from '../../application/src/services/ProjectService';
import { BlogService } from '../../application/src/services/BlogService';
import { AIService } from '../../application/src/services/AIService';
import { ProjectRepository } from '../../data-access/src/repositories/ProjectRepository';
import { BlogRepository } from '../../data-access/src/repositories/BlogRepository';
import { connectDB } from '../../data-access/src/db';
import { MockProjectRepository } from '../../data-access/src/repositories/MockProjectRepository';
import { JsonProjectRepository } from '../../data-access/src/repositories/JsonProjectRepository';
import { MockBlogRepository } from '../../data-access/src/repositories/MockBlogRepository';
import { JsonBlogRepository } from '../../data-access/src/repositories/JsonBlogRepository';
import { MockExperienceRepository } from '../../data-access/src/repositories/MockExperienceRepository';
import { AuthService } from '../../application/src/services/AuthService';
import { GithubService } from '../../application/src/services/GithubService';
import { SettingsRepository } from '../../data-access/src/repositories/SettingsRepository';
import { ResumeRepository } from '../../data-access/src/repositories/ResumeRepository';
import { MockResumeRepository } from '../../data-access/src/repositories/MockResumeRepository';
import { JsonResumeRepository } from '../../data-access/src/repositories/JsonResumeRepository';
import { ThemeRepository } from '../../data-access/src/repositories/ThemeRepository';
import { ContactRepository } from '../../data-access/src/repositories/ContactRepository';
import { MessageRepository } from '../../data-access/src/repositories/MessageRepository';
import { MockContactRepository } from '../../data-access/src/repositories/MockContactRepository';
import { JsonContactRepository } from '../../data-access/src/repositories/JsonContactRepository';
import { SkillRepository } from '../../data-access/src/repositories/SkillRepository';
import { JsonSkillRepository } from '../../data-access/src/repositories/JsonSkillRepository';
import { JsonMessageRepository } from '../../data-access/src/repositories/JsonMessageRepository';
import { ContactService } from '../../application/src/services/ContactService';
import dotenv from 'dotenv';

dotenv.config({ path: path.join(__dirname, '../../../.env') });

const startServer = async () => {
  const useMock = !process.env.MONGODB_URI || 
                 process.env.MONGODB_URI === "" || 
                 process.env.MONGODB_URI.includes("localhost") || 
                 process.env.USE_MOCK === "true";

  if (!useMock) {
    try {
      await connectDB();
    } catch (err) {
      console.error("❌ MongoDB connection failed. Falling back to LOCAL MODE.");
      process.env.USE_MOCK = "true";
    }
  }

  const isMock = useMock || process.env.USE_MOCK === "true";
  if (isMock) {
    console.log("🛠  STABILIZED IN LOCAL MODE (JSON REPOS ENABLED)");
  } else {
    console.log("🛢️  PRODUCTION MODE (MONGODB REPOS ENABLED)");
  }

  // Instantiate Repositories
  const projectRepo = isMock ? new JsonProjectRepository() : new ProjectRepository();
  const blogRepo = isMock ? new JsonBlogRepository() : new BlogRepository();
  const resumeRepo = isMock ? new JsonResumeRepository() : new ResumeRepository();
  const experienceRepo = new MockExperienceRepository();
  const settingsRepo = new SettingsRepository();
  const themeRepo = new ThemeRepository();
  const contactRepo = isMock ? new JsonContactRepository() : new ContactRepository();
  const skillRepo = isMock ? new JsonSkillRepository() : new SkillRepository();
  const messageRepo = isMock ? new JsonMessageRepository() : new MessageRepository();

  // Instantiate Services
  const projectService = new ProjectService(projectRepo);
  const blogService = new BlogService(blogRepo);
  const aiService = new AIService(messageRepo);
  const authService = new AuthService();
  const githubService = new GithubService();
  const contactService = new ContactService(contactRepo);

  const app = express();
  const httpServer = createServer(app);
  
  // Real-time WebSocket Server
  const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] }
  });

  io.on("connection", (socket) => {
    console.log(`⚡ Socket client connected: ${socket.id}`);
    
    socket.on("chat_message", async ({ query, history }) => {
      console.log(`🤖 AI Query from ${socket.id}: ${query}`);
      try {
        // 1. Gather Grounding Data (Dynamic Injection)
        const [projects, resume, settings, skills] = await Promise.all([
          projectRepo.findAll(),
          resumeRepo.findOne(),
          settingsRepo.get(), 
          skillRepo.findAll()
        ]);
        
        const groundingData = { 
          projects, 
          resume: resume || {}, 
          settings: settings || {}, 
          skills: skills || [] 
        };
        
        // 2. Start Streaming via AIService
        for await (const chunk of aiService.generateStreamingResponse(query, history || [], groundingData)) {
          socket.emit("chat_chunk", { text: chunk });
        }
        
        socket.emit("chat_end");
      } catch (error) {
        console.error("❌ AI Streaming Error:", error);
        socket.emit("chat_error", { message: "Neural link disruption. Please retry." });
      }
    });

    socket.on("disconnect", () => console.log(`🔌 Socket client disconnected: ${socket.id}`));
  });

  const resolvers = createResolvers(projectService, blogService, aiService, authService, githubService, experienceRepo, settingsRepo, resumeRepo, themeRepo, contactService, skillRepo, messageRepo, io);
  app.use(cors());
  app.use(express.json());

  // Setup Multer for Local File Uploads
  const uploadDir = process.env.UPLOAD_PATH || path.join(__dirname, '../../../uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
  });
  const upload = multer({ storage });

  // Upload Route
  app.post('/upload', upload.single('file'), (req, res) => {
    console.log("📂 Upload request received");
    const authHeader = req.headers.authorization || req.headers.Authorization;
    const token = typeof authHeader === 'string' ? authHeader.replace('Bearer ', '') : null;

    if (!token || !authService.verifyToken(token)) {
      console.log("❌ Upload failed: Unauthorized");
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    if (!req.file) {
      console.log("❌ Upload failed: No file in request");
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    console.log(`✅ File uploaded successfully: ${fileUrl}`);
    res.json({ url: fileUrl });
  });

  // Serve uploaded files statically
  app.use('/uploads', express.static(uploadDir));

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(
    '/graphql',
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const token = req.headers.authorization?.replace('Bearer ', '');
        let user = null;
        if (token) {
          user = authService.verifyToken(token);
        }
        return { user };
      },
    })
  );

  const PORT = process.env.PORT || 4000;
  httpServer.listen(PORT, () => {
    console.log(`🚀 API Gateway ready at http://localhost:${PORT}/graphql`);
    console.log(`🔌 WebSockets enabled at ws://localhost:${PORT}`);
    console.log(`📂 Uploads enabled at http://localhost:${PORT}/upload`);
    console.log(`🎨 Design Token Engine active`);
  });
};

startServer();
