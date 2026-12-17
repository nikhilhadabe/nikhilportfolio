"use client";

import { useQuery, gql } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Calendar, Code2, Globe } from "lucide-react";
import { Loader2 } from "lucide-react";
import { Magnetic } from "@/components/Magnetic";

const GET_PROJECT = gql`
  query GetProject($id: ID!) {
    project(id: $id) {
      id
      title
      description
      techStack
      imageUrl
      liveUrl
      githubUrl
      content
      date
      category
    }
  }
`;

export default function ProjectDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { data, loading, error } = useQuery(GET_PROJECT, { variables: { id } });

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="animate-spin text-cyan-400" size={48} />
    </div>
  );

  if (error || !data?.project) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-black text-white uppercase italic">Project Not Found</h1>
      <button onClick={() => router.push('/')} className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white hover:text-black transition-all font-bold">
        RETURN HOME
      </button>
    </div>
  );

  const project = data.project;

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden pb-32">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/5 blur-[150px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 blur-[120px] rounded-full -z-10 -translate-x-1/2 translate-y-1/2"></div>

      {/* Header / Back Button */}
      <nav className="fixed top-0 left-0 w-full px-6 py-8 flex justify-between items-center z-50 mix-blend-difference">
        <button 
          onClick={() => router.back()}
          className="group flex items-center gap-4 text-xs font-black tracking-[0.3em] uppercase text-white/60 hover:text-white transition-all"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 group-hover:bg-white/5 transition-all">
            <ArrowLeft size={16} />
          </div>
          Back to Portfolio
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 md:pt-48 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex flex-wrap gap-3 mb-8">
                {project.techStack.map((tech: string) => (
                  <span key={tech} className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-cyan-400">
                    {tech}
                  </span>
                ))}
              </div>
              <h1 className="text-6xl md:text-[10rem] font-black tracking-tighter leading-[0.8] uppercase italic mb-10">
                {project.title}
              </h1>
              <p className="text-xl md:text-3xl text-white/50 font-light leading-relaxed max-w-4xl">
                {project.description}
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8 pb-4">
             <div className="flex flex-col gap-2 border-l border-white/10 pl-8">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Completed In</span>
                <span className="text-lg font-bold text-white uppercase italic">{project.date || "2024"}</span>
             </div>
             <div className="flex flex-col gap-2 border-l border-white/10 pl-8">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Category</span>
                <span className="text-lg font-bold text-cyan-400 uppercase italic">{project.category || "Development"}</span>
             </div>
             <div className="mt-8 flex flex-col gap-4">
               {project.liveUrl && (
                 <a href={project.liveUrl} target="_blank" className="w-full py-5 rounded-2xl bg-cyan-500 text-black font-black text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_40px_rgba(0,243,255,0.3)]">
                    LAUNCH SYSTEM <ExternalLink size={18} />
                 </a>
               )}
               {project.githubUrl && (
                 <a href={project.githubUrl} target="_blank" className="w-full py-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white hover:text-black font-black text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all">
                    VIEW SOURCE <Github size={18} />
                 </a>
               )}
             </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="mt-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="w-full aspect-[21/9] rounded-[3rem] overflow-hidden border border-white/10 relative shadow-2xl"
        >
          <img 
            src={project.imageUrl || "https://images.unsplash.com/photo-1517694712202?w=800"} 
            alt={project.title} 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="mt-32 px-6 max-w-5xl mx-auto">
        <div className="prose prose-invert prose-2xl max-w-none">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-[2px] w-24 bg-cyan-500/50"></div>
            <h2 className="text-[12px] font-black text-gray-400 uppercase tracking-[0.4em] m-0">Engineering Insights</h2>
          </div>
          
          <div className="text-gray-400 leading-relaxed font-light space-y-12">
             {project.content ? (
               <div className="whitespace-pre-wrap">
                 {project.content}
               </div>
             ) : (
               <div className="space-y-8">
                 <p>
                   {project.title} was architected with a primary focus on high-performance scalability and immersive user interaction. 
                   The core challenge centered around balancing complex backend orchestrations with a seamless, ultra-responsive frontend interface.
                 </p>
                 <p className="text-white font-medium">
                   Leveraging {project.techStack.join(', ')}, we implemented a strictly decoupled structure that adheres to the latest engineering benchmarks.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                    <div className="p-10 rounded-[2rem] bg-white/5 border border-white/5">
                       <h4 className="text-cyan-400 text-sm font-black uppercase mb-4 tracking-widest">Architectural Depth</h4>
                       <p className="text-lg leading-relaxed">Integrated custom middleware layers to handle real-time data ingestion and state synchronization.</p>
                    </div>
                    <div className="p-10 rounded-[2rem] bg-white/5 border border-white/5">
                       <h4 className="text-purple-400 text-sm font-black uppercase mb-4 tracking-widest">Visual Excellence</h4>
                       <p className="text-lg leading-relaxed">Crafted a meticulously polished UI/UX layer with specialized focus on motion fluidicity and micro-interactions.</p>
                    </div>
                 </div>
               </div>
             )}
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <section className="mt-48 px-6 text-center">
        <h3 className="text-4xl md:text-6xl font-black uppercase italic mb-12 text-white/20 tracking-tighter">NEXT PROJECT</h3>
        <button 
           onClick={() => router.push('/')}
           className="text-2xl md:text-4xl font-black text-cyan-400 hover:text-white transition-all uppercase tracking-widest"
        >
          RETURN TO HOME <span className="text-5xl md:text-7xl">↗</span>
        </button>
      </section>
    </main>
  );
}
