"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, Target, DollarSign, Calendar, 
  Briefcase, BookOpen, Zap, ChevronRight, CheckCircle2,
  ArrowRight, Sparkles, Award, Clock
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const careerStages = [
  {
    id: 1,
    title: "Junior Developer",
    level: "Entry Level",
    salary: "$60k - $80k",
    duration: "1-2 years",
    skills: ["JavaScript", "React", "Git", "CSS"],
    status: "completed",
    icon: Briefcase
  },
  {
    id: 2,
    title: "Mid-Level Developer",
    level: "Intermediate",
    salary: "$80k - $120k",
    duration: "2-4 years",
    skills: ["TypeScript", "Node.js", "Testing", "CI/CD"],
    status: "current",
    icon: Zap
  },
  {
    id: 3,
    title: "Senior Developer",
    level: "Senior",
    salary: "$120k - $160k",
    duration: "4-6 years",
    skills: ["Architecture", "Leadership", "Performance", "Security"],
    status: "upcoming",
    icon: Award
  },
  {
    id: 4,
    title: "Tech Lead",
    level: "Leadership",
    salary: "$160k - $200k",
    duration: "6-8 years",
    skills: ["Team Management", "Strategy", "Mentoring", "Planning"],
    status: "upcoming",
    icon: Target
  },
  {
    id: 5,
    title: "Engineering Manager",
    level: "Management",
    salary: "$200k - $280k",
    duration: "8+ years",
    skills: ["People Management", "Budgeting", "Hiring", "Communication"],
    status: "upcoming",
    icon: TrendingUp
  }
];

const skillGaps = [
  { skill: "System Design", current: 60, required: 85, priority: "high" },
  { skill: "Cloud Architecture", current: 45, required: 80, priority: "high" },
  { skill: "Team Leadership", current: 55, required: 75, priority: "medium" },
  { skill: "DevOps", current: 70, required: 80, priority: "low" },
];

const recommendedCourses = [
  {
    title: "Advanced System Design",
    provider: "Udemy",
    duration: "12 hours",
    rating: 4.8,
    students: "50K+",
    image: "bg-gradient-to-br from-burgundy-500 to-cyan-500"
  },
  {
    title: "AWS Solutions Architect",
    provider: "Coursera",
    duration: "8 weeks",
    rating: 4.9,
    students: "100K+",
    image: "bg-gradient-to-br from-orange-500 to-red-500"
  },
  {
    title: "Leadership Fundamentals",
    provider: "LinkedIn Learning",
    duration: "6 hours",
    rating: 4.7,
    students: "25K+",
    image: "bg-gradient-to-br from-purple-500 to-pink-500"
  }
];

