"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart3, TrendingUp, TrendingDown, Activity,
  Calendar, Download, Filter, RefreshCw, Sparkles,
  Users, FileText, Briefcase, Award, Clock,
  ArrowUpRight, ArrowDownRight, Target, Zap
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const timeRanges = ["7 Days", "30 Days", "90 Days", "1 Year"];
const metrics = [
  { label: "Profile Views", value: "2,847", change: "+12.5%", trend: "up", icon: Users },
  { label: "Resume Downloads", value: "156", change: "+8.3%", trend: "up", icon: FileText },
  { label: "Job Applications", value: "43", change: "-2.1%", trend: "down", icon: Briefcase },
  { label: "Interview Invites", value: "12", change: "+25.0%", trend: "up", icon: Award },
];

const activityData = [
  { day: "Mon", applications: 3, views: 45, interviews: 1 },
  { day: "Tue", applications: 5, views: 62, interviews: 0 },
  { day: "Wed", applications: 2, views: 38, interviews: 2 },
  { day: "Thu", applications: 8, views: 89, interviews: 1 },
  { day: "Fri", applications: 4, views: 56, interviews: 0 },
  { day: "Sat", applications: 1, views: 23, interviews: 0 },
  { day: "Sun", applications: 0, views: 15, interviews: 0 },
];

const skillProgress = [
  { skill: "JavaScript", progress: 95, growth: "+5%" },
  { skill: "TypeScript", progress: 88, growth: "+12%" },
  { skill: "React", progress: 92, growth: "+8%" },
  { skill: "Node.js", progress: 78, growth: "+15%" },
  { skill: "Python", progress: 72, growth: "+3%" },
];

const recentActivities = [
  { type: "application", title: "Applied to Senior Developer at TechCorp", time: "2 hours ago", icon: Briefcase },
  { type: "view", title: "Recruiter from InnovateTech viewed your profile", time: "5 hours ago", icon: Users },
  { type: "interview", title: "Interview scheduled with DesignHub", time: "1 day ago", icon: Award },
  { type: "download", title: "Resume downloaded by HR Manager", time: "2 days ago", icon: FileText },
  { type: "skill", title: "Completed TypeScript advanced course", time: "3 days ago", icon: Zap },
];

const goals = [
  { title: "Land Senior Developer Role", progress: 75, deadline: "2 months", icon: Target },
  { title: "Complete Cloud Certification", progress: 45, deadline: "3 months", icon: Award },
  { title: "Build 3 Portfolio Projects", progress: 60, deadline: "4 months", icon: Sparkles },
];

