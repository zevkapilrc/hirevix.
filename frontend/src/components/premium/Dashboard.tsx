"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, FileText, TrendingUp, Briefcase, 
  MessageSquare, BookOpen, Brain, BarChart3,
  Bell, Search, Settings, User, ChevronRight,
  Activity, Calendar, Target, Award, Zap
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, staggerContainer, staggerItem } from "@/src/lib/animations/framer-variants";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: FileText, label: "Resume Forge", active: false },
  { icon: Briefcase, label: "Career Radar", active: false },
  { icon: MessageSquare, label: "Interview Arena", active: false },
  { icon: TrendingUp, label: "Growth Path", active: false },
  { icon: MapPin, label: "Job Matches", active: false },
  { icon: BookOpen, label: "Learning Path", active: false },
  { icon: Brain, label: "Skill DNA", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
];

const quickActions = [
  { icon: FileText, label: "Upload Resume", color: "from-blue-500 to-cyan-500" },
  { icon: MessageSquare, label: "Practice Interview", color: "from-orange-500 to-red-500" },
  { icon: Briefcase, label: "Browse Jobs", color: "from-purple-500 to-pink-500" },
  { icon: BookOpen, label: "Start Learning", color: "from-green-500 to-emerald-500" },
];

const recentActivity = [
  { icon: FileText, title: "Resume analyzed", time: "2 hours ago", detail: "ATS Score: 92%" },
  { icon: MessageSquare, title: "Interview practice", time: "Yesterday", detail: "Confidence: 85%" },
  { icon: BookOpen, title: "Course completed", time: "2 days ago", detail: "React Fundamentals" },
  { icon: Briefcase, title: "Job application", time: "3 days ago", detail: "Senior Developer at TechCorp" },
];

const stats = [
  { icon: Target, label: "Career Score", value: 85, change: "+5%", color: "text-emerald-400" },
  { icon: Award, label: "Skills Mastered", value: 12, change: "+2", color: "text-blue-400" },
  { icon: Activity, label: "Interview Ready", value: 78, change: "+8%", color: "text-purple-400" },
  { icon: Zap, label: "Learning Streak", value: 15, change: "days", color: "text-orange-400" },
];

export function PremiumDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-black)]">
      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          animate={{ width: sidebarCollapsed ? 80 : 280 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 left-0 h-screen bg-[var(--color-black-elevated)] border-r border-[var(--glass-border)] z-50"
        >
          {/* Logo */}
          <div className="p-6 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h1 className="text-lg font-bold text-[var(--color-white)] font-display">HIREVIX</h1>
                </motion.div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item, index) => (
              <motion.button
                key={item.label}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-200
                  ${item.active 
                    ? "bg-[var(--color-burgundy)]/10 text-[var(--color-burgundy)]" 
                    : "text-[var(--color-white-muted)] hover:text-[var(--color-white)] hover:bg-[var(--glass-bg)]"
                  }
                `}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-medium"
                  >
                    {item.label}
                  </motion.span>
                )}
              </motion.button>
            ))}
          </nav>

          {/* Collapse Toggle */}
          <div className="absolute bottom-6 left-6 right-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
            >
              <ChevronRight className={`w-5 h-5 transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`} />
              {!sidebarCollapsed && <span className="text-sm font-medium">Collapse</span>}
            </motion.button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-20" : "ml-72"}`}>
          {/* Top Bar */}
          <header className="sticky top-0 z-40 bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]">
            <div className="flex items-center justify-between px-8 py-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-[var(--color-white)] font-display">Dashboard</h2>
                <PremiumBadge variant="success">Pro Plan</PremiumBadge>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-white-muted)]" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-64 pl-10 pr-4 py-2 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl text-[var(--color-white)] placeholder:text-[var(--color-white-muted)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                  />
                </div>
                
                {/* Notifications */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--color-burgundy)] rounded-full" />
                </motion.button>
                
                {/* Profile */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--glass-bg)]/80 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-burgundy)] to-[var(--color-burgundy-dark)] flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-[var(--color-white)] hidden sm:block">John Doe</span>
                </motion.button>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-8 space-y-8">
            {/* Welcome Section */}
            <ScrollReveal>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-[var(--color-white)] font-display mb-2">
                  Welcome back, John
                </h1>
                <p className="text-[var(--color-white-muted)]">
                  Here&apos;s what&apos;s happening with your career journey today.
                </p>
              </div>
            </ScrollReveal>

            {/* Stats Grid */}
            <ScrollReveal delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <PremiumCard key={stat.label} variant="glass" hover>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center">
                          <stat.icon className="w-6 h-6 text-[var(--color-burgundy)]" />
                        </div>
                        <span className={`text-sm font-semibold ${stat.color}`}>
                          {stat.change}
                        </span>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-[var(--color-white)]">{stat.value}</p>
                        <p className="text-sm text-[var(--color-white-muted)]">{stat.label}</p>
                      </div>
                    </div>
                  </PremiumCard>
                ))}
              </div>
            </ScrollReveal>

            {/* Quick Actions */}
            <ScrollReveal delay={0.2}>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-white)] mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={action.label}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative p-6 rounded-2xl bg-[var(--color-black-elevated)] border border-[var(--glass-border)] hover:border-[var(--color-burgundy)]/30 transition-all group"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-sm font-medium text-[var(--color-white)]">{action.label}</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Activity */}
              <ScrollReveal delay={0.3} className="lg:col-span-2">
                <PremiumCard variant="glass" className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-[var(--color-white)]">Recent Activity</h3>
                    <button className="text-sm text-[var(--color-burgundy)] hover:underline font-medium">View All</button>
                  </div>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={activity.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:bg-[var(--glass-bg)]/80 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                          <activity.icon className="w-5 h-5 text-[var(--color-burgundy)]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--color-white)]">{activity.title}</p>
                          <p className="text-xs text-[var(--color-white-muted)]">{activity.detail}</p>
                        </div>
                        <span className="text-xs text-[var(--color-white-muted)] flex-shrink-0">{activity.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </PremiumCard>
              </ScrollReveal>

              {/* Progress Overview */}
              <ScrollReveal delay={0.4}>
                <PremiumCard variant="glass" className="p-6 space-y-6">
                  <h3 className="text-lg font-semibold text-[var(--color-white)]">Your Progress</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Resume Optimization</span>
                        <span className="text-[var(--color-white-muted)]">92%</span>
                      </div>
                      <PremiumProgress value={92} size="sm" variant="success" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Interview Skills</span>
                        <span className="text-[var(--color-white-muted)]">78%</span>
                      </div>
                      <PremiumProgress value={78} size="sm" variant="default" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Skill Development</span>
                        <span className="text-[var(--color-white-muted)]">65%</span>
                      </div>
                      <PremiumProgress value={65} size="sm" variant="warning" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--color-white)]">Job Applications</span>
                        <span className="text-[var(--color-white-muted)]">45%</span>
                      </div>
                      <PremiumProgress value={45} size="sm" variant="error" />
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl bg-[var(--color-burgundy)] text-white font-semibold hover:bg-[var(--color-burgundy-dark)] transition-colors"
                  >
                    View Detailed Report
                  </motion.button>
                </PremiumCard>
              </ScrollReveal>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
