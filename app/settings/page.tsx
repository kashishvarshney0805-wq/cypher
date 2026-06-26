"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  User,
  Bell,
  Palette,
  Shield,
  Zap,
  Moon,
  Sun,
  Monitor,
  GraduationCap,
  Mail,
  Phone,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Check,
  ChevronRight,
  Sparkles,
  Lock,
  Eye,
  Trash2,
  Download,
  BellRing,
  BellOff,
  Volume2,
  Smartphone,
} from "lucide-react";
import Header from "@/components/layout/header";
import { mockUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "ai", label: "AI & Matching", icon: Zap },
  { id: "privacy", label: "Privacy & Security", icon: Shield },
];

const THEMES = [
  { value: "dark", label: "Dark", icon: Moon, desc: "Pastel dark mode" },
  { value: "light", label: "Light", icon: Sun, desc: "Clean light mode" },
  { value: "system", label: "System", icon: Monitor, desc: "Follow OS setting" },
];

const ACCENT_COLORS = [
  { label: "Lavender", value: "lavender", hex: "#C4B5FD" },
  { label: "Baby Blue", value: "blue", hex: "#93C5FD" },
  { label: "Pink", value: "pink", hex: "#F9A8D4" },
  { label: "Mint", value: "mint", hex: "#6EE7B7" },
  { label: "Gold", value: "gold", hex: "#FCD34D" },
  { label: "Coral", value: "coral", hex: "#FCA5A5" },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "relative w-11 h-6 rounded-full transition-all duration-300 shrink-0",
        checked ? "bg-lavender" : "bg-muted"
      )}
    >
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
      />
    </button>
  );
}

