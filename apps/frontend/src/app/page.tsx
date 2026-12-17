"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useQuery, gql } from "@apollo/client";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Cloud,
  Code2,
  Facebook,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Server,
  Twitter,
  X,
} from "lucide-react";
import { getMediaUrl } from "@/lib/media";
import { ContactForm } from "@/components/ContactForm";

const Hero3DScene = dynamic(
  () => import("@/components/Hero3DScene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);
const ResumePreview = dynamic(
  () => import("@/components/ResumePreview").then((mod) => mod.ResumePreview),
  { ssr: false }
);

const GET_HOME_DATA = gql`
  query GetHomeData {
    projects {
      id
      title
      description
      techStack
      imageUrl
      liveUrl
      githubUrl
      date
      category
    }
    blogPosts {
      id
      title
      content
      tags
      publishedAt
      slug
    }
    experiences {
      id
      duration
      role
      company
      description
    }
    settings {
      adminName
      adminBio
      profileImage
      githubUrl
      linkedinUrl
      twitterUrl
      instagramUrl
      facebookUrl
    }
    skills {
      id
      name
      level
      category
      icon
      isVisible
      showOnPortfolio
    }
  }
`;

const FALLBACK_PROJECTS = [
  {
    id: "vortex",
    title: "Vortex Inference Engine",
    metric: "14ms P99",
    metricStyle: "text-sky-600 bg-sky-50 border-sky-200",
    description:
      "Multi-region LLM routing and speculative decoding orchestrator handling 40k+ concurrent token streams with automatic KV-cache pinning.",
    techStack: ["Rust", "CUDA", "gRPC"],
    imageUrl: "",
  },
  {
    id: "aether",
    title: "Aether Spatial Canvas",
    metric: "120 FPS",
    metricStyle: "text-emerald-700 bg-emerald-50 border-emerald-200",
    description:
      "WebGPU-accelerated infinite canvas for multiplayer AI-assisted system design with CRDT state synchronization.",
    techStack: ["TypeScript", "WebGPU", "Yjs"],
    imageUrl: "",
  },
  {
    id: "pulse",
    title: "Pulse Event Pipeline",
    metric: "1.2M evt/s",
    metricStyle: "text-amber-700 bg-amber-50 border-amber-200",
    description:
      "Zero-copy Kafka-to-ClickHouse ingestion engine with real-time anomaly detection and automated schema evolution.",
    techStack: ["Go", "Kafka", "ClickHouse"],
    imageUrl: "",
  },
];

const FALLBACK_EXPERIENCES = [
  {
    id: "exp-1",
    duration: "2023 — PRESENT",
    role: "Principal AI Systems Architect",
    company: "Nexus Labs · San Francisco",
    description:
      "Architected multi-region inference clusters and reduced tail latency by 62% across production agentic workflows.",
  },
  {
    id: "exp-2",
    duration: "2020 — 2023",
    role: "Staff Full-Stack Engineer",
    company: "Vertex Cloud · Remote",
    description:
      "Led core distributed telemetry UI and high-throughput Go microservices powering 500+ enterprise teams.",
  },
  {
    id: "exp-3",
    duration: "2018 — 2020",
    role: "Senior Systems Engineer",
    company: "DataStream Inc.",
    description:
      "Built real-time stream processing pipelines and low-latency WebSocket gateways.",
  },
];

const FALLBACK_BLOGS = [
  {
    id: "blog-1",
    tag: "AI SYSTEMS",
    tagColor: "text-sky-600",
    readTime: "7 min read",
    title: "Speculative Decoding at Scale: Cutting LLM Tail Latency in Half",
    slug: "",
  },
  {
    id: "blog-2",
    tag: "DISTRIBUTED",
    tagColor: "text-emerald-600",
    readTime: "5 min read",
    title: "Zero-Copy Event Pipelines with Rust, Kafka, and ClickHouse",
    slug: "",
  },
  {
    id: "blog-3",
    tag: "SPATIAL WEB",
    tagColor: "text-red-600",
    readTime: "6 min read",
    title: "Designing 120 FPS Multiplayer Canvases with WebGPU & CRDTs",
    slug: "",
  },
];

const MARQUEE_ITEMS = [
  { label: "YOLO & ONNX RUNTIME", dot: "bg-sky-500" },
  { label: "LLMS & RAG PIPELINES", dot: "bg-emerald-500" },
  { label: "PYTHON & FASTAPI", dot: "bg-amber-500" },
  { label: "JAVA 21 & SPRING BOOT 3", dot: "bg-red-500" },
  { label: "POSTGRESQL & PGVECTOR", dot: "bg-sky-500" },
  { label: "REACT.JS & NEXT.JS", dot: "bg-emerald-500" },
  { label: "AWS & TERRAFORM", dot: "bg-amber-500" },
  { label: "DOCKER & CI/CD", dot: "bg-red-500" },
];

const SKILL_GROUPS = [
  {
    title: "Generative AI",
    icon: Brain,
    iconColor: "text-sky-600",
    items: ["LLMs", "RAG", "Prompt Engineering", "Embeddings & Vector Search"],
  },
  {
    title: "Computer Vision & AI",
    icon: Server,
    iconColor: "text-emerald-600",
    items: ["YOLO", "ONNX Runtime", "Face Recognition", "Plate OCR"],
  },
  {
    title: "Backend & Databases",
    icon: Code2,
    iconColor: "text-amber-600",
    items: ["Python / FastAPI", "Java / Spring Boot", "Node.js", "PostgreSQL (pgvector)"],
  },
  {
    title: "Frontend & Cloud",
    icon: Cloud,
    iconColor: "text-red-600",
    items: ["React.js / Next.js", "AWS (ECS, RDS, S3)", "Docker", "Terraform"],
  },
];

function formatDisplayName(raw?: string) {
  if (!raw) return "Nikhil Hadbe";
  if (raw === raw.toUpperCase()) {
    return raw
      .toLowerCase()
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return raw;
}

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data, refetch } = useQuery(GET_HOME_DATA, { fetchPolicy: "no-cache" });

  useEffect(() => {
    refetch();
  }, [refetch]);

  const settings = data?.settings;
  const displayName = formatDisplayName(settings?.adminName);
  const subtitle =
    settings?.adminBio && settings.adminBio !== "Full-Stack Developer & AI Enthusiast"
      ? settings.adminBio
      : "Building resilient distributed backends, real-time AI interfaces, and spatial web experiences.";

  const liveProjects = data?.projects || [];
  const projectsToShow = liveProjects.length > 0 ? liveProjects.slice(0, 6) : FALLBACK_PROJECTS;

  const liveExperiences = data?.experiences || [];
  const experiencesToShow =
    liveExperiences.length > 0 ? liveExperiences : FALLBACK_EXPERIENCES;

  const liveBlogs = data?.blogPosts || [];
  const blogsToShow = liveBlogs.length > 0 ? liveBlogs.slice(0, 3) : FALLBACK_BLOGS;

  const liveSkills = (data?.skills || [])
    .filter((s: any) => s.isVisible !== false)
    .map((s: any) => s.name);

  const socialLinks = [
    { label: "GitHub", url: settings?.githubUrl, icon: Github },
    { label: "LinkedIn", url: settings?.linkedinUrl, icon: Linkedin },
    { label: "Twitter", url: settings?.twitterUrl, icon: Twitter },
    { label: "Instagram", url: settings?.instagramUrl, icon: Instagram },
    { label: "Facebook", url: settings?.facebookUrl, icon: Facebook },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#"
            className="text-xl font-extrabold font-display text-[#0F172A] tracking-tight active:scale-95 transition-all duration-200"
          >
            NH.
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#about" className="text-sky-600 font-semibold hover:text-[#0F172A] transition-colors">
              About
            </a>
            <a href="#skills" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Skills
            </a>
            <a href="#work" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Work
            </a>
            <a href="#projects" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Projects
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setIsContactOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#0F172A] text-sm font-semibold text-white shadow-sm hover:bg-sky-600 active:scale-95 transition-all duration-200"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-3 text-sm">
            {[
              { label: "About", href: "#about" },
              { label: "Skills", href: "#skills" },
              { label: "Work", href: "#work" },
              { label: "Projects", href: "#projects" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-medium text-slate-700 hover:text-sky-600 py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Asymmetric Hero Section */}
      <main className="w-full max-w-7xl mx-auto px-6">
        <section
          id="about"
          className="pt-14 pb-16 md:pt-20 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-[#0F172A]">
                Available for select architecture &amp; AI engineering engagements
              </span>
            </div>

            <p className="font-mono-code text-xs font-semibold tracking-[0.14em] text-sky-600">
              GEN AI DEVELOPER · COMPUTER VISION &amp; FULL-STACK
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.04]">
              {displayName}<span className="text-sky-600">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-xl leading-[1.6] font-normal">
              {subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F172A] text-white font-semibold text-sm shadow-sm hover:bg-sky-600 active:scale-95 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-slate-200 text-[#0F172A] font-semibold text-sm shadow-sm hover:bg-slate-50 active:scale-95 transition-all duration-200"
              >
                <FileText size={16} />
                <span>Resume</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            {settings?.profileImage ? (
              <div className="monopoly-card rounded-xl overflow-hidden bg-slate-50">
                <div className="px-4 py-2.5 border-b border-slate-200 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-mono-code text-[11px] font-semibold text-[#0F172A]">
                      nikhil.hadbe // profile
                    </span>
                  </div>
                  <span className="font-mono-code text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    PUNE, INDIA
                  </span>
                </div>
                <div className="w-full h-[340px] sm:h-[380px] bg-slate-100 overflow-hidden">
                  <img
                    src={getMediaUrl(settings.profileImage)}
                    alt={displayName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-4 py-2.5 border-t border-slate-200 bg-white flex items-center justify-between font-mono-code text-[11px] text-slate-500">
                  <span>ROLE: <strong className="text-[#0F172A]">GEN AI DEVELOPER</strong></span>
                  <span>EXP: <strong className="text-sky-600">2+ YEARS</strong></span>
                </div>
              </div>
            ) : (
              <Hero3DScene />
            )}
          </div>
        </section>
      </main>

      {/* Kinetic Marquee Ticker */}
      <div className="w-full border-y border-slate-200 bg-slate-50 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-mono-code text-xs font-semibold tracking-wider text-[#0F172A]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="flex items-center gap-2 whitespace-nowrap">
              <span className={`w-2 h-2 rounded-full ${item.dot}`} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <main className="w-full max-w-7xl mx-auto px-6">
        {/* Featured Projects Bento Grid */}
        <section className="py-16" id="projects">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono-code text-xs font-semibold tracking-widest text-sky-600 mb-2">
                SELECTED ARCHITECTURE
              </p>
              <h2 className="text-3xl sm:text-[2rem] font-bold tracking-[-0.02em] text-[#0F172A]">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Production systems engineered for low-latency AI inference, real-time collaboration,
              and high-throughput data streaming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectsToShow.map((project: any, idx: number) => {
              const isLive = liveProjects.length > 0;
              const metricBadge = project.metric || project.category || "PRODUCTION";
              const metricStyle =
                project.metricStyle || "text-sky-600 bg-sky-50 border-sky-200";
              const cardContent = (
                <article className="monopoly-card rounded-xl overflow-hidden flex flex-col h-full">
                  <div className="h-48 w-full overflow-hidden border-b border-slate-200 bg-slate-950 relative">
                    {project.imageUrl ? (
                      <img
                        src={getMediaUrl(project.imageUrl)}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full p-5 flex flex-col justify-between bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.22),_#020617_70%)] text-white">
                        <div className="flex items-center justify-between font-mono-code text-[10px] text-sky-400">
                          <span>SYS_NODE // 0{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                            ACTIVE
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-3/4 rounded-full bg-sky-400/30" />
                          <div className="h-1.5 w-1/2 rounded-full bg-indigo-400/30" />
                          <div className="h-1.5 w-2/3 rounded-full bg-slate-700" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg font-bold text-[#0F172A]">{project.title}</h3>
                        <span
                          className={`font-mono-code text-xs font-semibold px-2 py-0.5 rounded border shrink-0 ${metricStyle}`}
                        >
                          {metricBadge}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {(project.techStack || []).slice(0, 4).map((tech: string) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-mono-code font-medium text-[#0F172A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );

              return isLive ? (
                <Link key={project.id} href={`/projects/${project.id}`} className="block h-full">
                  {cardContent}
                </Link>
              ) : (
                <div key={project.id} className="h-full">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>

        {/* Experience Timeline & Skills Matrix */}
        <section
          className="py-16 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-12"
          id="work"
        >
          {/* Experience Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono-code text-xs font-semibold tracking-widest text-sky-600 mb-2">
                CAREER MILESTONES
              </p>
              <h2 className="text-3xl sm:text-[2rem] font-bold tracking-[-0.02em] text-[#0F172A]">
                Experience
              </h2>
            </div>

            <div className="space-y-6 border-l border-slate-200 pl-6">
              {experiencesToShow.map((exp: any, idx: number) => (
                <div key={exp.id || idx} className="relative">
                  <span
                    className={`absolute -left-[30px] top-1.5 w-3 h-3 rounded-full border-2 border-white ${
                      idx === 0
                        ? "bg-sky-500 ring-1 ring-sky-500"
                        : "bg-white ring-1 ring-slate-300"
                    }`}
                  />
                  <div
                    className={`font-mono-code text-xs font-semibold ${
                      idx === 0 ? "text-sky-600" : "text-slate-500"
                    }`}
                  >
                    {exp.duration}
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] mt-1">{exp.role}</h3>
                  <p className="text-sm font-medium text-slate-500">{exp.company}</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="lg:col-span-7 space-y-6" id="skills">
            <div>
              <p className="font-mono-code text-xs font-semibold tracking-widest text-sky-600 mb-2">
                TECHNICAL STACK
              </p>
              <h2 className="text-3xl sm:text-[2rem] font-bold tracking-[-0.02em] text-[#0F172A]">
                Skills Matrix
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_GROUPS.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="monopoly-card rounded-xl overflow-hidden">
                    <div className="p-5 space-y-3">
                      <div className={`flex items-center gap-2 ${group.iconColor}`}>
                        <Icon size={18} />
                        <h3 className="font-bold text-sm text-[#0F172A]">{group.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-mono-code font-medium text-[#0F172A]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {liveSkills.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="font-mono-code text-[11px] font-semibold text-slate-400 mr-1">
                  CORE_STACK:
                </span>
                {liveSkills.map((skillName: string) => (
                  <span
                    key={skillName}
                    className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-mono-code text-slate-700"
                  >
                    {skillName}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Latest Engineering Blog Strip (shown when blog posts exist) */}
        {liveBlogs.length > 0 && (
          <section className="py-16 border-t border-slate-200" id="blog">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="font-mono-code text-xs font-semibold tracking-widest text-sky-600 mb-2">
                  ENGINEERING NOTES
                </p>
                <h2 className="text-3xl sm:text-[2rem] font-bold tracking-[-0.02em] text-[#0F172A]">
                  Latest Writing
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogsToShow.map((post: any, idx: number) => {
                const tag = post.tag || post.tags?.[0]?.toUpperCase() || "ENGINEERING";
                const tagColor =
                  post.tagColor ||
                  (idx === 0
                    ? "text-sky-600"
                    : idx === 1
                    ? "text-emerald-600"
                    : "text-red-600");
                const readTime = post.readTime || "5 min read";
                const href = post.slug ? `/blog/${post.slug}` : "#blog";

                return (
                  <Link
                    key={post.id || idx}
                    href={href}
                    className="monopoly-card rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono-code text-slate-500">
                          <span className={`font-semibold ${tagColor}`}>{tag}</span>
                          <span>{readTime}</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                          {post.title}
                        </h3>
                      </div>
                      <div className={`flex items-center gap-1 text-xs font-semibold ${tagColor}`}>
                        <span>Read article</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Clean Contact CTA Section */}
        <section className="py-16 border-t border-slate-200" id="contact">
          <div className="monopoly-card rounded-xl overflow-hidden">
            <div className="p-8 md:p-12 space-y-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <p className="font-mono-code text-xs font-semibold tracking-widest text-sky-600">
                    INITIATE COLLABORATION
                  </p>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A]">
                    Have a complex distributed system or AI product in mind?
                  </h2>
                  <p className="text-sm text-slate-600">
                    Open to advisory, architecture reviews, and select full-stack engineering
                    engagements.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsContactOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F172A] text-white font-semibold text-sm shadow-sm hover:bg-sky-600 active:scale-95 transition-all duration-200 shrink-0"
                >
                  <Mail size={16} />
                  <span>{isContactOpen ? "Close Form" : "Get in Touch"}</span>
                </button>
              </div>

              {isContactOpen && (
                <div className="pt-6 border-t border-slate-200">
                  <ContactForm onSuccess={() => setIsContactOpen(false)} />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 mt-8">
        <div className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-lg font-extrabold font-display text-[#0F172A]">NH.</span>
            <span className="text-sm text-slate-600">
              © {new Date().getFullYear()} {displayName}. All rights reserved.
            </span>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-[#0F172A] hover:border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="text-sky-600 font-semibold hover:text-[#0F172A] transition-colors">
              About
            </a>
            <a href="#skills" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Skills
            </a>
            <a href="#work" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Work
            </a>
            <a href="#projects" className="text-slate-600 font-medium hover:text-[#0F172A] transition-colors">
              Projects
            </a>
          </div>
        </div>
      </footer>

      <ResumePreview isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
