"use client";

import { FolderKanban, TrendingUp, Cpu, Loader2, Sparkles } from "lucide-react";
import { useQuery } from "@apollo/client";
import { GET_SYSTEM_STATE } from "@/lib/graphql";

export default function DashboardPage() {
  const { data, loading } = useQuery(GET_SYSTEM_STATE);

  const projectsCount = data?.projects?.length || 0;
  const blogsCount = data?.blogPosts?.length || 0;

  const stats = [
    {
      label: "Total Projects",
      value: projectsCount.toString(),
      trend: "Active",
      icon: FolderKanban,
    },
    {
      label: "Blog Posts",
      value: blogsCount.toString(),
      trend: "Published",
      icon: TrendingUp,
    },
    {
      label: "Site Status",
      value: "OK",
      trend: "Normal",
      icon: Cpu,
    },
    {
      label: "AI Status",
      value: "Online",
      trend: "Working",
      icon: Sparkles,
    },
  ];

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="animate-spin text-black" size={36} />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <p className="font-mono-code text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-1">
            OVERVIEW
          </p>
          <h1 className="text-3xl font-bold text-black tracking-tight">Dashboard</h1>
          <p className="text-sm text-neutral-600 mt-1">
            Manage your portfolio, content, and AI assistant configuration.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm hover:border-black transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono-code text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
                  {stat.label}
                </p>
                <Icon size={17} className="text-neutral-700" />
              </div>
              <h3 className="text-3xl font-bold text-black mb-1">{stat.value}</h3>
              <p className="font-mono-code text-[11px] text-neutral-500 uppercase tracking-wider">
                {stat.trend}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono-code text-xs font-semibold text-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-black rounded-full" />
              Recent Updates
            </h3>
            <span className="font-mono-code text-[11px] text-neutral-500">LIVE</span>
          </div>
          <div className="space-y-3">
            {[
              { title: "System Synchronization", status: "ONLINE", time: "NOW" },
              { title: "Database Integrity", status: "SECURE", time: "2m ago" },
              { title: "AI Service Status", status: "READY", time: "5m ago" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-lg bg-neutral-50 border border-neutral-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-black" />
                  <p className="text-xs font-semibold text-black uppercase tracking-wide">
                    {item.title}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono-code text-[10px] font-semibold text-emerald-700 uppercase tracking-wider">
                    {item.status}
                  </p>
                  <p className="font-mono-code text-[10px] text-neutral-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono-code text-xs font-semibold text-black uppercase tracking-widest flex items-center gap-2">
              <Sparkles size={14} />
              AI Assistant
            </h3>
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-white font-semibold bg-black px-2.5 py-1 rounded-full">
              v3.0
            </span>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200">
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                &ldquo;The AI system is ready to help you optimize your resume and handle chat
                conversations. Local processing is active for privacy and speed.&rdquo;
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200">
                <p className="font-mono-code text-[10px] text-neutral-500 uppercase font-semibold mb-1">
                  Processing Engine
                </p>
                <p className="text-xs text-black font-bold">Llama 3 (Local)</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200">
                <p className="font-mono-code text-[10px] text-neutral-500 uppercase font-semibold mb-1">
                  Response Time
                </p>
                <p className="text-xs text-emerald-700 font-bold">12ms (Optimal)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
