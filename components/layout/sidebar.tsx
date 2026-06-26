// components/layout/sidebar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  Settings,
  Bell,
  Zap,
  ChevronLeft,
  ChevronRight,
  Flame,
  Star,
  BookOpen,
  Calendar,
  Users,
  Search,
  Plus,
  Sparkles,
  Bot,
  FileText,
  UsersRound,
  MessageCircle,
  Library
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockUser, mockNotifications } from "@/lib/mock-data";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", badge: null },
  { href: "/opportunities", icon: Briefcase, label: "Opportunities", badge: "24" },
  { href: "/ask", icon: Bot, label: "AskSphere", badge: "AI" },
  { href: "/resume", icon: FileText, label: "Resume Match", badge: null },
  { href: "/team", icon: UsersRound, label: "Team Finder", badge: "New" },
  { href: "/connect", icon: MessageCircle, label: "Student Connect", badge: "3" },
  { href: "/faculty", icon: Library, label: "Faculty Portal", badge: null },
  { href: "/settings", icon: Settings, label: "Settings", badge: null },
];

const quickLinks = [
  { icon: Calendar, label: "Deadlines", color: "text-pink" },
  { icon: BookOpen, label: "Resources", color: "text-baby-blue" },
  { icon: Users, label: "Network", color: "text-mint" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-screen shrink-0 overflow-hidden"
      style={{ background: "var(--sidebar-bg)", borderRight: "1px solid var(--border)" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="floating-blob w-32 h-32 -top-8 -left-8"
          style={{ background: "#C4B5FD", animationDelay: "0s" }}
        />
        <div
          className="floating-blob w-24 h-24 bottom-20 -right-4"
          style={{ background: "#93C5FD", animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-10 flex items-center px-4 h-16 shrink-0">
        <motion.div
          className="flex items-center gap-2.5 min-w-0"
          animate={{ opacity: 1 }}
        >
          <div className="w-8 h-8 rounded-xl gradient-mixed flex items-center justify-center shrink-0 shadow-glow-lavender">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <span className="text-sm font-bold text-gradient whitespace-nowrap">
                  StudentSphere
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "ml-auto w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200",
            "bg-accent hover:bg-muted text-muted-foreground hover:text-foreground shrink-0"
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-3 pb-3 relative z-10"
          >
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/50 border border-border cursor-pointer hover:bg-muted transition-colors">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Search...</span>
              <kbd className="ml-auto text-[10px] text-muted-foreground bg-background px-1.5 py-0.5 rounded-md border border-border">
                ⌘K
              </kbd>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="flex-1 px-3 space-y-1 relative z-10 overflow-y-auto">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-3 pb-2 pt-1"
            >
              Main
            </motion.p>
          )}
        </AnimatePresence>

        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={cn("sidebar-item", isActive && "active")}
                whileHover={{ x: collapsed ? 0 : 2 }}
                whileTap={{ scale: 0.97 }}
              >
                <item.icon className={cn("w-4 h-4 shrink-0", isActive ? "text-primary" : "")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="flex-1 text-sm whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!collapsed && item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-primary/20 text-primary">
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 w-0.5 h-6 rounded-r-full bg-primary"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}

        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4"
            >
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-3 pb-2">
                Quick Access
              </p>
              {quickLinks.map((link) => (
                <div key={link.label} className="sidebar-item cursor-pointer">
                  <link.icon className={cn("w-4 h-4 shrink-0", link.color)} />
                  <span className="text-sm">{link.label}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="p-3 border-t border-border relative z-10 space-y-2">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="glass rounded-xl p-2.5 cursor-pointer hover:border-lavender/30 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-pink animate-pulse-slow" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">
                    {mockNotifications[0].title}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    {mockNotifications[0].message}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={cn(
            "flex items-center gap-2.5 p-2 rounded-xl hover:bg-accent cursor-pointer transition-colors",
            collapsed && "justify-center"
          )}
        >
          <div className="w-8 h-8 rounded-xl gradient-lavender flex items-center justify-center text-xs font-bold text-white shrink-0">
            {mockUser.avatar}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-foreground truncate">{mockUser.name}</p>
                <div className="flex items-center gap-1">
                  <Flame className="w-2.5 h-2.5 text-orange-400" />
                  <span className="text-[10px] text-muted-foreground">{mockUser.streak} day streak</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-0.5"
              >
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-[10px] font-semibold text-yellow-400">{mockUser.points}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}