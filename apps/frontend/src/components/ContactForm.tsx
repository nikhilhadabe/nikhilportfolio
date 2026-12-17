"use client";

import { useState } from "react";
import { useMutation, gql } from "@apollo/client";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";

const SEND_MESSAGE = gql`
  mutation SendMessage($name: String!, $email: String!, $message: String!) {
    sendMessage(name: $name, email: $email, message: $message) {
      id
      status
    }
  }
`;

export function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sendMessage, { loading }] = useMutation(SEND_MESSAGE, {
    onCompleted: () => {
      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(`Error: ${err.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill out all fields.");
      return;
    }
    await sendMessage({ variables: formData });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-sky-600 transition-colors text-[#0F172A] placeholder-slate-400"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Your Email
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-sky-600 transition-colors text-[#0F172A] placeholder-slate-400"
            placeholder="john@example.com"
          />
        </div>
      </div>
      <div>
        <label className="block font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          Message
        </label>
        <textarea
          required
          value={formData.message}
          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-sky-600 transition-colors h-28 resize-none text-[#0F172A] placeholder-slate-400"
          placeholder="Tell me about your architecture, timeline, or goals..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F172A] text-white font-semibold text-sm shadow-sm hover:bg-sky-600 disabled:opacity-60 active:scale-95 transition-all duration-200"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        <span>{loading ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
