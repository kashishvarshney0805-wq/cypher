"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Wifi,
  Clock,
  DollarSign,
  ChevronRight,
  Star,
  Briefcase,
  FlaskConical,
  Trophy,
  GraduationCap,
  Zap,
  X,
  ArrowUpRight,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import Header from "@/components/layout/header";
import { mockOpportunities } from "@/lib/mock-data";
import { cn, getAccentClasses, daysUntil, formatDate } from "@/lib/utils";

const TYPES = [
  { value: "all", label: "All", icon: Star },
  { value: "internship", label: "Internships", icon: Briefcase },
  { value: "fellowship", label: "Fellowships", icon: GraduationCap },
  { value: "hackathon", label: "Hackathons", icon: Trophy },
  { value: "grant", label: "Grants", icon: DollarSign },
  { value: "research", label: "Research", icon: FlaskConical },
];

const SORT_OPTIONS = ["Best Match", "Deadline", "Salary", "Company"];

export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("all");
  const [savedIds, setSavedIds] = useState<Set<string>>(
    new Set(mockOpportunities.filter((o) => o.saved).map((o) => o.id))
  );
  const [appliedIds, setAppliedIds] = useState<Set<string>>(
    new Set(mockOpportunities.filter((o) => o.applied).map((o) => o.id))
  );
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState("Best Match");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = mockOpportunities.filter((op) => {
    if (activeType !== "all" && op.type !== activeType) return false;
    if (remoteOnly && !op.remote) return false;
    if (
      search &&
      !op.title.toLowerCase().includes(search.toLowerCase()) &&
      !op.company.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const selectedOp = mockOpportunities.find((o) => o.id === selectedId);

  function toggleSave(id: string) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleApply(id: string) {
    setAppliedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="relative min-h-screen">
      {/* Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-80 h-80 rounded-full blur-[100px] opacity-10"
          style={{ background: "#C4B5FD" }}
        />
        <motion.div
          animate={{ y: [0, 20, 0], scale: [1, 0.95, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2, ease: "easeInOut" }}
          className="absolute bottom-40 left-10 w-60 h-60 rounded-full blur-[80px] opacity-10"
          style={{ background: "#F9A8D4" }}
        />
      </div>

      <Header title="Opportunities" subtitle={`${filtered.length} opportunities found`} />

      <div className="relative z-10 flex h-[calc(100vh-64px)]">
        {/* Left Panel */}
        <div className={cn(
          "flex flex-col overflow-hidden transition-all duration-300",
          selectedId ? "w-full md:w-[420px]" : "w-full"
        )}>
          {/* Filters */}
          <div className="p-4 space-y-3 border-b border-border shrink-0">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search companies, roles, skills..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/40 focus:bg-muted transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Type Filter Chips */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {TYPES.map((t) => (
                <motion.button
                  key={t.value}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveType(t.value)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border",
                    activeType === t.value
                      ? "gradient-lavender text-white border-transparent shadow-glow-lavender"
                      : "bg-muted/50 text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  <t.icon className="w-3 h-3" />
                  {t.label}
                </motion.button>
              ))}
            </div>

            {/* Quick Filters Row */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setRemoteOnly(!remoteOnly)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border",
                  remoteOnly
                    ? "bg-mint/20 text-mint border-mint/30"
                    : "bg-muted/30 text-muted-foreground border-border hover:border-mint/30"
                )}
              >
                <Wifi className="w-3 h-3" />
                Remote Only
              </button>

              <div className="flex items-center gap-1.5 ml-auto">
                <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs text-muted-foreground bg-transparent focus:outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-card text-foreground">{s}</option>
                  ))}
                </select>
              </div>

              <div className="text-xs text-muted-foreground">
                {savedIds.size} saved
              </div>
            </div>
          </div>

          {/* Cards List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground">No opportunities found</p>
                  <p className="text-xs text-muted-foreground mt-1">Try adjusting your filters</p>
                </motion.div>
              )}

              {filtered.map((op, i) => {
                const accent = getAccentClasses(op.color);
                const isSaved = savedIds.has(op.id);
                const isApplied = appliedIds.has(op.id);
                const isSelected = selectedId === op.id;
                const days = daysUntil(op.deadline);

                return (
                  <motion.div
                    key={op.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedId(isSelected ? null : op.id)}
                    className={cn(
                      "glass-card p-4 cursor-pointer transition-all duration-200 group",
                      isSelected
                        ? "border-primary/40 shadow-glow-lavender"
                        : "hover:border-primary/20 hover:-translate-y-0.5"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      {/* Logo */}
                      <div className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold text-white shrink-0 shadow-card",
                        op.color === "pink" ? "gradient-pink" :
                        op.color === "mint" ? "gradient-mint" :
                        op.color === "blue" ? "gradient-blue" : "gradient-lavender"
                      )}>
                        {op.logo}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-foreground leading-tight">{op.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{op.company}</p>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleSave(op.id); }}
                            className={cn("shrink-0 p-1.5 rounded-lg transition-all", isSaved ? "text-lavender bg-lavender/10" : "text-muted-foreground hover:text-lavender hover:bg-lavender/10")}
                          >
                            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {op.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Meta row */}
                        <div className="flex items-center gap-3 mt-3 flex-wrap">
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {op.remote ? "Remote" : op.location.split(",")[0]}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <DollarSign className="w-3 h-3" />
                            {op.salary}
                          </div>
                          <div className={cn(
                            "flex items-center gap-1 text-[10px] font-medium",
                            days <= 14 ? "text-pink" : "text-muted-foreground"
                          )}>
                            <Clock className="w-3 h-3" />
                            {days}d left
                          </div>
                          <div className={cn("ml-auto flex items-center gap-1 text-[10px] font-bold", accent.text)}>
                            <Zap className="w-3 h-3" />
                            {op.match}% match
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Applied badge */}
                    {isApplied && (
                      <div className="mt-2 flex items-center gap-1 text-[10px] text-mint font-medium">
                        <CheckCircle2 className="w-3 h-3" />
                        Application submitted
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Detail Panel */}
        <AnimatePresence>
          {selectedOp && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="hidden md:flex flex-col flex-1 border-l border-border overflow-y-auto"
              style={{ background: "var(--card)" }}
            >
              {/* Header */}
              <div className="relative p-6 border-b border-border">
                <div className="absolute inset-0 gradient-mixed opacity-5" />
                <div className="relative flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-card",
                      selectedOp.color === "pink" ? "gradient-pink" :
                      selectedOp.color === "mint" ? "gradient-mint" :
                      selectedOp.color === "blue" ? "gradient-blue" : "gradient-lavender"
                    )}>
                      {selectedOp.logo}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">{selectedOp.title}</h2>
                      <p className="text-sm text-muted-foreground">{selectedOp.company}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {selectedOp.remote && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-mint/10 text-mint border border-mint/20">
                            Remote
                          </span>
                        )}
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-lavender/10 text-lavender border border-lavender/20 capitalize">
                          {selectedOp.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedId(null)}
                    className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 space-y-6">
                {/* Match Score */}
                <div className="glass rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-lavender" />
                      <span className="text-sm font-semibold text-foreground">AI Match Score</span>
                    </div>
                    <span className="text-2xl font-bold text-gradient">{selectedOp.match}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedOp.match}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full gradient-mixed"
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-2">
                    Strong match based on your skills and experience
                  </p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: DollarSign, label: "Compensation", value: selectedOp.salary, color: "text-mint" },
                    { icon: Clock, label: "Deadline", value: formatDate(selectedOp.deadline), color: "text-pink" },
                    { icon: MapPin, label: "Location", value: selectedOp.remote ? "Remote" : selectedOp.location, color: "text-baby-blue" },
                    { icon: Briefcase, label: "Type", value: selectedOp.type.charAt(0).toUpperCase() + selectedOp.type.slice(1), color: "text-lavender" },
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-xl bg-muted/30 border border-border">
                      <item.icon className={cn("w-3.5 h-3.5 mb-1.5", item.color)} />
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                      <p className="text-xs font-semibold text-foreground mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">About</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedOp.description}</p>
                </div>

                {/* Requirements */}
                <div>
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Requirements</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedOp.requirements.map((req) => (
                      <span key={req} className="text-xs px-3 py-1.5 rounded-xl bg-accent border border-border text-foreground font-medium">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedOp.tags.map((tag) => (
                      <span key={tag} className="text-[11px] px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="p-6 border-t border-border space-y-2 shrink-0">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleApply(selectedOp.id)}
                  className={cn(
                    "w-full py-3 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2",
                    appliedIds.has(selectedOp.id)
                      ? "bg-mint/20 text-mint border border-mint/30"
                      : "gradient-mixed text-white shadow-glow-lavender"
                  )}
                >
                  {appliedIds.has(selectedOp.id) ? (
                    <><CheckCircle2 className="w-4 h-4" /> Applied</>
                  ) : (
                    <><ArrowUpRight className="w-4 h-4" /> Apply Now</>
                  )}
                </motion.button>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toggleSave(selectedOp.id)}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5",
                      savedIds.has(selectedOp.id)
                        ? "bg-lavender/10 text-lavender border-lavender/30"
                        : "bg-muted/50 text-muted-foreground border-border hover:border-lavender/30 hover:text-lavender"
                    )}
                  >
                    {savedIds.has(selectedOp.id) ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    {savedIds.has(selectedOp.id) ? "Saved" : "Save"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-border bg-muted/50 text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    Share
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
