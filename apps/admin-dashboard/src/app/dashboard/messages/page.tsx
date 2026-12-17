"use client";

import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_MESSAGES, MARK_MESSAGE_AS_READ, DELETE_MESSAGE } from "@/lib/graphql-messages";
import { Mail, MailOpen, Trash2, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function MessagesPage() {
  const { data, loading, error, refetch } = useQuery(GET_MESSAGES, { fetchPolicy: 'no-cache' });
  const [markAsRead] = useMutation(MARK_MESSAGE_AS_READ, {
    onCompleted: () => refetch(),
    onError: (err) => toast.error(`Error: ${err.message}`)
  });
  const [deleteMessage] = useMutation(DELETE_MESSAGE, {
    onCompleted: () => {
      toast.success("Message deleted");
      refetch();
    },
    onError: (err) => toast.error(`Error: ${err.message}`)
  });

  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);

  if (loading) return <div className="flex h-96 items-center justify-center"><Loader2 className="animate-spin" size={48} style={{ color: "var(--color-primary)" }} /></div>;
  if (error) return <div className="text-red-500">Error loading messages: {error.message}</div>;

  const messages = data?.messages || [];

  const handleRead = async (msg: any) => {
    setSelectedMessage(msg);
    if (msg.status === 'Unread') {
      await markAsRead({ variables: { id: msg.id } });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this message?")) {
      await deleteMessage({ variables: { id } });
      if (selectedMessage?.id === id) setSelectedMessage(null);
    }
  };

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold uppercase tracking-tighter" style={{ color: "var(--color-text-primary)" }}>Inbox</h1>
        <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Manage contact form submissions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List - Left Side */}
        <div className="lg:col-span-1 border rounded-2xl flex flex-col overflow-hidden h-[70vh]" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "var(--color-border)" }}>
            <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2" style={{ color: "var(--color-primary)" }}>
              <Mail size={14} /> All Messages
            </h3>
            <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ color: "var(--color-background)", backgroundColor: "var(--color-primary)" }}>
              {messages.length}
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto w-[calc(100%+1px)] border-r" style={{ borderColor: "var(--color-border)" }}>
            {messages.length === 0 ? (
              <div className="p-8 text-center" style={{ color: "var(--color-text-secondary)" }}>
                <CheckCircle2 size={32} className="mx-auto mb-3 opacity-20" />
                <p className="text-sm font-bold">Inbox Zero</p>
                <p className="text-xs mt-1">No new messages.</p>
              </div>
            ) : (
              messages.map((msg: any) => (
                <div 
                  key={msg.id} 
                  onClick={() => handleRead(msg)}
                  className={`p-4 border-b cursor-pointer transition-all hover:brightness-125 ${selectedMessage?.id === msg.id ? 'opacity-100' : 'opacity-70'}`}
                  style={{ 
                    borderColor: "var(--color-border)", 
                    backgroundColor: selectedMessage?.id === msg.id ? "color-mix(in srgb, var(--color-primary) 10%, transparent)" : "transparent",
                    borderLeft: msg.status === 'Unread' ? "3px solid var(--color-primary)" : "3px solid transparent" 
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold truncate pr-3" style={{ color: "var(--color-text-primary)" }}>{msg.name}</h4>
                    {msg.status === 'Unread' && (
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--color-primary)", boxShadow: "0 0 10px var(--glow-primary)" }}></span>
                    )}
                  </div>
                  <p className="text-[10px] font-mono mb-2 truncate" style={{ color: "var(--color-primary)" }}>{msg.email}</p>
                  <p className="text-xs truncate" style={{ color: "var(--color-text-secondary)" }}>{msg.message}</p>
                  <p className="text-[9px] mt-3 uppercase tracking-wider" style={{ color: "var(--color-text-secondary)" }}>
                    {format(new Date(Number(msg.createdAt) || msg.createdAt), "MMM dd, yyyy • hh:mm a")}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Message Viewer - Right Side */}
        <div className="lg:col-span-2 border rounded-2xl flex flex-col h-[70vh] relative overflow-hidden" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          {selectedMessage ? (
            <>
              <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(90deg, transparent, var(--color-primary), transparent)`, opacity: 0.3 }}></div>
              <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: "var(--color-border)" }}>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>{selectedMessage.name}</h2>
                  <a href={`mailto:${selectedMessage.email}`} className="text-sm font-mono hover:underline" style={{ color: "var(--color-primary)" }}>
                    {selectedMessage.email}
                  </a>
                </div>
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-2" style={{ color: "var(--color-text-secondary)", backgroundColor: "var(--input-bg)", border: "1px solid var(--color-border)" }}>
                    <MailOpen size={12} /> Read
                  </span>
                  <button 
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="p-6 flex-1 overflow-y-auto">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: "var(--color-text-secondary)" }}>Message</p>
                <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "var(--color-text-primary)" }}>
                  {selectedMessage.message}
                </div>
              </div>
              <div className="p-6 border-t" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--input-bg)" }}>
                <a href={`mailto:${selectedMessage.email}?subject=Reply to your inquiry via Portfolio`} className="w-full py-4 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest transition-all" style={{ backgroundColor: "var(--button-bg)", color: "var(--button-text)", boxShadow: `0 0 30px var(--glow-primary)` }}>
                  <Mail size={16} /> Reply via Email
                </a>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-50" style={{ color: "var(--color-text-secondary)" }}>
              <Mail size={48} className="mb-4" />
              <h3 className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>No Message Selected</h3>
              <p className="text-sm max-w-sm mt-2">Select a message from the list to view its contents and reply.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
