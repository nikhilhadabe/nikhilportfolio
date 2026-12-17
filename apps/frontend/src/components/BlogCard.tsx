"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { X, Calendar, Tag, ArrowUpRight } from "lucide-react";

interface BlogCardProps {
  post: {
    id: string;
    title: string;
    content: string;
    tags: string[];
    publishedAt: string;
    slug: string;
  };
}

export function BlogCard({ post }: BlogCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const formattedDate = new Date(parseInt(post.publishedAt) || post.publishedAt).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return (
    <>
      {/* The Main Card */}
      <motion.div 
        onClick={() => router.push(`/blog/${post.slug}`)}
        whileHover={{ y: -5 }}
        className="group p-8 rounded-3xl bg-[var(--color-surface)]/40 border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-secondary)]/30 transition-all cursor-pointer flex flex-col justify-between min-h-[250px]"
      >
        <div>
          <div className="flex gap-2 mb-6">
            {post.tags.map((tag: string) => (
              <span key={tag} className="text-[10px] text-[var(--color-secondary)] bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 px-2 py-1 rounded uppercase tracking-widest font-bold">
                {tag}
              </span>
            ))}
          </div>
          <h4 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 group-hover:text-[var(--color-secondary)] transition-colors leading-tight">
            {post.title}
          </h4>
          <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2 leading-relaxed">
            {post.content}
          </p>
        </div>
        <div className="mt-8 flex justify-between items-center pt-6 border-t border-white/5">
          <span className="text-xs text-[var(--color-text-secondary)] font-bold uppercase tracking-widest">
            {formattedDate}
          </span>
          <span className="text-[var(--color-secondary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </motion.div>

      {/* The Detailed Blog Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl max-h-[90vh] bg-[var(--color-background)] border border-[var(--color-border)] rounded-[2rem] overflow-hidden shadow-[0_0_100px_var(--glow-secondary)] flex flex-col relative"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto custom-scrollbar p-8 md:p-16">
                <div className="flex flex-wrap gap-3 mb-8">
                  {post.tags.map(tag => (
                    <div key={tag} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 text-[10px] font-black text-[var(--color-secondary)] uppercase tracking-widest">
                      <Tag size={10} />
                      {tag}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">
                    <Calendar size={10} />
                    {formattedDate}
                  </div>
                </div>

                <h2 className="text-4xl md:text-6xl font-black mb-10 text-[var(--color-text-primary)] leading-tight uppercase italic tracking-tighter">
                  {post.title}
                </h2>

                <div className="w-full h-px bg-white/5 mb-12"></div>

                <div className="prose prose-invert prose-p:text-[var(--color-text-secondary)] prose-headings:text-[var(--color-text-primary)] prose-strong:text-[var(--color-secondary)] prose-a:text-[var(--color-secondary)] max-w-none pb-12">
                  <div className="whitespace-pre-wrap text-lg leading-relaxed text-[var(--color-text-secondary)]">
                    {post.content}
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
