"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, Clock, Award, Target, Play, 
  CheckCircle2, Lock, Star, TrendingUp, 
  ChevronRight, Sparkles, Calendar, Users
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const learningPaths = [
  {
    id: 1,
    title: "Full Stack Developer",
    description: "Master both frontend and backend development",
    duration: "6 months",
    courses: 12,
    students: "15K+",
    progress: 65,
    status: "in-progress",
    icon: BookOpen,
    color: "from-burgundy-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Cloud Architecture",
    description: "Build scalable cloud infrastructure",
    duration: "4 months",
    courses: 8,
    students: "8K+",
    progress: 30,
    status: "in-progress",
    icon: Target,
    color: "from-orange-500 to-red-500"
  },
  {
    id: 3,
    title: "Machine Learning",
    description: "Learn AI and data science fundamentals",
    duration: "8 months",
    courses: 15,
    students: "12K+",
    progress: 0,
    status: "locked",
    icon: Sparkles,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 4,
    title: "DevOps Engineering",
    description: "Master CI/CD and containerization",
    duration: "5 months",
    courses: 10,
    students: "10K+",
    progress: 0,
    status: "locked",
    icon: TrendingUp,
    color: "from-green-500 to-emerald-500"
  }
];

const courses = [
  {
    id: 1,
    title: "React Fundamentals",
    instructor: "Sarah Johnson",
    duration: "8 hours",
    lessons: 24,
    rating: 4.8,
    students: "25K+",
    progress: 100,
    completed: true,
    image: "bg-gradient-to-br from-burgundy-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Advanced TypeScript",
    instructor: "Mike Chen",
    duration: "12 hours",
    lessons: 36,
    rating: 4.9,
    students: "18K+",
    progress: 75,
    completed: false,
    image: "bg-gradient-to-br from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    instructor: "Emily Davis",
    duration: "10 hours",
    lessons: 30,
    rating: 4.7,
    students: "20K+",
    progress: 45,
    completed: false,
    image: "bg-gradient-to-br from-orange-500 to-red-500"
  },
  {
    id: 4,
    title: "Database Design & Optimization",
    instructor: "Alex Thompson",
    duration: "6 hours",
    lessons: 18,
    rating: 4.8,
    students: "15K+",
    progress: 0,
    completed: false,
    image: "bg-gradient-to-br from-green-500 to-emerald-500"
  },
  {
    id: 5,
    title: "API Development & Security",
    instructor: "Lisa Wang",
    duration: "8 hours",
    lessons: 24,
    rating: 4.6,
    students: "12K+",
    progress: 0,
    completed: false,
    image: "bg-gradient-to-br from-indigo-500 to-violet-500"
  }
];

const milestones = [
  { id: 1, title: "Complete React Basics", completed: true, date: "Jan 15, 2024" },
  { id: 2, title: "Build First Project", completed: true, date: "Feb 20, 2024" },
  { id: 3, title: "Master TypeScript", completed: false, date: "In Progress" },
  { id: 4, title: "Backend Integration", completed: false, date: "Upcoming" },
  { id: 5, title: "Full Stack Project", completed: false, date: "Upcoming" }
];

