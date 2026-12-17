"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Magnetic } from "./Magnetic";
import { X, Github, ExternalLink, Calendar, Code2 } from "lucide-react";
import { getMediaUrl } from "@/lib/media";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    desc: string;
    tech: string[];
    image?: string;
    liveUrl?: string;
    githubUrl?: string;
    date?: string;
    content?: string;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* The Main Card */}
      <motion.div
        onClick={() => router.push(`/projects/${project.id}`)}
        whileHover={{ scale: 1.01 }}
        className="group relative rounded-[2.5rem] overflow-hidden glass aspect-video flex flex-col justify-end p-8 md:p-12 border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 transition-all duration-700 cursor-pointer"
      >
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"></div>
      
      {/* Background Image if exists */}
      {project.image && (
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-1000 opacity-40"
          style={{ backgroundImage: `url(${getMediaUrl(project.image)})` }}
        ></div>
      )}

      <div className="relative z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-expo">
        <div className="flex justify-between items-start mb-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[9px] px-2 py-1 rounded-full bg-white/10 text-white/60 font-black uppercase tracking-widest border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>
          {project.date && (
            <span className="text-[10px] text-[var(--color-primary)] font-mono font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              [{project.date.toUpperCase()}]
            </span>
          )}
        </div>
        
        <h4 className="text-3xl md:text-5xl font-black mb-4 group-hover:text-[var(--color-primary)] transition-colors tracking-tighter uppercase italic leading-none text-[var(--color-text-primary)]">
          {project.title}
        </h4>
        <p className="text-[var(--color-text-secondary)] text-sm md:text-lg font-light leading-relaxed max-w-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 line-clamp-3">
          {project.desc}
        </p>
        
        <div className="mt-8 flex gap-6" onClick={(e) => e.stopPropagation()}>
          {project.liveUrl && (
            <Magnetic strength={0.2}>
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-primary)] flex items-center gap-2 group-hover:translate-x-1 transition-transform"
              >
                Launch_System <span className="text-xl">→</span>
              </a>
            </Magnetic>
          )}
          {project.githubUrl && (
            <Magnetic strength={0.2}>
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] flex items-center gap-2 transition-all"
              >
                GitHub_Repo <span className="text-xl">⬢</span>
              </a>
            </Magnetic>
          )}
        </div>
      </div>
      </motion.div>

      {/* The Detailed Project Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl max-h-[90vh] bg-[var(--color-background)] border border-[var(--color-border)] rounded-[2rem] overflow-hidden shadow-[0_0_100px_var(--glow-primary)] flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={20} />
              </button>

              {/* Left Side: Image & Links */}
              <div className="w-full md:w-2/5 md:h-full flex flex-col border-r border-white/5 bg-black/40 relative">
                <div 
                  className="w-full aspect-square md:flex-1 bg-cover bg-center"
                  style={{ backgroundImage: `url(${getMediaUrl(project.image) || 'https://images.unsplash.com/photo-1517694712202?w=800'})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent/50"></div>
                </div>
                
                <div className="p-8 md:p-12 relative z-10 -mt-20 md:mt-0 flex flex-col justify-end">
                  <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tighter leading-none">{project.title}</h2>
                  
                  <div className="flex flex-col gap-4 mt-8">
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 px-6 rounded-xl bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)] border border-[var(--color-primary)]/20 text-[var(--color-primary)] hover:text-[var(--color-background)] font-black text-xs tracking-[0.2em] uppercase flex items-center justify-between transition-all group"
                      >
                        Launch Application
                        <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 px-6 rounded-xl bg-[var(--color-text-primary)]/5 hover:bg-[var(--color-text-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:text-[var(--color-background)] font-black text-xs tracking-[0.2em] uppercase flex items-center justify-between transition-all group"
                      >
                        GitHub Repository
                        <Github size={16} className="group-hover:scale-110 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Side: Details & Content */}
              <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col gap-10">
                <div className="flex flex-col gap-6">
                  <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs font-bold tracking-widest uppercase text-gray-500">
                    {project.date && (
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-[var(--color-primary)]" />
                        {project.date}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Code2 size={14} className="text-[var(--color-secondary)]" />
                      {project.tech.length} Technologies
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Tech Stack Hierarchy</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-xs font-bold text-gray-300 uppercase tracking-widest">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="w-full h-px bg-white/5"></div>

                <div className="prose prose-invert prose-p:text-gray-400 prose-headings:text-white prose-a:text-cyan-400 max-w-none pb-12">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Detailed Implementation</h4>
                  {project.content ? (
                    <div className="whitespace-pre-wrap text-sm leading-loose">
                      {project.content}
                    </div>
                  ) : (
                    <p className="italic text-gray-600">Additional documentation is currently being synchronized...</p>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
