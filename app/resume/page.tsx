// app/resume/page.tsx
"use client";

import { motion } from "framer-motion";
import { UploadCloud, CheckCircle2, AlertCircle, FileText, Zap, ChevronRight, Star } from "lucide-react";
import Header from "@/components/layout/header";
import { cn } from "@/lib/utils";

const MISSING_SKILLS = ["React Native", "GraphQL", "AWS Services"];
const SUGGESTIONS = [
  "Add action verbs to your 'Software Intern' experience bullets.",
  "Quantify your achievements (e.g., 'improved performance by 20%').",
  "Include a link to your GitHub repository in the contact section.",
];

export default function ResumeMatchPage() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute top-0 right-0 w-80 h-80 bg-lavender/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-mint/10 rounded-full blur-[100px] pointer-events-none" />

      <Header title="Resume Match" subtitle="Optimize your resume for ATS and AI matching" />

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 max-w-7xl mx-auto">
        {/* Left Column: Upload & Score */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 flex flex-col items-center justify-center text-center border-dashed border-2 border-primary/20 hover:border-primary/50 transition-colors cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground mb-1">Upload New Resume</h3>
            <p className="text-xs text-muted-foreground mb-4">Drag and drop or click to browse</p>
            <span className="text-[10px] font-medium px-3 py-1 rounded-full bg-background border border-border">PDF or DOCX up to 5MB</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-bold text-foreground">Current ATS Score</h3>
                <p className="text-xs text-muted-foreground">Alex_Chen_Resume_v4.pdf</p>
              </div>
              <FileText className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-muted/50 stroke-current"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    initial={{ strokeDasharray: "0, 100" }}
                    animate={{ strokeDasharray: "84, 100" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-mint stroke-current"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-foreground">84</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Good</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2.5 rounded-xl text-xs font-semibold gradient-lavender text-white shadow-glow-lavender">
                Auto-Fix Formatting
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Feedback & Actionable */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 text-pink" />
                <h3 className="text-sm font-bold text-foreground">Missing Keywords</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {MISSING_SKILLS.map((skill) => (
                  <span key={skill} className="text-xs px-2.5 py-1 rounded-lg bg-pink/10 text-pink border border-pink/20">
                    + {skill}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-3">Based on your target role: Frontend Engineer</p>
            </div>

            <div className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4 text-mint" />
                <h3 className="text-sm font-bold text-foreground">Top Strengths</h3>
              </div>
              <ul className="space-y-2">
                <li className="text-xs text-foreground flex items-center gap-2">
                  <Star className="w-3 h-3 text-yellow-400" /> Strong education section
                </li>
                <li className="text-xs text-foreground flex items-center gap-2">
                  <Star className="w-3 h-3 text-yellow-400" /> High-impact vocabulary
                </li>
                <li className="text-xs text-foreground flex items-center gap-2">
                  <Star className="w-3 h-3 text-yellow-400" /> Excellent formatting
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Zap className="w-4 h-4 text-lavender" />
              <h3 className="text-sm font-bold text-foreground">AI Improvement Suggestions</h3>
            </div>
            <div className="space-y-3">
              {SUGGESTIONS.map((suggestion, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl bg-muted/30 border border-border hover:border-primary/20 transition-colors">
                  <div className="w-6 h-6 rounded-lg bg-background flex items-center justify-center shrink-0 text-xs font-bold text-primary border border-border">
                    {i + 1}
                  </div>
                  <p className="text-sm text-foreground pt-0.5">{suggestion}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}