export function PremiumLearningPath() {
  const [selectedPath, setSelectedPath] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in-progress": return <PremiumBadge variant="success">In Progress</PremiumBadge>;
      case "completed": return <PremiumBadge variant="success">Completed</PremiumBadge>;
      case "locked": return <PremiumBadge variant="info">Locked</PremiumBadge>;
      default: return null;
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
              <BookOpen className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Learning Path</span>
            </motion.button>
            <PremiumBadge variant="success">2 Active Paths</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <PremiumButton variant="outline" size="sm">My Certificates</PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Learning Paths */}
        <aside className="w-80 border-r border-[var(--glass-border)] p-6 space-y-6 hidden lg:block">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-white)] mb-4">Your Learning Paths</h3>
            <div className="space-y-3">
              {learningPaths.map((path) => (
                <motion.button
                  key={path.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPath(path.id)}
                  disabled={path.status === "locked"}
                  className={`
                    w-full p-4 rounded-xl border transition-all text-left
                    ${selectedPath === path.id
                      ? "border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/10"
                      : path.status === "locked"
                        ? "border-[var(--glass-border)] bg-[var(--glass-bg)] opacity-50 cursor-not-allowed"
                        : "border-[var(--glass-border)] bg-[var(--glass-bg)] hover:border-[var(--glass-border)]/50"
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg ${path.color} flex items-center justify-center flex-shrink-0`}>
                      {path.status === "locked" ? (
                        <Lock className="w-5 h-5 text-white" />
                      ) : (
                        <path.icon className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[var(--color-white)] mb-1">{path.title}</h4>
                      <p className="text-xs text-[var(--color-white-muted)] mb-2">{path.description}</p>
                      <div className="flex items-center gap-2 text-xs text-[var(--color-white-muted)]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {path.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          {path.courses} courses
                        </span>
                      </div>
                      {path.status === "in-progress" && (
                        <div className="mt-2">
                          <PremiumProgress value={path.progress} size="sm" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Path Overview */}
            <ScrollReveal>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-[var(--color-white)] font-display">
                        {learningPaths.find(p => p.id === selectedPath)?.title}
                      </h2>
                      {getStatusBadge(learningPaths.find(p => p.id === selectedPath)?.status || "")}
                    </div>
                    <p className="text-[var(--color-white-muted)]">
                      {learningPaths.find(p => p.id === selectedPath)?.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--color-white-muted)]">Overall Progress</p>
                    <p className="text-3xl font-bold text-[var(--color-burgundy)]">
                      {learningPaths.find(p => p.id === selectedPath)?.progress}%
                    </p>
                  </div>
                </div>
                
                <PremiumProgress value={learningPaths.find(p => p.id === selectedPath)?.progress || 0} size="lg" showLabel />
                
                <div className="grid grid-cols-3 gap-6 mt-6 pt-6 border-t border-[var(--glass-border)]">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[var(--color-white)]">
                      {learningPaths.find(p => p.id === selectedPath)?.courses}
                    </p>
                    <p className="text-sm text-[var(--color-white-muted)]">Total Courses</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[var(--color-white)]">
                      {learningPaths.find(p => p.id === selectedPath)?.students}
                    </p>
                    <p className="text-sm text-[var(--color-white-muted)]">Students Enrolled</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[var(--color-white)]">
                      {learningPaths.find(p => p.id === selectedPath)?.duration}
                    </p>
                    <p className="text-sm text-[var(--color-white-muted)]">Duration</p>
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>

            {/* Milestones */}
            <ScrollReveal delay={0.1}>
              <PremiumCard variant="glass" className="p-6">
                <h3 className="text-lg font-semibold text-[var(--color-white)] mb-6">Milestones</h3>
                
                <div className="relative">
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[var(--glass-border)]" />
                  
                  <div className="space-y-6">
                    {milestones.map((milestone, index) => (
                      <motion.div
                        key={milestone.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-16"
                      >
                        <div className={`absolute left-4 top-1 w-5 h-5 rounded-full border-4 ${
                          milestone.completed 
                            ? "bg-emerald-500 border-emerald-500/30" 
                            : "bg-[var(--color-gray-700)] border-[var(--color-gray-700)]/30"
                        }`} />
                        
                        <div className={`p-4 rounded-xl ${
                          milestone.completed 
                            ? "bg-emerald-500/10 border border-emerald-500/20" 
                            : "bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {milestone.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Clock className="w-5 h-5 text-[var(--color-white-muted)]" />
                              )}
                              <span className={`font-medium ${
                                milestone.completed 
                                  ? "text-[var(--color-white)]" 
                                  : "text-[var(--color-white-muted)]"
                              }`}>
                                {milestone.title}
                              </span>
                            </div>
                            <span className="text-sm text-[var(--color-white-muted)]">{milestone.date}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>

            {/* Courses */}
            <ScrollReveal delay={0.2}>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6">Course Curriculum</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <PremiumCard variant="glass" hover className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-16 h-16 rounded-xl ${course.image} flex items-center justify-center flex-shrink-0`}>
                            <BookOpen className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-1">
                              <h4 className="text-base font-semibold text-[var(--color-white)]">{course.title}</h4>
                              {course.completed && (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-sm text-[var(--color-white-muted)]">{course.instructor}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-4 text-sm text-[var(--color-white-muted)]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {course.lessons} lessons
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            {course.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {course.students}
                          </span>
                        </div>
                        
                        {!course.completed && (
                          <div className="mb-4">
                            <PremiumProgress value={course.progress} size="sm" />
                          </div>
                        )}
                        
                        <div className="flex items-center gap-3">
                          {course.completed ? (
                            <PremiumButton variant="outline" size="sm" fullWidth>
                              Review Course
                            </PremiumButton>
                          ) : course.progress > 0 ? (
                            <PremiumButton size="sm" fullWidth icon={<Play className="w-4 h-4" />}>
                              Continue
                            </PremiumButton>
                          ) : (
                            <PremiumButton 
                              size="sm" 
                              fullWidth 
                              icon={<Play className="w-4 h-4" />}
                              disabled={index > 0 && !courses[index - 1].completed}
                            >
                              {index > 0 && !courses[index - 1].completed ? "Locked" : "Start Course"}
                            </PremiumButton>
                          )}
                        </div>
                      </PremiumCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </main>
      </div>
    </div>
  );
}
