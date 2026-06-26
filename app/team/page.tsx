// app/team/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, UsersRound, Star, Zap, UserPlus, Code, Palette, Briefcase } from "lucide-react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Developers", "Designers", "Product Managers"];

const MOCK_STUDENTS = [
  { id: 1, name: "Sarah Jenkins", role: "Frontend Dev", skills: ["React", "Tailwind", "Three.js"], match: 95, avatar: "SJ", color: "pink", type: "Developers" },
  { id: 2, name: "David Kim", role: "UX Designer", skills: ["Figma", "User Research", "Prototyping"], match: 88, avatar: "DK", color: "blue", type: "Designers" },
  { id: 3, name: "Emily Chen", role: "Backend Dev", skills: ["Node.js", "Python", "PostgreSQL"], match: 92, avatar: "EC", color: "mint", type: "Developers" },
  { id: 4, name: "Michael Ross", role: "Product Manager", skills: ["Agile", "Jira", "Strategy"], match: 78, avatar: "MR", color: "lavender", type: "Product Managers" },
];

export default function TeamFinderPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = MOCK_STUDENTS.filter(s => 
    (activeTab === "All" || s.type === activeTab) &&
    (s.name.toLowerCase().includes(search.toLowerCase()) || s.skills.some(skill => skill.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="relative min-h-screen">
      <div className="absolute top-20 right-20 w-80 h-80 bg-lavender/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue/10 rounded-full blur-[100px] pointer-events-none" />

      <Header title="Team Finder" subtitle="Find the perfect teammates for your next project" />

      <div className="p-6 relative z-10 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or skills..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none w-full md:w-auto">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border",
                  activeTab === cat
                    ? "gradient-lavender text-white border-transparent shadow-glow-lavender"
                    : "bg-muted/50 text-muted-foreground border-border hover:border-primary/30"
                )}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filtered.map((student, i) => (
              <motion.div
                key={student.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: i * 0.05 }}
                className="glass-card p-5 group hover:-translate-y-1 transition-transform"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-card",
                    student.color === "pink" ? "gradient-pink" :
                    student.color === "mint" ? "gradient-mint" :
                    student.color === "blue" ? "gradient-blue" : "gradient-lavender"
                  )}>
                    {student.avatar}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-lavender bg-lavender/10 px-2 py-1 rounded-lg border border-lavender/20">
                    <Zap className="w-3 h-3" />
                    {student.match}% Match
                  </div>
                </div>

                <h3 className="text-base font-bold text-foreground">{student.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{student.role}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {student.skills.map(skill => (
                    <span key={skill} className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-foreground border border-border">
                      {skill}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold border border-border bg-background hover:bg-muted text-foreground transition-colors flex items-center justify-center gap-2 group-hover:border-primary/30"
                >
                  <UserPlus className="w-3.5 h-3.5" /> Invite to Team
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}