export function PremiumAnalytics() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("30 Days");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const ActivityChart = () => {
    const maxValue = Math.max(...activityData.map(d => d.views));
    const chartHeight = 200;
    const barWidth = 40;
    const gap = 20;

    return (
      <div className="h-64 flex items-end justify-around gap-2">
        {activityData.map((data, index) => (
          <motion.div
            key={data.day}
            initial={{ height: 0 }}
            animate={{ height: `${(data.views / maxValue) * 100}%` }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="flex-1 flex flex-col items-center gap-2"
          >
            <div className="w-full relative">
              <div
                className="w-full bg-gradient-to-t from-[var(--color-burgundy)] to-[var(--color-burgundy-light)] rounded-t-lg transition-all hover:from-[var(--color-burgundy-dark)] hover:to-[var(--color-burgundy)]"
                style={{ height: `${(data.views / maxValue) * 100}%` }}
              />
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-[var(--color-black-elevated)] border border-[var(--glass-border)] text-xs text-[var(--color-white)] opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                {data.views} views
              </div>
            </div>
            <span className="text-xs text-[var(--color-white-muted)]">{data.day}</span>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[var(--color-black)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-[var(--color-white)]"
            >
              <BarChart3 className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Analytics Dashboard</span>
            </motion.button>
            <PremiumBadge variant="success">Real-time</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg p-1">
              {timeRanges.map((range) => (
                <motion.button
                  key={range}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTimeRange(range)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    selectedTimeRange === range
                      ? "bg-[var(--color-burgundy)] text-white"
                      : "text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
                  }`}
                >
                  {range}
                </motion.button>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className={`w-10 h-10 flex items-center justify-center rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)] transition-colors ${
                isRefreshing ? "animate-spin" : ""
              }`}
            >
              <RefreshCw className="w-5 h-5" />
            </motion.button>
            
            <PremiumButton variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
              Export
            </PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Metrics Overview */}
            <ScrollReveal>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <PremiumCard variant="glass" hover className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center">
                          <metric.icon className="w-6 h-6 text-[var(--color-burgundy)]" />
                        </div>
                        <div className={`flex items-center gap-1 text-sm font-semibold ${
                          metric.trend === "up" ? "text-emerald-400" : "text-red-400"
                        }`}>
                          {metric.trend === "up" ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4" />
                          )}
                          {metric.change}
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-[var(--color-white)] mb-1">{metric.value}</p>
                      <p className="text-sm text-[var(--color-white-muted)]">{metric.label}</p>
                    </PremiumCard>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Activity Chart */}
            <ScrollReveal delay={0.1}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--color-white)]">Activity Overview</h3>
                    <p className="text-sm text-[var(--color-white-muted)]">Profile views, applications, and interviews</p>
                  </div>
                  <PremiumBadge variant="info">{selectedTimeRange}</PremiumBadge>
                </div>
                <ActivityChart />
              </PremiumCard>
            </ScrollReveal>

            {/* Skill Progress & Goals */}
            <div className="grid lg:grid-cols-2 gap-8">
              <ScrollReveal delay={0.2}>
                <PremiumCard variant="glass" className="p-6">
                  <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6">Skill Growth</h3>
                  
                  <div className="space-y-6">
                    {skillProgress.map((skill, index) => (
                      <motion.div
                        key={skill.skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[var(--color-white)]">{skill.skill}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-[var(--color-white-muted)]">{skill.progress}%</span>
                            <PremiumBadge variant="success" size="sm">{skill.growth}</PremiumBadge>
                          </div>
                        </div>
                        <PremiumProgress value={skill.progress} size="sm" variant="success" />
                      </motion.div>
                    ))}
                  </div>
                </PremiumCard>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <PremiumCard variant="glass" className="p-6">
                  <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6">Career Goals</h3>
                  
                  <div className="space-y-4">
                    {goals.map((goal, index) => (
                      <motion.div
                        key={goal.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                            <goal.icon className="w-5 h-5 text-[var(--color-burgundy)]" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-[var(--color-white)] mb-1">{goal.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-[var(--color-white-muted)]">
                              <Clock className="w-3 h-3" />
                              <span>{goal.deadline}</span>
                            </div>
                          </div>
                          <PremiumBadge variant="info">{goal.progress}%</PremiumBadge>
                        </div>
                        <PremiumProgress value={goal.progress} size="sm" variant="default" />
                      </motion.div>
                    ))}
                  </div>
                </PremiumCard>
              </ScrollReveal>
            </div>

            {/* Recent Activity */}
            <ScrollReveal delay={0.4}>
              <PremiumCard variant="glass" className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[var(--color-white)]">Recent Activity</h3>
                  <PremiumButton variant="outline" size="sm">View All</PremiumButton>
                </div>
                
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <motion.div
                      key={activity.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--glass-border)]/50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                        <activity.icon className="w-5 h-5 text-[var(--color-burgundy)]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--color-white)] mb-1">{activity.title}</p>
                        <p className="text-xs text-[var(--color-white-muted)]">{activity.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </PremiumCard>
            </ScrollReveal>

            {/* AI Insights */}
            <ScrollReveal delay={0.5}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-[var(--color-burgundy)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[var(--color-white)] mb-4">AI-Powered Insights</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-5 h-5 text-emerald-400" />
                          <span className="text-sm font-semibold text-[var(--color-white)]">Strong Momentum</span>
                        </div>
                        <p className="text-xs text-[var(--color-white-muted)]">
                          Your profile views increased by 12.5% this week. Keep optimizing your resume.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="w-5 h-5 text-[var(--color-burgundy)]" />
                          <span className="text-sm font-semibold text-[var(--color-white)]">Goal Progress</span>
                        </div>
                        <p className="text-xs text-[var(--color-white-muted)]">
                          You&apos;re 75% towards your Senior Developer goal. Focus on system design skills.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="w-5 h-5 text-yellow-400" />
                          <span className="text-sm font-semibold text-[var(--color-white)]">Engagement Alert</span>
                        </div>
                        <p className="text-xs text-[var(--color-white-muted)]">
                          3 recruiters viewed your profile today. Consider updating your availability status.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>
          </div>
        </main>
      </div>
    </div>
  );
}
