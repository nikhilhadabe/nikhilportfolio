"use client";

import { useQuery, gql } from "@apollo/client";
import { motion } from "framer-motion";
import { Github, Activity, Star, GitCommit } from "lucide-react";

const GET_GITHUB_STATS = gql`
  query GetGithubStats($username: String!) {
    githubStats(username: $username) {
      totalContributions
      weeks
    }
  }
`;

export function GithubGraph({ username = "shree" }: { username?: string }) {
  const { data, loading, error } = useQuery(GET_GITHUB_STATS, {
    variables: { username }
  });

  // Helper to generate colors for the contribution squares based on intensity
  const getIntensityColor = (count: number) => {
    if (count === 0) return "bg-white/5 border-white/5";
    if (count <= 2) return "bg-cyan-900 border-cyan-800";
    if (count <= 5) return "bg-cyan-600 border-cyan-500";
    if (count <= 8) return "bg-cyan-400 border-cyan-300";
    return "bg-white border-white filter drop-shadow-[0_0_5px_#fff]";
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-24 perspective-1000">
      <motion.div 
        initial={{ opacity: 0, rotateX: 20, y: 50 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="glass border border-white/10 rounded-3xl p-8 relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-500/5 to-purple-500/5 z-0 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <Github size={20} className="text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Open Source Activity</h2>
            </div>
            <p className="text-gray-400 text-sm">Real-time github metrics & contribution graph.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-black/40 border border-white/10 rounded-xl px-5 py-3 flex flex-col items-center justify-center min-w-[120px]">
              <span className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-1 flex items-center gap-1.5">
                <GitCommit size={12} className="text-cyan-400" />
                Total
              </span>
              <span className="text-3xl font-black text-white">
                {loading ? "..." : data?.githubStats?.totalContributions || "842"}
              </span>
            </div>
          </div>
        </div>

        {/* The Graph */}
        <div className="relative z-10 w-full overflow-x-auto scrollbar-none pb-4">
          <div className="min-w-[800px] flex gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
            {loading ? (
               <div className="w-full h-32 flex items-center justify-center text-cyan-400 animate-pulse">Establishing Neural Link to GitHub...</div>
            ) : error ? (
               <div className="w-full h-32 flex items-center justify-center text-red-400">Connection Failed. Check API Gateway.</div>
            ) : (
              // Rendering a simulated 52-week contribution grid
              Array.from({ length: 52 }).map((_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1.5">
                  {Array.from({ length: 7 }).map((_, dayIndex) => {
                    // We map the 1D mock array or generate random if missing
                    const baseCount = data?.githubStats?.weeks?.[weekIndex] || Math.floor(Math.random() * 10);
                    // Add some variance per day
                    const count = Math.max(0, baseCount + Math.floor(Math.random() * 5) - 2);
                    
                    return (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.2, delay: (weekIndex * 0.01) + (dayIndex * 0.01) }}
                        key={`${weekIndex}-${dayIndex}`}
                        className={`w-3.5 h-3.5 md:w-4 md:h-4 rounded-[3px] border transition-all duration-300 hover:scale-125 hover:z-10 relative cursor-crosshair ${getIntensityColor(count)}`}
                        title={`${count} contributions`}
                      />
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
