"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2 } from "lucide-react";
import { useMutation, useQuery, gql } from "@apollo/client";
import { io, Socket } from "socket.io-client";

const ASK_AI_MUTATION = gql`
  mutation AskAI($query: String!, $context: String) {
    askAI(query: $query, context: $context)
  }
`;

const CHAT_HISTORY_QUERY = gql`
  query GetChatHistory {
    chatHistory {
      id
      text
      aiResponse
      createdAt
    }
  }
`;

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

function RobotAvatar({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <rect fill="#E0F2FE" height="22" rx="6" stroke="#0F172A" strokeWidth="2.2" width="28" x="4" y="8" />
      <line stroke="#0F172A" strokeLinecap="round" strokeWidth="2.2" x1="18" x2="18" y1="3" y2="8" />
      <circle cx="18" cy="3" fill="#10B981" r="2" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="13" cy="18" fill="#0F172A" r="2.2" />
      <circle cx="23" cy="18" fill="#0F172A" r="2.2" />
      <path d="M13 24C14.5 25.5 21.5 25.5 23 24" stroke="#0F172A" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  );
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([
    {
      role: "ai",
      text: "Hi! Ask me about Nikhil's distributed systems architecture, AI stack, or availability.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const { data: historyData } = useQuery(CHAT_HISTORY_QUERY);
  const [askAI] = useMutation(ASK_AI_MUTATION);
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (historyData?.chatHistory && historyData.chatHistory.length > 0) {
      const historyMessages: { role: "ai" | "user"; text: string }[] = [];
      const sortedHistory = [...historyData.chatHistory].reverse();
      sortedHistory.forEach((msg: any) => {
        historyMessages.push({ role: "user", text: msg.text });
        if (msg.aiResponse) {
          historyMessages.push({ role: "ai", text: msg.aiResponse });
        }
      });
      setMessages(historyMessages);
    }
  }, [historyData]);

  useEffect(() => {
    if (typeof window === "undefined" || window.location.hostname !== "localhost") {
      return;
    }

    const socket = io(API_URL);
    socketRef.current = socket;

    socket.off("chat_chunk");
    socket.on("chat_chunk", ({ text }: { text: string }) => {
      setMessages((prev) => {
        const newMessages = [...prev];
        const targetMessage = { ...newMessages[newMessages.length - 1] };
        if (targetMessage && targetMessage.role === "ai") {
          targetMessage.text += text;
          newMessages[newMessages.length - 1] = targetMessage;
        }
        return newMessages;
      });
    });

    socket.off("chat_end");
    socket.on("chat_end", () => {
      setIsStreaming(false);
    });

    socket.off("chat_error");
    socket.on("chat_error", ({ message }: { message: string }) => {
      setIsStreaming(false);
      setMessages((prev) => [...prev, { role: "ai", text: `Error: ${message}` }]);
    });

    return () => {
      socket.off("chat_chunk");
      socket.off("chat_end");
      socket.off("chat_error");
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }, { role: "ai", text: "" }]);
    setIsStreaming(true);

    if (socketRef.current?.connected) {
      socketRef.current.emit("chat_message", {
        query: userMsg,
        history: messages.slice(-6),
      });
      return;
    }

    try {
      const { data } = await askAI({
        variables: { query: userMsg, context: "portfolio" },
      });
      const reply = data?.askAI || "I'm here to help with questions about Nikhil's work.";
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "ai", text: reply };
        return next;
      });
    } catch {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "ai",
          text: "Sorry, I couldn't reach the assistant right now.",
        };
        return next;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-80 sm:w-96 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[460px]"
          >
            <div className="p-4 flex flex-col flex-1 min-h-0">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <RobotAvatar size={28} />
                  <span className="font-mono-code text-xs font-semibold text-[#0F172A]">
                    NH_BOT // ONLINE
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  type="button"
                  className="text-slate-500 hover:text-[#0F172A] transition-colors p-1"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 mb-3 pr-1 max-h-[280px]">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-lg p-3 text-xs leading-relaxed ${
                      msg.role === "ai"
                        ? "bg-slate-50 border border-slate-200 text-[#0F172A] font-medium"
                        : "bg-[#0F172A] text-white ml-6 font-medium"
                    }`}
                  >
                    {msg.text || (isStreaming && i === messages.length - 1 ? "..." : "")}
                  </div>
                ))}
                {isStreaming && (
                  <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-slate-500 px-1">
                    <Loader2 size={12} className="animate-spin text-sky-600" />
                    <span>Thinking...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  disabled={isStreaming}
                  placeholder="Ask a question..."
                  className="w-full rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-sky-600"
                />
                <button
                  onClick={handleSend}
                  disabled={isStreaming || !input.trim()}
                  aria-label="Send message"
                  type="button"
                  className="px-3 py-2 rounded-lg bg-[#0F172A] text-white hover:bg-sky-600 disabled:opacity-50 transition-colors flex items-center justify-center shrink-0"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        type="button"
        aria-label="Toggle AI assistant"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0F172A] shadow-lg hover:bg-sky-50 active:scale-95 transition-all duration-200"
      >
        <RobotAvatar size={20} />
        <span>Ask AI</span>
      </button>
    </div>
  );
}
