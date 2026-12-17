"use client";

import { useQuery, gql } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag, Share2, Clock } from "lucide-react";
import { Loader2 } from "lucide-react";

const GET_BLOG_POST = gql`
  query GetBlogPost($slug: String!) {
    blogPost(slug: $slug) {
      id
      title
      content
      tags
      publishedAt
      slug
      category
    }
  }
`;

export default function BlogDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const { data, loading, error } = useQuery(GET_BLOG_POST, { variables: { slug } });

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="animate-spin text-purple-400" size={48} />
    </div>
  );

  if (error || !data?.blogPost) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-black text-white uppercase italic">Article Not Found</h1>
      <button onClick={() => router.push('/')} className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white hover:text-black transition-all font-bold">
        RETURN HOME
      </button>
    </div>
  );

  const post = data.blogPost;
  const formattedDate = new Date(parseInt(post.publishedAt) || post.publishedAt).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden pb-32">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-500/5 blur-[120px] rounded-full -z-10 -translate-x-1/2 -translate-y-1/2"></div>
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full px-6 py-8 flex justify-between items-center z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
        <button 
          onClick={() => router.back()}
          className="group flex items-center gap-4 text-xs font-black tracking-[0.3em] uppercase text-white/60 hover:text-white transition-all"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <div className="hidden md:flex gap-6 mt-1">
           <button className="text-gray-500 hover:text-white transition-colors"><Share2 size={18} /></button>
        </div>
      </nav>

      <article className="pt-48 px-6 max-w-4xl mx-auto">
        <header className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-3 mb-8">
              {post.tags.map((tag: string) => (
                <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  {tag}
                </span>
              ))}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-[1.1] uppercase italic">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-[11px] font-black tracking-[0.2em] text-gray-500 uppercase">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-purple-400" />
                {formattedDate}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-purple-400" />
                5 Min Read
              </div>
              <div className="flex items-center gap-2">
                <Tag size={14} className="text-purple-400" />
                {post.category || "General"}
              </div>
            </div>
          </motion.div>
        </header>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="prose prose-invert prose-2xl max-w-none text-gray-400 leading-relaxed font-light"
        >
          <div className="whitespace-pre-wrap">
            {post.content}
          </div>
        </motion.div>

        {/* Post Footer */}
        <footer className="mt-24 pt-12 border-t border-white/10 flex flex-col items-center gap-12">
           <div className="text-center">
              <p className="text-xs font-black text-gray-600 uppercase tracking-[0.4em] mb-4">Written by</p>
              <h4 className="text-2xl font-black uppercase italic tracking-widest text-white">Nikhil Hadabe</h4>
           </div>
           
           <button 
             onClick={() => router.push('/')}
             className="px-10 py-4 rounded-2xl border border-white/10 hover:border-purple-400/50 hover:bg-purple-400/5 transition-all text-xs font-black tracking-[0.3em] uppercase"
           >
             Return Home
           </button>
        </footer>
      </article>
    </main>
  );
}
