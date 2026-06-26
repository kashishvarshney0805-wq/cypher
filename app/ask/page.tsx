// app/ask/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, Sparkles, User, Lightbulb, Clock, Briefcase } from "lucide-react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  { icon: Briefcase, label: "Find remote ML internships" },
  { icon: Lightbulb, label: "Summarize my latest emails" },
  { icon: Clock, label: "What are my upcoming deadlines?" },
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "assistant",
    content: "Hi Alex! I'm AskSphere, your AI assistant. How can I help you accelerate your career today?",
  },
];

export default function AskSpherePage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const userMsg = { id: Date.now(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "I've analyzed your profile. Based on your interest in AI/ML, I found 3 new opportunities that match your skill set perfectly. Should I save them to your dashboard?",
        },
      ]);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <div className="absolute top-20 right-20 w-96 h-96 bg-lavender/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-mint/20 rounded-full blur-[80px] pointer-events-none" />

      <Header title="AskSphere" subtitle="Your personal AI career assistant" />

      <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-4 md:p-6 overflow-hidden relative z-10">
        <div className="flex-1 overflow-y-auto space-y-6 pb-6 pr-2 scrollbar-none">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-xl flex items-center justify-center shrink-0",
                  msg.role === "user" ? "gradient-lavender text-white shadow-glow-lavender" : "gradient-mixed text-white"
                )}>
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </div>
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed",
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "glass-card text-foreground rounded-tl-sm border-border/50"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex gap-4 max-w-[85%]"
              >
                <div className="w-8 h-8 rounded-xl gradient-mixed flex items-center justify-center shrink-0 text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="glass-card p-4 rounded-2xl rounded-tl-sm flex items-center gap-1.5 h-[52px]">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 rounded-full bg-primary/60" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 rounded-full bg-primary/60" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 rounded-full bg-primary/60" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-auto pt-4 border-t border-border/50 bg-background/50 backdrop-blur-md">
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTIONS.map((s, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSend(s.label)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/30 text-muted-foreground hover:text-foreground transition-all"
                >
                  <s.icon className="w-3.5 h-3.5 text-primary" />
                  {s.label}
                </motion.button>
              ))}
            </div>
          )}

          <div className="relative flex items-center glass-card p-1.5 rounded-2xl">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent border-none focus:outline-none px-4 text-sm text-foreground placeholder:text-muted-foreground"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-xl gradient-lavender flex items-center justify-center text-white shadow-glow-lavender disabled:opacity-50 disabled:shadow-none"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </motion.button>
          </div>
          <p className="text-center text-[10px] text-muted-foreground mt-3">
            AskSphere can make mistakes. Consider verifying important information.
          </p>
        </div>
      </div>
    </div>
  );
}