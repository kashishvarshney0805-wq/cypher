"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Flame,
  Star,
  BookOpen,
  Calendar,
  Send,
  Bookmark,
  Clock,
  ArrowUpRight,
  ChevronRight,
  Zap,
  Trophy,
  Target,
  Activity,
} from "lucide-react";
import Header from "@/components/layout/header";
import {
  mockUser,
  mockStats,
  mockApplications,
  mockDeadlines,
  mockActivity,
  mockOpportunities,
} from "@/lib/mock-data";
import { cn, getAccentClasses, getStageColor, daysUntil, formatDate } from "@/lib/utils";
import Link from "next/link";

const stagger = {
  container: { transition: { staggerChildren: 0.07 } },
  item: { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
};

function FloatingBlob({ style, delay = 0 }: { style: React.CSSProperties; delay?: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute rounded-full blur-[80px] opacity-20"
      style={style}
      animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 8, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export default function DashboardPage() {
  const savedOps = mockOpportunities.filter((o) => o.saved);

  return (
    <div className="relative min-h-screen">
      {/* Background blobs */}
      <FloatingBlob style={{ width: 400, height: 400, background: "#C4B5FD", top: -100, right: 100 }} delay={0} />
      <FloatingBlob style={{ width: 300, height: 300, background: "#93C5FD", bottom: 200, right: 400 }} delay={2} />
      <FloatingBlob style={{ width: 250, height: 250, background: "#6EE7B7", top: 400, left: 100 }} delay={4} />
      <FloatingBlob style={{ width: 200, height: 200, background: "#F9A8D4", bottom: 100, left: 300 }} delay={1} />

      <Header
        title={`Good morning, ${mockUser.name.split(" ")[0]} 👋`}
        subtitle="Here's what's happening with your opportunities"
      />

      <div className="relative z-10 p-6 space-y-6">
        {/* Hero Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl p-6 glass-card"
        >
          {/* Inner gradient */}
          <div className="absolute inset-0 rounded-3xl gradient-mixed opacity-10" />
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-lavender/10 blur-3xl" />

          <div className="relative flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-2xl gradient-lavender flex items-center justify-center text-white font-bold shadow-glow-lavender">
                  {mockUser.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{mockUser.name}</p>
                  <p className="text-xs text-muted-foreground">{mockUser.major} · {mockUser.university}</p>
                </div>
              </div>
              <div className="pt-2">
                <h2 className="text-2xl font-bold text-gradient">
                  Never Miss an Opportunity.
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  You have <span className="text-lavender font-semibold">5 deadlines</span> coming up and{" "}
                  <span className="text-mint font-semibold">3 new matches</span> waiting.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Streak */}
              <div className="glass rounded-2xl p-4 text-center min-w-[80px]">
                <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{mockUser.streak}</p>
                <p className="text-[10px] text-muted-foreground">Day Streak</p>
              </div>
              {/* Points */}
              <div className="glass rounded-2xl p-4 text-center min-w-[80px]">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 mx-auto mb-1" />
                <p className="text-2xl font-bold text-foreground">{mockUser.points.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">Points</p>
              </div>
              {/* Level */}
              <div className="glass rounded-2xl p-4 text-center min-w-[80px]">
                <Trophy className="w-5 h-5 text-lavender mx-auto mb-1" />
                <p className="text-sm font-bold text-gradient">{mockUser.level}</p>
                <p className="text-[10px] text-muted-foreground">Level</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative mt-5">
            <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
              <span>Level Progress</span>
              <span>2,840 / 3,000 pts to next level</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "94.6%" }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                className="h-full rounded-full gradient-mixed"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger.container}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {mockStats.map((stat, i) => {
            const accent = getAccentClasses(stat.color);
            const icons = [Bookmark, Send, Target, Clock];
            const Icon = icons[i];
            return (
              <motion.div
                key={stat.label}
                variants={stagger.item}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-card p-5 relative overflow-hidden cursor-pointer group"
              >
                <div className={cn("absolute inset-0 rounded-[1.25rem] opacity-0 group-hover:opacity-100 transition-opacity", accent.glow)} />
                <div className="relative">
                  <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mb-3", accent.bg, accent.border, "border")}>
                    <Icon className={cn("w-4.5 h-4.5", accent.text)} />
                  </div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  <p className={cn("text-[11px] font-medium mt-2 flex items-center gap-1", accent.text)}>
                    <TrendingUp className="w-3 h-3" />
                    {stat.delta}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Grid: Applications + Deadlines + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Applications Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-5 col-span-1"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-mint" />
                <h3 className="text-sm font-semibold text-foreground">Applications</h3>
              </div>
              <Link href="/opportunities">
                <span className="text-xs text-primary hover:underline flex items-center gap-0.5">
                  View all <ChevronRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
            <div className="space-y-3">
              {mockApplications.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/60 transition-colors cursor-pointer group"
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0",
                    app.color === "pink" ? "gradient-pink" :
                    app.color === "mint" ? "gradient-mint" : "gradient-lavender"
                  )}>
                    {app.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{app.company}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{app.role}</p>
                  </div>
                  <span className={cn(
                    "text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap",
                    getStageColor(app.stage)
                  )}>
                    {app.stage}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Deadlines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-5 col-span-1"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-pink" />
                <h3 className="text-sm font-semibold text-foreground">Deadlines</h3>
              </div>
              <span className="text-xs text-pink font-medium">2 urgent</span>
            </div>
            <div className="space-y-2.5">
              {mockDeadlines.map((d, i) => {
                const days = daysUntil(d.date);
                const accent = getAccentClasses(d.color);
                return (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div className={cn("w-1.5 h-1.5 rounded-full shrink-0 animate-pulse-slow", accent.dot)} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">{d.title}</p>
                      <p className="text-[10px] text-muted-foreground">{d.company}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={cn("text-[10px] font-bold", days <= 7 ? "text-pink" : "text-muted-foreground")}>
                        {days}d left
                      </p>
                      <p className="text-[9px] text-muted-foreground">{formatDate(d.date)}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-5 col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-baby-blue" />
              <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
            </div>
            <div className="space-y-3 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
              {mockActivity.map((a, i) => {
                const accent = getAccentClasses(a.color);
                const icons: Record<string, React.ComponentType<{ className?: string }>> = { bookmark: Bookmark, send: Send, calendar: Calendar };
                const Icon = icons[a.icon] || Bookmark;
                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-3 relative"
                  >
                    <div className={cn("w-5.5 h-5.5 rounded-full flex items-center justify-center shrink-0 z-10 border-2", accent.bg, "border-background" )}>
                      <Icon className={cn("w-2.5 h-2.5", accent.text)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground">
                        <span className="text-muted-foreground">{a.action} </span>
                        <span className="font-medium">{a.target}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Saved Opportunities Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-lavender" />
              <h3 className="text-sm font-semibold text-foreground">Saved Opportunities</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-lavender/10 text-lavender border border-lavender/20">
                {savedOps.length}
              </span>
            </div>
            <Link href="/opportunities">
              <motion.span
                whileHover={{ x: 2 }}
                className="text-xs text-primary hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                Browse all <ArrowUpRight className="w-3 h-3" />
              </motion.span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {savedOps.map((op, i) => {
              const accent = getAccentClasses(op.color);
              return (
                <motion.div
                  key={op.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 + i * 0.1 }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="p-4 rounded-2xl bg-muted/30 border border-border hover:border-primary/20 cursor-pointer group transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white",
                      op.color === "pink" ? "gradient-pink" :
                      op.color === "mint" ? "gradient-mint" :
                      op.color === "blue" ? "gradient-blue" : "gradient-lavender"
                    )}>
                      {op.logo}
                    </div>
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", accent.bg, accent.text)}>
                      {op.match}% match
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-foreground">{op.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{op.company}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">{op.salary}</span>
                    <span className="text-[10px] text-pink font-medium">
                      {daysUntil(op.deadline)}d left
                    </span>
                  </div>
                  {op.applied && (
                    <div className="mt-2">
                      <span className="text-[10px] text-mint font-medium px-2 py-0.5 rounded-full bg-mint/10 border border-mint/20">
                        ✓ Applied
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* AI Insight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="relative overflow-hidden rounded-2xl p-4 border border-lavender/20"
          style={{ background: "linear-gradient(135deg, rgba(196,181,253,0.08), rgba(147,197,253,0.08))" }}
        >
          <div className="absolute inset-0 gradient-mixed opacity-5 rounded-2xl" />
          <div className="relative flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl gradient-mixed flex items-center justify-center shadow-glow-lavender">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">AI Insight</p>
                <p className="text-xs text-muted-foreground">
                  Your profile is <span className="text-lavender font-medium">94% complete</span>. 
                  Add 2 more skills to unlock 15+ new matches.
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-xs font-semibold px-4 py-2 rounded-xl gradient-lavender text-white shadow-glow-lavender shrink-0"
            >
              Complete Profile →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