function SettingRow({
  icon: Icon,
  iconColor = "text-muted-foreground",
  label,
  description,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconColor?: string;
  label: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-border last:border-0">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center shrink-0">
          <Icon className={cn("w-4 h-4", iconColor)} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground">{label}</p>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("profile");
  const [accentColor, setAccentColor] = useState("lavender");
  const [notifs, setNotifs] = useState({
    deadlines: true,
    matches: true,
    applications: true,
    reminders: false,
    weekly: true,
    sounds: false,
    mobile: true,
  });
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    shareData: false,
    analytics: true,
    twoFactor: false,
  });
  const [ai, setAi] = useState({
    smartMatch: true,
    autoSuggest: true,
    deadlinePredict: true,
    personalInsights: true,
    dataTraining: false,
  });
  const [profile, setProfile] = useState({
    name: mockUser.name,
    university: mockUser.university,
    major: mockUser.major,
    year: mockUser.year,
    gpa: mockUser.gpa,
    email: mockUser.email,
    bio: "CS student passionate about AI, startups, and building things that matter.",
    github: "alexchen",
    linkedin: "alex-chen-cs",
    twitter: "alex_builds",
  });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const toggleNotif = (key: keyof typeof notifs) => setNotifs((p) => ({ ...p, [key]: !p[key] }));
  const togglePrivacy = (key: keyof typeof privacy) => setPrivacy((p) => ({ ...p, [key]: !p[key] }));
  const toggleAi = (key: keyof typeof ai) => setAi((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="min-h-screen">
      <Header title="Settings" subtitle="Customize your StudentSphere experience" />

      <div className="flex h-[calc(100vh-64px)]">
        {/* Settings Nav */}
        <div className="w-56 shrink-0 p-4 border-r border-border space-y-1 overflow-y-auto">
          {SECTIONS.map((section) => (
            <motion.button
              key={section.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left",
                activeSection === section.id
                  ? "bg-lavender/15 text-lavender border border-lavender/20"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <section.icon className="w-4 h-4 shrink-0" />
              {section.label}
              {activeSection === section.id && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-lavender" />
              )}
            </motion.button>
          ))}

          <div className="pt-4 border-t border-border mt-4">
            <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-pink hover:bg-pink/10 transition-colors">
              <Trash2 className="w-4 h-4" />
              Delete Account
            </button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="max-w-2xl space-y-6"
          >
            {/* Profile Section */}
            {activeSection === "profile" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-foreground">Profile</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Manage your personal information and academic details
                  </p>
                </div>

                {/* Avatar */}
                <div className="glass-card p-5 flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl gradient-lavender flex items-center justify-center text-xl font-bold text-white shadow-glow-lavender">
                      {mockUser.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-mint flex items-center justify-center border-2 border-card">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{profile.name}</p>
                    <p className="text-xs text-muted-foreground">{profile.email}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="text-xs px-3 py-1.5 rounded-lg gradient-lavender text-white font-medium">
                        Change Photo
                      </button>
                      <button className="text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="glass-card p-5 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: "name", label: "Full Name", icon: User },
                      { key: "email", label: "Email", icon: Mail },
                      { key: "university", label: "University", icon: GraduationCap },
                      { key: "major", label: "Major", icon: GraduationCap },
                      { key: "year", label: "Year", icon: GraduationCap },
                      { key: "gpa", label: "GPA", icon: GraduationCap },
                    ].map(({ key, label, icon: Icon }) => (
                      <div key={key} className={key === "university" ? "col-span-2" : ""}>
                        <label className="text-[11px] font-medium text-muted-foreground block mb-1.5">
                          {label}
                        </label>
                        <div className="relative">
                          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                          <input
                            value={profile[key as keyof typeof profile]}
                            onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bio */}
                  <div>
                    <label className="text-[11px] font-medium text-muted-foreground block mb-1.5">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Social Links */}
                <div className="glass-card p-5 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Social Links</h3>
                  {[
                    { key: "github", icon: Github, label: "GitHub", prefix: "github.com/" },
                    { key: "linkedin", icon: Linkedin, label: "LinkedIn", prefix: "linkedin.com/in/" },
                    { key: "twitter", icon: Twitter, label: "Twitter / X", prefix: "@" },
                  ].map(({ key, icon: Icon, label, prefix }) => (
                    <div key={key}>
                      <label className="text-[11px] font-medium text-muted-foreground block mb-1.5">{label}</label>
                      <div className="flex items-center gap-0 border border-border rounded-xl overflow-hidden bg-muted/50 focus-within:border-primary/40 transition-colors">
                        <span className="px-3 py-2.5 text-xs text-muted-foreground bg-muted/80 border-r border-border whitespace-nowrap flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5" />
                          {prefix}
                        </span>
                        <input
                          value={profile[key as keyof typeof profile]}
                          onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                          className="flex-1 px-3 py-2.5 text-sm text-foreground bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all",
                    saved
                      ? "bg-mint/20 text-mint border border-mint/30"
                      : "gradient-lavender text-white shadow-glow-lavender"
                  )}
                >
                  {saved ? <><Check className="w-4 h-4" /> Saved!</> : "Save Changes"}
                </motion.button>
              </>
            )}

            {/* Notifications Section */}
            {activeSection === "notifications" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-foreground">Notifications</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Control what you hear from StudentSphere
                  </p>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Alert Types</h3>
                  <SettingRow icon={Bell} iconColor="text-pink" label="Deadline Reminders" description="Get notified before opportunities close">
                    <Toggle checked={notifs.deadlines} onChange={() => toggleNotif("deadlines")} />
                  </SettingRow>
                  <SettingRow icon={Zap} iconColor="text-lavender" label="New Matches" description="When new high-match opportunities are found">
                    <Toggle checked={notifs.matches} onChange={() => toggleNotif("matches")} />
                  </SettingRow>
                  <SettingRow icon={BellRing} iconColor="text-mint" label="Application Updates" description="Status changes for your applications">
                    <Toggle checked={notifs.applications} onChange={() => toggleNotif("applications")} />
                  </SettingRow>
                  <SettingRow icon={Globe} iconColor="text-baby-blue" label="Weekly Digest" description="A summary of your activity every Monday">
                    <Toggle checked={notifs.weekly} onChange={() => toggleNotif("weekly")} />
                  </SettingRow>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Channels</h3>
                  <SettingRow icon={Volume2} iconColor="text-lavender" label="Sound Effects" description="Play sounds for notifications">
                    <Toggle checked={notifs.sounds} onChange={() => toggleNotif("sounds")} />
                  </SettingRow>
                  <SettingRow icon={Smartphone} iconColor="text-mint" label="Push Notifications" description="Mobile push notifications">
                    <Toggle checked={notifs.mobile} onChange={() => toggleNotif("mobile")} />
                  </SettingRow>
                  <SettingRow icon={Mail} iconColor="text-baby-blue" label="Email Digests" description="Weekly summary to your inbox">
                    <Toggle checked={notifs.reminders} onChange={() => toggleNotif("reminders")} />
                  </SettingRow>
                </div>
              </>
            )}

            {/* Appearance Section */}
            {activeSection === "appearance" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-foreground">Appearance</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Make StudentSphere look exactly how you like it
                  </p>
                </div>

                {/* Theme */}
                <div className="glass-card p-5 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {THEMES.map((t) => (
                      <motion.button
                        key={t.value}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setTheme(t.value)}
                        className={cn(
                          "p-4 rounded-2xl border-2 text-left transition-all",
                          theme === t.value
                            ? "border-lavender bg-lavender/10"
                            : "border-border bg-muted/30 hover:border-border/80"
                        )}
                      >
                        <t.icon className={cn("w-5 h-5 mb-2", theme === t.value ? "text-lavender" : "text-muted-foreground")} />
                        <p className={cn("text-xs font-semibold", theme === t.value ? "text-lavender" : "text-foreground")}>
                          {t.label}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{t.desc}</p>
                        {theme === t.value && (
                          <div className="mt-2 flex items-center gap-1 text-[10px] text-lavender font-medium">
                            <Check className="w-3 h-3" /> Active
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Accent Color */}
                <div className="glass-card p-5 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Accent Color</h3>
                  <div className="flex flex-wrap gap-3">
                    {ACCENT_COLORS.map((color) => (
                      <motion.button
                        key={color.value}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setAccentColor(color.value)}
                        className="flex flex-col items-center gap-1.5"
                      >
                        <div
                          className={cn(
                            "w-10 h-10 rounded-xl border-2 transition-all",
                            accentColor === color.value ? "border-white scale-110" : "border-transparent"
                          )}
                          style={{ background: color.hex }}
                        >
                          {accentColor === color.value && (
                            <Check className="w-full h-full text-white p-2.5" />
                          )}
                        </div>
                        <span className="text-[10px] text-muted-foreground">{color.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Preview */}
                <div className="glass-card p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Preview</h3>
                  <div className="rounded-xl p-4 bg-muted/30 border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-xl gradient-lavender flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Google SWE Intern</p>
                        <p className="text-[10px] text-muted-foreground">96% match · 45 days left</p>
                      </div>
                      <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-lavender/15 text-lavender border border-lavender/20 font-semibold">
                        Save
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[96%] rounded-full gradient-mixed" />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* AI & Matching Section */}
            {activeSection === "ai" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-foreground">AI & Matching</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Configure how StudentSphere's AI works for you
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl p-5 border border-lavender/20"
                  style={{ background: "linear-gradient(135deg, rgba(196,181,253,0.08), rgba(147,197,253,0.06))" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl gradient-mixed flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">AI Score: 94/100</p>
                      <p className="text-xs text-muted-foreground">Your matching accuracy</p>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "94%" }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-full gradient-mixed"
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-2">Add 2 more skills to reach 100%</p>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">AI Features</h3>
                  <SettingRow icon={Zap} iconColor="text-lavender" label="Smart Matching" description="AI-powered opportunity matching based on your profile">
                    <Toggle checked={ai.smartMatch} onChange={() => toggleAi("smartMatch")} />
                  </SettingRow>
                  <SettingRow icon={Sparkles} iconColor="text-mint" label="Auto-Suggestions" description="Proactively suggest opportunities you haven't seen">
                    <Toggle checked={ai.autoSuggest} onChange={() => toggleAi("autoSuggest")} />
                  </SettingRow>
                  <SettingRow icon={Bell} iconColor="text-pink" label="Deadline Prediction" description="AI predicts when to start your application">
                    <Toggle checked={ai.deadlinePredict} onChange={() => toggleAi("deadlinePredict")} />
                  </SettingRow>
                  <SettingRow icon={Eye} iconColor="text-baby-blue" label="Personal Insights" description="Weekly reports on your opportunity landscape">
                    <Toggle checked={ai.personalInsights} onChange={() => toggleAi("personalInsights")} />
                  </SettingRow>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Data & Privacy</h3>
                  <SettingRow icon={Shield} iconColor="text-mint" label="Help Improve AI" description="Allow anonymized data to train our models">
                    <Toggle checked={ai.dataTraining} onChange={() => toggleAi("dataTraining")} />
                  </SettingRow>
                </div>
              </>
            )}

            {/* Privacy & Security */}
            {activeSection === "privacy" && (
              <>
                <div>
                  <h2 className="text-base font-bold text-foreground">Privacy & Security</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Control your data and account security
                  </p>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Profile Visibility</h3>
                  <SettingRow icon={Eye} iconColor="text-lavender" label="Public Profile" description="Others can view your public profile and activity">
                    <Toggle checked={privacy.profilePublic} onChange={() => togglePrivacy("profilePublic")} />
                  </SettingRow>
                  <SettingRow icon={Globe} iconColor="text-baby-blue" label="Share Application Data" description="Share application data for better recommendations">
                    <Toggle checked={privacy.shareData} onChange={() => togglePrivacy("shareData")} />
                  </SettingRow>
                  <SettingRow icon={Zap} iconColor="text-mint" label="Usage Analytics" description="Help us improve with anonymized usage data">
                    <Toggle checked={privacy.analytics} onChange={() => togglePrivacy("analytics")} />
                  </SettingRow>
                </div>

                <div className="glass-card p-5">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Account Security</h3>
                  <SettingRow icon={Lock} iconColor="text-lavender" label="Two-Factor Authentication" description="Add an extra layer of security">
                    <Toggle checked={privacy.twoFactor} onChange={() => togglePrivacy("twoFactor")} />
                  </SettingRow>
                  <SettingRow icon={Phone} iconColor="text-mint" label="Change Password" description="Last changed 30 days ago">
                    <button className="text-xs px-3 py-1.5 rounded-xl bg-muted text-muted-foreground hover:text-foreground hover:bg-accent transition-colors border border-border flex items-center gap-1.5">
                      Update <ChevronRight className="w-3 h-3" />
                    </button>
                  </SettingRow>
                </div>

                <div className="glass-card p-5 space-y-3">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Data Management</h3>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-muted/30 border border-border hover:border-baby-blue/30 text-baby-blue transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <div className="text-left">
                      <p className="text-xs font-semibold">Export My Data</p>
                      <p className="text-[10px] text-muted-foreground">Download all your data as JSON</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-pink/5 border border-pink/20 hover:bg-pink/10 text-pink transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    <div className="text-left">
                      <p className="text-xs font-semibold">Delete Account</p>
                      <p className="text-[10px] text-pink/70">Permanently delete your account and data</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
