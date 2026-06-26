// app/connect/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Hash, MessageCircle, Users, Search, Plus, Phone, Video, Info, Paperclip, Send } from "lucide-react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";
import { mockUser } from "@/lib/mock-data";

const SERVERS = [
  { id: "s1", name: "CS Majors", icon: "💻", color: "lavender" },
  { id: "s2", name: "HackMIT", icon: "🚀", color: "blue" },
  { id: "s3", name: "Study Group", icon: "📚", color: "mint" },
];

const CHANNELS = [
  { id: "c1", name: "general", unread: false },
  { id: "c2", name: "resources", unread: true },
  { id: "c3", name: "project-ideas", unread: false },
];

const MESSAGES = [
  { id: 1, user: "Sarah Jenkins", avatar: "SJ", time: "10:24 AM", content: "Hey everyone! Anyone looking for a frontend dev for the upcoming hackathon?" },
  { id: 2, user: "David Kim", avatar: "DK", time: "10:26 AM", content: "I am! I can handle UX/UI. We just need a backend person now." },
  { id: 3, user: mockUser.name, avatar: mockUser.avatar, time: "10:30 AM", content: "I can help with the backend. I have experience with Node and Postgres.", isMe: true },
];

export default function StudentConnectPage() {
  const [activeServer, setActiveServer] = useState("s1");
  const [activeChannel, setActiveChannel] = useState("c1");

  return (
    <div className="relative min-h-screen flex flex-col">
      <Header title="Student Connect" subtitle="Chat, collaborate, and build together" />

      <div className="flex-1 flex overflow-hidden bg-background h-[calc(100vh-64px)] relative z-10">
        
        {/* Servers Sidebar */}
        <div className="w-16 shrink-0 bg-muted/30 border-r border-border flex flex-col items-center py-4 gap-3 overflow-y-auto">
          {SERVERS.map(server => (
            <div key={server.id} className="relative group">
              <div className={cn("absolute left-0 top-1/2 -translate-y-1/2 w-1 bg-foreground rounded-r-full transition-all", activeServer === server.id ? "h-8" : "h-0 group-hover:h-4 opacity-50")} />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveServer(server.id)}
                className={cn(
                  "w-12 h-12 flex items-center justify-center text-xl transition-all",
                  activeServer === server.id ? "rounded-2xl bg-primary text-white shadow-glow-lavender" : "rounded-[24px] hover:rounded-2xl bg-background border border-border"
                )}
              >
                {server.icon}
              </motion.button>
            </div>
          ))}
          <div className="w-8 h-px bg-border my-2" />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-[24px] hover:rounded-2xl bg-muted/50 border border-border flex items-center justify-center text-mint transition-all"
          >
            <Plus className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Channels Sidebar */}
        <div className="w-60 shrink-0 bg-background border-r border-border flex flex-col">
          <div className="h-14 flex items-center px-4 border-b border-border shadow-sm font-bold text-sm text-foreground">
            {SERVERS.find(s => s.id === activeServer)?.name}
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-0.5">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-2 mt-2">Text Channels</p>
            {CHANNELS.map(channel => (
              <button
                key={channel.id}
                onClick={() => setActiveChannel(channel.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors",
                  activeChannel === channel.id ? "bg-muted text-foreground font-medium" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <Hash className="w-4 h-4 shrink-0" />
                <span className="truncate">{channel.name}</span>
                {channel.unread && <div className="ml-auto w-2 h-2 rounded-full bg-primary" />}
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-background/50 relative">
          <div className="absolute inset-0 bg-lavender/5 pointer-events-none" />
          
          <div className="h-14 flex items-center justify-between px-4 border-b border-border bg-background/80 backdrop-blur-sm z-10">
            <div className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-muted-foreground" />
              <span className="font-bold text-foreground text-sm">{CHANNELS.find(c => c.id === activeChannel)?.name}</span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Phone className="w-4 h-4 hover:text-foreground cursor-pointer transition-colors" />
              <Video className="w-4 h-4 hover:text-foreground cursor-pointer transition-colors" />
              <Info className="w-4 h-4 hover:text-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6 z-10 flex flex-col justify-end">
            {MESSAGES.map((msg) => (
              <div key={msg.id} className="flex gap-4 group">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5",
                  msg.isMe ? "gradient-lavender shadow-glow-lavender" : "gradient-mixed"
                )}>
                  {msg.avatar}
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-bold text-foreground">{msg.user}</span>
                    <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-background z-10">
            <div className="flex items-center gap-2 bg-muted/50 border border-border rounded-xl px-3 py-2 focus-within:border-primary/40 transition-colors">
              <button className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder={`Message #${CHANNELS.find(c => c.id === activeChannel)?.name}`}
                className="flex-1 bg-transparent border-none focus:outline-none text-sm text-foreground"
              />
              <button className="p-1.5 text-muted-foreground hover:text-primary rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}