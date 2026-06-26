// app/faculty/page.tsx
"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Video, Mail, GraduationCap, ChevronRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";

const PROFESSORS = [
  { id: 1, name: "Dr. Alan Turing", dept: "Computer Science", role: "Professor", available: true, avatar: "AT", color: "blue" },
  { id: 2, name: "Prof. Grace Hopper", dept: "Software Eng", role: "Mentor", available: false, avatar: "GH", color: "pink" },
  { id: 3, name: "Dr. John von Neumann", dept: "Mathematics", role: "Advisor", available: true, avatar: "JV", color: "mint" },
];

const ANNOUNCEMENTS = [
  { id: 1, title: "Summer Research Grants Open", date: "Today", tag: "Important" },
  { id: 2, title: "CS101 Midterm Grades Posted", date: "Yesterday", tag: "Course" },
];

export default function FacultyPortalPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-lavender/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <Header title="Faculty Portal" subtitle="Connect with professors and manage academic activities" />

      <div className="p-6 relative z-10 max-w-7xl mx-auto space-y-6">
        
        {/* Top Section: Announcements */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-lavender" />
            <h2 className="text-base font-bold text-foreground">Department Announcements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANNOUNCEMENTS.map((ann, i) => (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-4 border-l-4 border-l-primary flex items-center justify-between group cursor-pointer hover:bg-muted/30 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary uppercase">
                      {ann.tag}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{ann.date}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{ann.title}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom Split: Faculty Directory & Office Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-base font-bold text-foreground mb-4">Faculty Directory</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROFESSORS.map((prof, i) => (
                <motion.div
                  key={prof.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="glass-card p-5 group hover:-translate-y-1 transition-transform border border-border hover:border-primary/30"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-card",
                      prof.color === "pink" ? "gradient-pink" :
                      prof.color === "mint" ? "gradient-mint" : "gradient-blue"
                    )}>
                      {prof.avatar}
                    </div>
                    {prof.available ? (
                      <span className="flex items-center gap-1 text-[10px] font-medium text-mint bg-mint/10 px-2 py-1 rounded-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" /> Online
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                        Offline
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{prof.name}</h3>
                  <p className="text-[11px] text-muted-foreground mb-4">{prof.role} · {prof.dept}</p>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-lg text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      Profile
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-base font-bold text-foreground mb-4">Book Office Hours</h2>
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-muted/50 border border-border">
                <Calendar className="w-5 h-5 text-lavender" />
                <div>
                  <p className="text-sm font-bold text-foreground">Upcoming Availability</p>
                  <p className="text-[10px] text-muted-foreground">Select a time slot to book</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { prof: "Dr. Alan Turing", time: "Tomorrow, 2:00 PM", type: "Virtual" },
                  { prof: "Dr. John von Neumann", time: "Friday, 10:00 AM", type: "In-Person" },
                ].map((slot, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-primary/40 cursor-pointer transition-all bg-background/50"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{slot.prof}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Clock className="w-3 h-3" /> {slot.time}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Video className="w-3 h-3 text-lavender" /> {slot.type}
                        </span>
                      </div>
                    </div>
                    <button className="text-xs px-3 py-1.5 rounded-lg gradient-lavender text-white font-medium shadow-glow-lavender hover:opacity-90">
                      Book
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}