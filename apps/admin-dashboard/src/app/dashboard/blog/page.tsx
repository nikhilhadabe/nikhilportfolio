"use client";

import { useState } from "react";
import { Plus, Search, MoreVertical, Edit, Trash, Eye, Loader2, RefreshCcw } from "lucide-react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_BLOGS, DELETE_BLOG, CREATE_BLOG, UPDATE_BLOG } from "@/lib/graphql";
import { toast } from "sonner";
import { motion } from "framer-motion";
export default function BlogPage() {
  const { data, loading, error, refetch } = useQuery(GET_BLOGS);
  const [createBlog, { loading: creating }] = useMutation(CREATE_BLOG, {
    onCompleted: () => {
      toast.success("Article created successfully.");
      setIsModalOpen(false);
      resetForm();
      refetch();
    },
    onError: (err) => toast.error(`Error creating article: ${err.message}`)
  });

  const [updateBlog, { loading: updating }] = useMutation(UPDATE_BLOG, {
    onCompleted: () => {
      toast.success("Article updated successfully.");
      setIsModalOpen(false);
      resetForm();
      refetch();
    },
    onError: (err) => toast.error(`Error updating article: ${err.message}`)
  });

  const [deleteBlog] = useMutation(DELETE_BLOG, {
    onCompleted: () => {
      toast.success("Article deleted successfully.");
      refetch();
    },
    onError: (err) => toast.error(`Error deleting article: ${err.message}`)
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tags: "",
    category: "Technical",
    status: "published",
    date: ""
  });

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      tags: "",
      category: "Technical",
      status: "published",
      date: ""
    });
    setEditingId(null);
  };

  const handleEdit = (post: any) => {
    setEditingId(post.id);
    setFormData({
      title: post.title,
      content: post.content,
      tags: post.tags.join(", "),
      category: post.category || "Technical",
      status: post.status || "published",
      date: post.date || ""
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const variables = {
      ...formData,
      tags: formData.tags.split(",").map(s => s.trim()).filter(Boolean)
    };

    if (editingId) {
      await updateBlog({ variables: { id: editingId, ...variables } });
    } else {
      await createBlog({ variables });
    }
  };

  if (loading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin text-purple-400" size={48} /></div>;
  if (error) return <div className="p-8 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl font-mono text-xs">Error: {error.message}</div>;

  const posts = data?.blogPosts || [];
  const filteredPosts = posts.filter((p: any) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      await deleteBlog({ variables: { id } });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-black uppercase tracking-tight">Blog Posts</h1>
          <p className="text-sm text-neutral-600 mt-1">Manage your articles and thoughts</p>
        </div>
        <div className="flex gap-3">
          <button aria-label="Refresh blog posts" onClick={() => refetch()} className="p-2.5 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors">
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
            NEW POST
          </button>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-2xl relative"
          >
            <div className="p-6 border-b border-neutral-200 bg-neutral-50">
              <h2 className="text-lg font-bold text-black uppercase tracking-wider">{editingId ? "Edit Blog Post" : "Create Blog Post"}</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              <div>
                <label htmlFor="postTitle" className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Post Title</label>
                <input
                  id="postTitle"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                    <label htmlFor="postCategory" className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Category</label>
                    <select
                      id="postCategory"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 appearance-none"
                  >
                    <option value="Technical" className="bg-gray-900">Technical</option>
                    <option value="Personal" className="bg-gray-900">Personal</option>
                    <option value="Tutorial" className="bg-gray-900">Tutorial</option>
                    <option value="Case Study" className="bg-gray-900">Case Study</option>
                    <option value="Industry News" className="bg-gray-900">Industry News</option>
                  </select>
                </div>
                <div>
                    <label htmlFor="postStatus" className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Status</label>
                    <select
                      id="postStatus"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 appearance-none"
                  >
                    <option value="published" className="bg-gray-900">Published</option>
                    <option value="draft" className="bg-gray-900">Draft</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Publish Date</label>
                  <div className="flex gap-2">
                    <select
                      id="postMonth"
                      aria-label="Publish month"
                      value={formData.date.split(" ")[0]}
                      onChange={(e) => {
                        const year = formData.date.split(" ")[1] || "2024";
                        setFormData({...formData, date: `${e.target.value} ${year}`});
                      }}
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-purple-500/50 appearance-none bg-gray-900"
                    >
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <select
                      id="postYear"
                      aria-label="Publish year"
                      value={formData.date.split(" ")[1]}
                      onChange={(e) => {
                        const month = formData.date.split(" ")[0] || "Jan";
                        setFormData({...formData, date: `${month} ${e.target.value}`});
                      }}
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-3 text-xs text-white focus:outline-none focus:border-purple-500/50 appearance-none bg-gray-900"
                    >
                      {Array.from({length: 10}, (_, i) => 2020 + i).map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="postTags" className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Tags (Comma Separated)</label>
                  <input
                    id="postTags"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 font-mono"
                    placeholder="Engineering, Design, UI..."
                  />
                </div>
              </div>
              <div>
                <label htmlFor="postContent" className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Content (Markdown Supported)</label>
                <textarea
                  id="postContent"
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-purple-500/50 h-64 resize-none font-mono"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-[10px] font-black uppercase text-gray-500 hover:text-white transition-colors">CANCEL</button>
                <button type="submit" disabled={creating || updating} className="flex-[2] bg-purple-600 hover:bg-purple-500 text-white rounded-xl py-4 text-[10px] font-black uppercase shadow-[0_0_30px_rgba(188,19,254,0.2)] flex items-center justify-center gap-2">
                  {creating || updating ? <Loader2 size={16} className="animate-spin" /> : editingId ? "SAVE CHANGES" : "PUBLISH POST"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
            <input
              type="text"
              placeholder="Search archive..."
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
              <th className="px-6 py-4">Post Title</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {filteredPosts.map((post: any) => (
              <tr key={post.id} className="hover:bg-neutral-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-black group-hover:underline">{post.title}</span>
                    <span className="text-[11px] text-neutral-500 mt-0.5 font-mono-code uppercase">{post.category || "Unclassified"}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`flex items-center gap-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider ${post.status === 'published' ? 'text-emerald-700' : 'text-amber-700'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${post.status === 'published' ? 'bg-emerald-600' : 'bg-amber-600'}`} />
                    {post.status || 'ONLINE'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((tag: string) => (
                      <span key={tag} className="text-[10px] text-black bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded font-mono-code">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-neutral-500 font-mono-code">
                  {post.date || new Date(post.publishedAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3 text-neutral-500">
                    <button onClick={() => handleEdit(post)} className="hover:text-black transition-colors" title="Edit"><Edit size={16} /></button>
                    <button
                      onClick={() => handleDelete(post.id)}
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
        {filteredPosts.length === 0 && (
          <div className="py-16 text-center text-neutral-500 text-sm">
            No blog posts found.
          </div>
        )}
      </div>
    </div>
  );
}
