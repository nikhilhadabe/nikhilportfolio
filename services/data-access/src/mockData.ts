import { Project, BlogPost, User, Skill } from "../../domain/entities";

export const MOCK_SKILLS: Skill[] = [
  { id: "1", name: "Next.js", level: 95, category: "Frontend", icon: "/icons/nextjs.svg", isVisible: true, order: 1 },
  { id: "2", name: "TypeScript", level: 90, category: "Languages", icon: "/icons/typescript.svg", isVisible: true, order: 2 },
  { id: "3", name: "GraphQL", level: 85, category: "API", icon: "/icons/graphql.svg", isVisible: true, order: 3 },
  { id: "4", name: "Three.js", level: 80, category: "3D/Creative", icon: "/icons/threejs.svg", isVisible: true, order: 4 },
  { id: "5", name: "Node.js", level: 88, category: "Backend", icon: "/icons/nodejs.svg", isVisible: true, order: 5 },
  { id: "6", name: "MongoDB", level: 82, category: "Database", icon: "/icons/mongodb.svg", isVisible: true, order: 6 },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Vortex Web Operating System",
    description: "A decentralized AI infrastructure with real-time 3D visualization and an integrated design system.",
    content: "## The Vision\\n\\nProject Vortex was conceived as a bridge between high-performance cloud computing and immersive frontend engineering. By leveraging modern WebGL and React, we created an interface that feels less like a website and more like a fluid operating system.\\n\\n### Key Features\\n\\n1. **Real-time 3D Engine:** Using Three.js and React Three Fiber to render dynamic data nodes.\\n2. **Design Token System:** A fully reactive CSS token engine allowing instantaneous global theme switching.\\n3. **AI Integration:** Direct pipelines to GPT-4 for automated data analysis and UI generation.\\n\\n### Technical Challenges\\n\\nThe primary challenge was maintaining 60FPS while computing heavy physics simulations on the client side. We solved this by offloading the physics engine to an asynchronous Web Worker and utilizing InstancedMesh for rendering thousands of geometries with a single draw call.",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    techStack: ["Next.js", "GPT-4", "Three.js", "GraphQL"],
    githubUrl: "https://github.com",
    liveUrl: "https://vortex.ai",
    category: "work",
    isFeatured: true,
    date: "October 2023",
    startDate: "January 2023",
    endDate: "October 2023",
    status: "Completed",
    createdAt: new Date("2023-10-01").toISOString()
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
    isFeatured: false,
    date: "Jan 2024",
    startDate: "Aug 2023",
    endDate: "Jan 2024",
    status: "In Progress",
    createdAt: new Date("2024-01-15").toISOString()
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Clean Architecture in React",
    slug: "future-clean-arch-react",
    content: "As frontend applications grow increasingly complex, the traditional MVC patterns begin to fracture. Over the last year, I've transitioned entirely to a **Domain-Driven Design (DDD)** approach within React and Next.js.\\n\\n### Separation of Concerns\\n\\nBy strictly isolating the `Data Access Layer`, `Application Services`, and `Presentation Contexts`, we ensure that UI components remain completely agnostic to how data is fetched or mutated. This enables seamless swapping of REST for GraphQL, or moving from a mock local database to a production MongoDB instance without touching a single `.tsx` file.\\n\\n### The API Gateway Pattern\\n\\nIn modern SaaS platforms, an API gateway acts as the single point of entry, resolving all client requests, enforcing authentication, and orchestrating microservices. Integrating an Apollo Server inside an Express gateway provides the ultimate flexibility for handling both HTTP uploads and real-time WebSockets.",
    authorId: "admin",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), 
    tags: ["Architecture", "Engineering", "React"],
    status: "published",
    category: "Technical",
    date: "March 2024"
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
