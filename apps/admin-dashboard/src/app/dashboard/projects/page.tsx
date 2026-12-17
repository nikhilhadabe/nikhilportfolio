"use client";

import { useState } from "react";
import { Plus, Search, MoreVertical, Edit, Trash, ExternalLink, Loader2, RefreshCcw, X } from "lucide-react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PROJECTS, DELETE_PROJECT, CREATE_PROJECT, UPDATE_PROJECT } from "@/lib/graphql";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsPage() {
  const { data, loading, error, refetch } = useQuery(GET_PROJECTS);
  
  const [deleteProject] = useMutation(DELETE_PROJECT, {
    onCompleted: () => {
      toast.success("Project deleted successfully.");
      refetch();
    },
    onError: (err) => toast.error(`Error deleting project: ${err.message}`)
  });

  const [createProject, { loading: creating }] = useMutation(CREATE_PROJECT, {
    onCompleted: () => {
      toast.success("Project created successfully.");
      setIsModalOpen(false);
      resetForm();
      refetch();
    },
    onError: (err) => toast.error(`Error creating project: ${err.message}`)
  });

  const [updateProject, { loading: updating }] = useMutation(UPDATE_PROJECT, {
    onCompleted: () => {
      toast.success("Project updated successfully.");
      setIsModalOpen(false);
      resetForm();
      refetch();
    },
    onError: (err) => toast.error(`Error updating project: ${err.message}`)
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    techStack: "",
    category: "work",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    content: "Project documentation pending...",
    isFeatured: false,
    date: "",
    startDate: "",
    endDate: "",
    status: "Completed"
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      techStack: "",
      category: "work",
      githubUrl: "",
      liveUrl: "",
      imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      content: "Project documentation pending...",
      isFeatured: false,
      date: "",
      startDate: "",
      endDate: "",
      status: "Completed"
    });
    setEditingId(null);
  };

  const handleEdit = (project: any) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(", "),
      category: project.category,
      githubUrl: project.githubUrl || "",
      liveUrl: project.liveUrl || "",
      imageUrl: project.imageUrl || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      content: project.content || "Project documentation pending...",
      isFeatured: project.isFeatured,
      date: project.date || "",
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      status: project.status || "Completed"
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const variables = {
      ...formData,
      techStack: formData.techStack.split(",").map(s => s.trim()).filter(Boolean)
    };

    if (editingId) {
      await updateProject({ variables: { id: editingId, ...variables } });
    } else {
      await createProject({ variables });
    }
  };

  if (loading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-cyan-400" size={48} /></div>;
  if (error) return <div className="p-8 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl font-mono text-xs">Error: {error.message}</div>;

  const projects = data?.projects || [];
  const filteredProjects = projects.filter((p: any) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteProject({ variables: { id } });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-black uppercase tracking-tight">Projects</h1>
          <p className="text-sm text-neutral-600 mt-1">Manage your portfolio projects</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => refetch()} className="p-2.5 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors">
            <RefreshCcw size={18} />
          </button>
          <button 
            onClick={() => {
              resetForm();
              setIsModalOpen(true);
            }}
            className="bg-black hover:bg-neutral-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors"
          >
            <Plus size={18} />
            ADD PROJECT
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                title="Close"
              >
                <X size={24} />
              </button>

              <div className="p-6 border-b border-white/5 bg-black/40">
                <h2 className="text-lg font-bold text-white uppercase tracking-[0.2em]">
                  {editingId ? "Edit Project" : "New Project"}
                </h2>
                <p className="text-[10px] text-gray-500 font-mono mt-1">Status: {editingId ? `ID: ${editingId.slice(-6)}` : "Online"}</p>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Project Title</label>
                    <input 
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all font-mono" 
                      placeholder="E.g. E-commerce Platform"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Short Description</label>
                    <textarea 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 h-20 resize-none transition-all leading-relaxed" 
                      placeholder="Provide a high-level summary..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Project Content (Markdown)</label>
                    <textarea 
                      required
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-cyan-500/50 h-40 resize-none transition-all leading-relaxed font-mono" 
                      placeholder="# Project Details..."
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
                    >
                      <option value="work" className="bg-gray-900">Commercial Work</option>
                      <option value="experiment" className="bg-gray-900">Experiments</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Start Date</label>
                      <div className="flex gap-2">
                        <select 
                          value={formData.startDate.split(" ")[0]}
                          onChange={(e) => {
                            const year = formData.startDate.split(" ")[1] || "2024";
                            setFormData({...formData, startDate: `${e.target.value} ${year}`});
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 appearance-none bg-gray-900"
                        >
                          {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <select 
                          value={formData.startDate.split(" ")[1]}
                          onChange={(e) => {
                            const month = formData.startDate.split(" ")[0] || "Jan";
                            setFormData({...formData, startDate: `${month} ${e.target.value}`});
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 appearance-none bg-gray-900"
                        >
                          {Array.from({length: 10}, (_, i) => 2020 + i).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">End Date (or Completed Date)</label>
                      <div className="flex gap-2">
                        <select 
                          value={formData.endDate.split(" ")[0]}
                          onChange={(e) => {
                            const year = formData.endDate.split(" ")[1] || "2024";
                            setFormData({...formData, endDate: `${e.target.value} ${year}`, date: `${e.target.value} ${year}`});
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 appearance-none bg-gray-900"
                        >
                          {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <select 
                          value={formData.endDate.split(" ")[1]}
                          onChange={(e) => {
                            const month = formData.endDate.split(" ")[0] || "Jan";
                            setFormData({...formData, endDate: `${month} ${e.target.value}`, date: `${month} ${e.target.value}`});
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 appearance-none bg-gray-900"
                        >
                          {Array.from({length: 10}, (_, i) => 2020 + i).map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
                    >
                      <option value="Completed" className="bg-gray-900">Completed</option>
                      <option value="In Progress" className="bg-gray-900">In Progress</option>
                      <option value="On Hold" className="bg-gray-900">On Hold</option>
                      <option value="Planning" className="bg-gray-900">Planning</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Featured Project</label>
                    <select 
                      value={formData.isFeatured ? "true" : "false"}
                      onChange={(e) => setFormData({...formData, isFeatured: e.target.value === "true"})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 appearance-none"
                    >
                      <option value="false" className="bg-gray-900">Standard</option>
                      <option value="true" className="bg-gray-900">Featured</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Tech Stack (Comma Separated)</label>
                    <input 
                      value={formData.techStack}
                      onChange={(e) => setFormData({...formData, techStack: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 font-mono" 
                      placeholder="React, Next.js, GraphQL, Tailwind..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Image URL</label>
                    <input 
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50 font-mono" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">GitHub Repository</label>
                    <input 
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({...formData, githubUrl: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Live Deployment</label>
                    <input 
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({...formData, liveUrl: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500/50" 
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    CANCEL
                  </button>
                  <button 
                    type="submit"
                    disabled={creating || updating}
                    className="flex-[2] py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,243,255,0.2)]"
                  >
                    {creating || updating ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      editingId ? "SAVE CHANGES" : "CREATE PROJECT"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
            <input 
              type="text" 
              placeholder="Search projects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm text-black focus:outline-none focus:border-black transition-colors placeholder:text-neutral-400"
            />
          </div>
          <div className="flex items-center gap-2 font-mono-code text-[10px] text-black font-semibold bg-white px-3 py-1.5 rounded-full border border-neutral-200 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
            SYSTEM_ONLINE
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-neutral-50 text-neutral-500 font-mono-code text-[10px] uppercase tracking-wider font-semibold border-b border-neutral-200">
            <tr>
              <th className="px-6 py-4">Project Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Timeline</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredProjects.map((project: any) => (
              <tr key={project.id} className="hover:bg-neutral-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-black group-hover:underline">{project.title}</span>
                    <span className="text-xs text-neutral-500 mt-0.5 truncate max-w-xs">{project.description}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-neutral-100 text-neutral-700 border border-neutral-200 px-2 py-0.5 rounded font-mono-code text-[10px] font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-neutral-500 font-mono-code">{project.startDate} - {project.endDate}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono-code text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase w-fit">{project.status}</span>
                    {project.isFeatured && (
                      <span className="font-mono-code text-[10px] font-semibold text-amber-700 uppercase tracking-wider">Featured</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-4 text-neutral-500">
                    <button 
                      onClick={() => handleEdit(project)}
                      className="hover:text-black transition-colors" 
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(project.id)}
                      className="hover:text-red-600 transition-colors" 
                      title="Delete"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-neutral-500 text-sm">
            No projects found in this view.
          </div>
        )}
      </div>
    </div>
  );
}
