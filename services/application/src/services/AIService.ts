import OpenAI from 'openai';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.join(__dirname, '../../../../.env') });

import { IMessageRepository } from '../../../domain/repositories';

export class AIService {
  private openai: OpenAI | null = null;

  constructor(private messageRepo?: IMessageRepository) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey !== "your_openai_key_here" && apiKey !== "") {
      this.openai = new OpenAI({ apiKey });
    }
  }

  private getMockResponse(query: string, groundingData: any): string {
    const { projects = [], settings = {}, resume = {}, skills = [] } = groundingData || {};
    const q = query.toLowerCase();
    const name = settings.adminName || "Nikhil Hadabe";

    if (q.includes("project") || q.includes("work") || q.includes("build")) {
      if (projects.length > 0) {
        return `I've built some cool things like ${projects.slice(0, 3).map((p: any) => p.title).join(", ")}. These are mostly web apps that handle a lot of data. Which one would you like to hear about?`;
      }
      return `I'm usually busy building websites and tools for the web. I like making things that look good and work well.`;
    }

    if (q.includes("skill") || q.includes("tech") || q.includes("know")) {
      const allSkills = [...(resume.skills || []), ...skills].map((s: any) => s.name);
      if (allSkills.length > 0) {
        const uniqueSkills = [...new Set(allSkills)];
        return `I work with tools like ${uniqueSkills.slice(0, 6).join(", ")}. Basically, I build everything from the part you see on your screen to the part that saves your data.`;
      }
      return `I mostly use Next.js, TypeScript, and Node.js. I use them to build fast web apps and apps that talk to databases.`;
    }

    if (q.includes("who") || q.includes("you") || q.includes("about") || q.includes("intro")) {
      return `I'm a friendly AI here to help you learn about ${name}. He's a developer who loves building great software. Is there something specific you're looking for?`;
    }

    if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
      return `You can reach out to ${name} using the contact form at the bottom of this page. He's always happy to chat!`;
    }

    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return `Hi there! I'm ${name}'s AI assistant. I can tell you about his projects, skills, or anything else you're curious about. How can I help you today?`;
    }

    return `That's an interesting question! ${name} usually works on things like ${skills.slice(0, 2).map((s: any) => s.name).join(", ") || 'coding'}. Would you like to know more about a specific project or skill?`;
  }

  private buildPortfolioContext(groundingData?: any): string {
    const { projects = [], skills = [], settings = {}, resume = {} } = groundingData || {};
    
    const projectsCtx = projects.length > 0 
      ? `PROJECTS:\n${projects.map((p: any) => `- ${p.title}: ${p.description}`).join('\n')}`
      : "No project info found.";

    const skillsCtx = (skills && skills.length > 0)
      ? `SKILLS: ${skills.map((s: any) => s.name).join(', ')}`
      : "SKILLS: Next.js, React, Node.js, TypeScript, MongoDB.";

    const nameCtx = settings.adminName || "Nikhil Hadabe";

    return `You are a friendly and helpful AI assistant for ${nameCtx}.

YOUR PERSONALITY:
- Talk like a real person, not a robot. Use simple, natural English.
- Be calm, friendly, and conversational—like you're helping a friend.
- Keep your answers short and to the point.
- Avoid fancy words, buzzwords, or sounding overconfident.

IMPORTANT RULES:
- NEVER use words like "technical arsenal", "expertise", "leverage", or "architect-driven."
- If someone asks about skills, give a simple answer with examples. Like: "I work with Next.js to build websites."
- Do not give long explanations. Give practical, easy-to-understand answers.

GROUNDING DATA:
MY NAME: ${nameCtx}
STUFF I'VE BUILT:
${projectsCtx}
TOOLS I USE:
${skillsCtx}

If you don't know the answer, just say you're not sure but can help with something else.`;
  }

  async generateResponse(query: string, history: any[], groundingData?: any): Promise<string> {
    const systemPrompt = this.buildPortfolioContext(groundingData);
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.filter(item => item.role !== "system").map(item => ({ role: item.role, content: item.text || item.content })),
      { role: "user", content: query }
    ];

    // 1. Try Ollama First (Primary)
    try {
      const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3",
          messages: messages,
          stream: false,
          options: { temperature: 0.7 }
        })
      });

      if (response.ok) {
        const data = await response.json() as any;
        return data.message.content || "I encountered an issue processing that. Please try again.";
      }
    } catch (err) {
      console.log("Ollama unavailable, falling back to OpenAI...");
    }

    // 2. Fallback to OpenAI
    if (this.openai) {
      try {
        const response = await this.openai.chat.completions.create({
          model: "gpt-4o",
          messages: messages as any,
          max_tokens: 500,
          temperature: 0.7,
        });
        return response.choices[0].message.content || "I couldn't process that request.";
      } catch (error: any) {
        console.error("AI Service OpenAI Error:", error?.message || error);
      }
    }

    // FINAL FALLBACK: Mock Mode
    console.log("🛠 Using Mock AI Fallback (Non-Streaming)");
    const response = this.getMockResponse(query, groundingData);

    // Persist if Repo exists (Now outside the mock block to catch all)
    if (this.messageRepo) {
      this.messageRepo.create({
        senderName: "Visitor",
        senderEmail: "anonymous@visitor.io",
        text: query,
        aiResponse: response,
        createdAt: new Date().toISOString()
      }).catch(err => console.error("Failed to persist AI message:", err));
    }

    return response;
  }

  // Streaming Response via Async Generator
  async *generateStreamingResponse(query: string, history: any[], groundingData?: any) {
    const systemPrompt = this.buildPortfolioContext(groundingData);
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.filter(item => item.role !== "system").map(item => ({ role: item.role, content: item.text || item.content })),
      { role: "user", content: query }
    ];

    let fullResponse = "";

    // Try Ollama Stream
    try {
      const response = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "llama3", messages, stream: true })
      });

      if (response.ok && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          try {
            const lines = chunk.split('\n');
            for (const line of lines) {
              if (!line.trim()) continue;
              const json = JSON.parse(line);
              if (json.message?.content) {
                fullResponse += json.message.content;
                yield json.message.content;
              }
              if (json.done) break;
            }
          } catch (e) { /* ignore partial json */ }
        }
        this.saveMessage(query, fullResponse);
        return;
      }
    } catch (e) {
      console.log("Ollama streaming unavailable, falling back to OpenAI...");
    }

    // OpenAI Stream Fallback
    if (this.openai) {
      try {
        const stream = await this.openai.chat.completions.create({
          model: "gpt-4o",
          messages: messages as any,
          stream: true,
        });
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            fullResponse += content;
            yield content;
          }
        }
        this.saveMessage(query, fullResponse);
        return;
      } catch (e) {
        console.error("AI Service OpenAI Stream Error:", e);
      }
    }

    // FINAL FALLBACK: Mock Streaming Mode
    const mockResponse = this.getMockResponse(query, groundingData);
    const words = mockResponse.split(" ");
    for (const word of words) {
      const chunk = word + " ";
      fullResponse += chunk;
      yield chunk;
      await new Promise(r => setTimeout(r, 40));
    }
    this.saveMessage(query, fullResponse);
  }

  private saveMessage(query: string, response: string) {
    if (this.messageRepo && response) {
      this.messageRepo.create({
        senderName: "Visitor",
        senderEmail: "anonymous@visitor.io",
        text: query,
        aiResponse: response,
        createdAt: new Date().toISOString()
      }).catch(err => console.error("Failed to persist AI message:", err));
    }
  }

  async optimizeResume(experience: string): Promise<string> {
    const systemPrompt = `You are a professional resume writer and ATS optimization expert.
Your task is to rewrite the given professional experience to be:
- Results-oriented with quantified achievements
- Action-verb driven (Led, Built, Designed, Optimized, etc.)
- ATS-friendly with relevant keywords
- Concise but impactful
Return ONLY the optimized text, no explanations.`;

    if (this.openai) {
      try {
        const response = await this.openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: experience }
          ],
          max_tokens: 800,
        });
        return response.choices[0].message.content || experience;
      } catch (error: any) {
        console.error("OpenAI Resume Error, falling back to Ollama:", error?.message || error);
      }
    }

    // Ollama Fallback
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);

      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3",
          prompt: `${systemPrompt}\n\nContent to optimize:\n${experience}`,
          stream: false,
          options: { temperature: 0.5, num_predict: 800 }
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      const data = await response.json() as any;
      return data.response || experience;
    } catch (ollamaError) {
      console.error("Ollama Resume Error:", ollamaError);
      return experience; // Return original if all AI fails
    }
  }
}
