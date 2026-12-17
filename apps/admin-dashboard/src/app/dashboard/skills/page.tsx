"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_SKILLS, CREATE_SKILL, UPDATE_SKILL, DELETE_SKILL } from "@/lib/graphql";
import { Loader2, Zap, Save, Plus, Trash2, Wand2, Eye, EyeOff, Search, MoveUp, MoveDown, Globe, FileText } from "lucide-react";
import { toast } from "sonner";
import { getMediaUrl } from "@/lib/media";
import Cookies from "js-cookie";

export default function SkillsManagementPage() {
  const { data, loading, refetch } = useQuery(GET_SKILLS);
  const [createSkill] = useMutation(CREATE_SKILL);
  const [updateSkillMutation] = useMutation(UPDATE_SKILL);
  const [deleteSkillMutation] = useMutation(DELETE_SKILL);

  const [skills, setSkills] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [isSaving, setIsSaving] = useState<string | null>(null);

  useEffect(() => {
    if (data?.skills) {
      setSkills(data.skills.map((s: any) => ({ ...s, __typename: undefined })));
    }
  }, [data]);

  const handleAddSkill = async () => {
    try {
      await createSkill({
        variables: {
          name: "New Skill",
          level: 80,
          category: "General",
          icon: "",
          isVisible: true,
          showOnPortfolio: true,
          showOnResume: false,
          order: skills.length + 1
        }
      });
      toast.success("Skill created");
      refetch();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleUpdate = async (id: string, updates: any) => {
    setIsSaving(id);
    try {
      await updateSkillMutation({
        variables: { id, ...updates }
      });
      toast.success("Updated");
      refetch();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsSaving(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      await deleteSkillMutation({ variables: { id } });
      toast.success("Skill deleted");
      refetch();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const categories = ["All", ...Array.from(new Set(skills.map(s => s.category)))];

  const filteredSkills = skills.filter(s => 
    (filterCategory === "All" || s.category === filterCategory) &&
    (s.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading && !skills.length) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin" size={48} style={{ color: "var(--color-primary)" }} /></div>;

  return (
    <div className="max-w-6xl">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tighter" style={{ color: "var(--color-text-primary)" }}>Skills Management</h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>CURATE YOUR ENGINEERING STACK FOR THE PORTFOLIO</p>
        </div>
        <button 
          onClick={handleAddSkill}
          className="px-6 py-3 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_var(--glow-primary)]"
          style={{ backgroundColor: "var(--button-bg)", color: "var(--button-text)" }}
        >
          <Plus size={16} /> NEW SKILL
        </button>
      </div>

      {/* Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="relative col-span-1 border rounded-xl overflow-hidden" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" size={16} style={{ color: "var(--color-text-primary)" }} />
          <input 
            type="text" 
            placeholder="Search skills..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent pl-10 pr-4 py-3 text-sm focus:outline-none"
            style={{ color: "var(--color-text-primary)" }}
          />
        </div>
        <div className="col-span-2 flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filterCategory === cat ? 'bg-white text-black' : 'bg-white/5 text-gray-500 hover:text-white border border-white/5'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => (
          <div 
            key={skill.id} 
            className="border rounded-2xl p-6 relative group transition-all"
            style={{ 
              backgroundColor: "var(--color-surface)", 
              borderColor: (skill.showOnPortfolio === false && skill.showOnResume === false) ? "rgba(255,255,255,0.05)" : "var(--color-border)",
              opacity: (skill.showOnPortfolio === false && skill.showOnResume === false) ? 0.6 : 1
            }}
          >
            {isSaving === skill.id && (
              <div className="absolute top-4 right-4 animate-spin text-[var(--color-primary)]">
                <Loader2 size={16} />
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-6">
              {/* Icon Upload Container */}
              <div className="relative w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center overflow-hidden border border-white/5 group-hover:border-[var(--color-primary)]/30 transition-colors">
                {skill.icon ? (
                  <img src={getMediaUrl(skill.icon)} className="w-full h-full object-contain p-2" />
                ) : (
                  <Zap size={24} className="opacity-20" style={{ color: "var(--color-text-primary)" }} />
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer">
                  <input 
                    type="file" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const formData = new FormData();
                        formData.append('file', file);
                        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
                        try {
                          const res = await fetch(`${API_URL}/upload`, {
                            method: "POST",
                            headers: { Authorization: `Bearer ${Cookies.get("adminToken")}` },
                            body: formData
                          });
                          const json = await res.json();
                          const uploadedPath = json.url || json.data?.filePath;
                          if (uploadedPath) {
                            handleUpdate(skill.id, { icon: uploadedPath });
                          }
                        } catch (err) {
                          toast.error("Upload failed");
                        }
                      }
                    }}
                  />
                  <Wand2 size={16} style={{ color: "var(--color-primary)" }} />
                  <span className="text-[8px] font-black mt-1">UPLOAD</span>
                </div>
              </div>

              <div className="flex-1">
                <input 
                  defaultValue={skill.name}
                  onBlur={(e) => {
                    if (e.target.value !== skill.name) {
                      handleUpdate(skill.id, { name: e.target.value });
                    }
                  }}
                  className="w-full bg-transparent font-black tracking-widest text-sm focus:outline-none mb-1"
                  style={{ color: "var(--color-text-primary)" }}
                  placeholder="Skill Name"
                />
                <input 
                  defaultValue={skill.category}
                  onBlur={(e) => {
                    if (e.target.value !== skill.category) {
                      handleUpdate(skill.id, { category: e.target.value });
                    }
                  }}
                  className="w-full bg-transparent text-[10px] uppercase font-bold tracking-widest focus:outline-none opacity-40 hover:opacity-100 transition-opacity"
                  style={{ color: "var(--color-primary)" }}
                  placeholder="Category (e.g. Frontend)"
                />
              </div>
            </div>

            {/* Stats Editor Hidden as requested */}

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex gap-4">
                <button 
                  onClick={() => handleUpdate(skill.id, { showOnPortfolio: !skill.showOnPortfolio })}
                  className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all ${skill.showOnPortfolio === false ? 'text-gray-500' : 'text-cyan-400'}`}
                  title="Toggle visibility on Portfolio"
                >
                  <Globe size={14} />
                  {skill.showOnPortfolio === false ? 'Hidden' : 'Portfolio'}
                </button>
                <div className="w-[1px] h-4 bg-white/10"></div>
                <button 
                  onClick={() => handleUpdate(skill.id, { showOnResume: !skill.showOnResume })}
                  className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all ${skill.showOnResume === false ? 'text-gray-500' : 'text-purple-400'}`}
                  title="Toggle inclusion in Resume"
                >
                  <FileText size={14} />
                  {skill.showOnResume === false ? 'Hidden' : 'Resume'}
                </button>
              </div>
              
              <button 
                onClick={() => handleDelete(skill.id)}
                className="text-red-500/40 hover:text-red-500 transition-colors p-2"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredSkills.length === 0 && (
        <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-2xl">
          <Zap size={48} className="mx-auto opacity-10 mb-4" />
          <p className="text-gray-500 font-bold uppercase tracking-widest">No skills found. Start adding your arsenal!</p>
        </div>
      )}
    </div>
  );
}