export function PremiumCareerPath() {
  const [selectedStage, setSelectedStage] = useState(2);
  const [showDetails, setShowDetails] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "current": return "text-[var(--color-burgundy)] bg-[var(--color-burgundy)]/10 border-[var(--color-burgundy)]/20";
      case "upcoming": return "text-[var(--color-white-muted)] bg-[var(--glass-bg)] border-[var(--glass-border)]";
      default: return "";
    }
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
              <TrendingUp className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Career Growth Path</span>
            </motion.button>
            <PremiumBadge variant="success">On Track</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <PremiumButton variant="outline" size="sm">Export Plan</PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Career Progress Overview */}
            <ScrollReveal>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[var(--color-white)] font-display mb-2">
                      Your Career Journey
                    </h2>
                    <p className="text-[var(--color-white-muted)]">
                      Track your progress from Junior Developer to Engineering Manager
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--color-white-muted)]">Overall Progress</p>
                    <p className="text-3xl font-bold text-[var(--color-burgundy)]">42%</p>
                  </div>
                </div>
                
                <PremiumProgress value={42} size="lg" showLabel />
              </PremiumCard>
            </ScrollReveal>

            {/* Career Timeline */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-[var(--color-white)]">Career Timeline</h3>
                
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[var(--glass-border)]" />
                  
                  {/* Stages */}
                  <div className="space-y-6">
                    {careerStages.map((stage, index) => (
                      <motion.div
                        key={stage.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-20"
                      >
                        {/* Timeline Dot */}
                        <div className={`absolute left-6 top-6 w-5 h-5 rounded-full border-4 ${
                          stage.status === "completed" 
                            ? "bg-emerald-500 border-emerald-500/30" 
                            : stage.status === "current" 
                              ? "bg-[var(--color-burgundy)] border-[var(--color-burgundy)]/30" 
                              : "bg-[var(--color-gray-700)] border-[var(--color-gray-700)]/30"
                        }`} />
                        
                        {/* Stage Card */}
                        <PremiumCard
                          variant={stage.status === "current" ? "elevated" : "glass"}
                          hover
                          className={`p-6 cursor-pointer transition-all ${
                            selectedStage === stage.id ? "border-[var(--color-burgundy)]" : ""
                          }`}
                          onClick={() => setSelectedStage(stage.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                stage.status === "completed" 
                                  ? "bg-emerald-500/10" 
                                  : stage.status === "current" 
                                    ? "bg-[var(--color-burgundy)]/10" 
                                    : "bg-[var(--glass-bg)]"
                              }`}>
                                <stage.icon className={`w-6 h-6 ${
                                  stage.status === "completed" 
                                    ? "text-emerald-400" 
                                    : stage.status === "current" 
                                      ? "text-[var(--color-burgundy)]" 
                                      : "text-[var(--color-white-muted)]"
                                }`} />
                              </div>
                              
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="text-lg font-semibold text-[var(--color-white)]">{stage.title}</h4>
                                  {stage.status === "completed" && (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                  )}
                                  {stage.status === "current" && (
                                    <PremiumBadge variant="success">Current</PremiumBadge>
                                  )}
                                </div>
                                <p className="text-sm text-[var(--color-white-muted)]">{stage.level}</p>
                              </div>
                            </div>
                            
                            <div className="text-right space-y-1">
                              <div className="flex items-center gap-1 text-sm text-[var(--color-white-muted)]">
                                <DollarSign className="w-4 h-4" />
                                <span className="font-medium text-[var(--color-white)]">{stage.salary}</span>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-[var(--color-white-muted)]">
                                <Clock className="w-4 h-4" />
                                <span>{stage.duration}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Skills */}
                          <div className="mt-4 pt-4 border-t border-[var(--glass-border)]">
                            <div className="flex flex-wrap gap-2">
                              {stage.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-3 py-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-xs font-medium text-[var(--color-white-muted)]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </PremiumCard>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Skill Gaps Analysis */}
            <ScrollReveal delay={0.2}>
              <div className="grid lg:grid-cols-2 gap-6">
                <PremiumCard variant="glass" className="p-6">
                  <h3 className="text-lg font-semibold text-[var(--color-white)] mb-6">Skill Gap Analysis</h3>
                  
                  <div className="space-y-6">
                    {skillGaps.map((gap, index) => (
                      <div key={gap.skill} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[var(--color-white)]">{gap.skill}</span>
                          <PremiumBadge 
                            variant={gap.priority === "high" ? "error" : gap.priority === "medium" ? "warning" : "info"}
                            size="sm"
                          >
                            {gap.priority}
                          </PremiumBadge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-[var(--color-white-muted)]">
                            <span>Current: {gap.current}%</span>
                            <span>Required: {gap.required}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-[var(--color-gray-800)] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${gap.current}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className="h-full bg-[var(--color-burgundy)]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </PremiumCard>

                {/* Recommended Courses */}
                <PremiumCard variant="glass" className="p-6">
                  <h3 className="text-lg font-semibold text-[var(--color-white)] mb-6">Recommended Learning</h3>
                  
                  <div className="space-y-4">
                    {recommendedCourses.map((course, index) => (
                      <motion.div
                        key={course.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--color-burgundy)]/30 transition-colors cursor-pointer"
                      >
                        <div className={`w-16 h-16 rounded-lg ${course.image} flex-shrink-0`} />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-[var(--color-white)] mb-1">{course.title}</h4>
                          <p className="text-xs text-[var(--color-white-muted)] mb-2">{course.provider}</p>
                          <div className="flex items-center gap-3 text-xs text-[var(--color-white-muted)]">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {course.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              {course.rating}
                            </span>
                            <span className="flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              {course.students}
                            </span>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-8 h-8 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center text-[var(--color-burgundy)] hover:bg-[var(--color-burgundy)] hover:text-white transition-colors flex-shrink-0"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                </PremiumCard>
              </div>
            </ScrollReveal>

            {/* Salary Projection */}
            <ScrollReveal delay={0.3}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-[var(--color-white)]">Salary Projection</h3>
                  <PremiumBadge variant="info">5-Year Forecast</PremiumBadge>
                </div>
                
                <div className="grid grid-cols-5 gap-4">
                  {careerStages.map((stage, index) => (
                    <motion.div
                      key={stage.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className={`h-32 rounded-t-lg bg-gradient-to-t ${
                        index <= 1 
                          ? "from-emerald-500/20 to-emerald-500/5" 
                          : index === 2 
                            ? "from-[var(--color-burgundy)]/20 to-[var(--color-burgundy)]/5" 
                            : "from-[var(--color-gray-700)]/20 to-[var(--color-gray-700)]/5"
                      }`} style={{ height: `${40 + index * 30}%` }} />
                      <div className="p-3 rounded-b-lg bg-[var(--glass-bg)] border border-[var(--glass-border)]">
                        <p className="text-xs font-medium text-[var(--color-white)] mb-1">{stage.title}</p>
                        <p className="text-sm font-bold text-[var(--color-burgundy)]">{stage.salary.split(" - ")[0]}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </PremiumCard>
            </ScrollReveal>
          </div>
        </main>
      </div>
    </div>
  );
}
