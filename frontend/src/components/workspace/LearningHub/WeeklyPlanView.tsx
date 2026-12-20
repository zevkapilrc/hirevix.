"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen, Code2, Video, Zap, CheckCircle2, Circle,
  Flame, Trophy, Calendar, Clock, ArrowRight, Sparkles
} from "lucide-react";

interface DayTask {
  id: string;
  type: "video" | "practice" | "project" | "quiz" | "interview" | "revision";
  title: string;
  duration: string;
  done: boolean;
  xp: number;
}

const WEEK_DAYS = [
  {
    day: "Monday", date: "Jul 14",
    tasks: [
      { id: "m1", type: "video",     title: "Docker Fundamentals - Containerization Basics",          duration: "45m", done: true,  xp: 50 },
      { id: "m2", type: "practice",  title: "Docker CLI practice - build, run, compose",               duration: "30m", done: true,  xp: 40 },
      { id: "m3", type: "quiz",      title: "Docker concepts quiz",                                    duration: "15m", done: true,  xp: 30 },
    ],
  },
  {
    day: "Tuesday", date: "Jul 15",
    tasks: [
      { id: "t1", type: "video",     title: "System Design: Caching Strategies (Redis, Memcached)",   duration: "50m", done: true,  xp: 55 },
      { id: "t2", type: "practice",  title: "Implement an LRU cache in TypeScript",                    duration: "40m", done: false, xp: 60 },
      { id: "t3", type: "interview", title: "Mock Q: How would you design Twitter's feed?",            duration: "20m", done: false, xp: 50 },
    ],
  },
  {
    day: "Wednesday", date: "Jul 16",
    tasks: [
      { id: "w1", type: "project",   title: "Mini Project: Build a URL Shortener with Redis cache",   duration: "2h",  done: false, xp: 150 },
      { id: "w2", type: "revision",  title: "Revise Docker + Caching concepts",                        duration: "20m", done: false, xp: 25  },
    ],
  },
  {
    day: "Thursday", date: "Jul 17",
    tasks: [
      { id: "th1", type: "video",    title: "Kubernetes: Pods, Services, Deployments",                duration: "60m", done: false, xp: 65 },
      { id: "th2", type: "practice", title: "Deploy your URL shortener to Kubernetes",                 duration: "45m", done: false, xp: 80 },
    ],
  },
  {
    day: "Friday", date: "Jul 18",
    tasks: [
      { id: "f1", type: "quiz",      title: "Week assessment: Docker + Redis + K8s",                  duration: "25m", done: false, xp: 100 },
      { id: "f2", type: "interview", title: "Technical mock: System design questions",                 duration: "30m", done: false, xp: 80  },
      { id: "f3", type: "revision",  title: "Weekly review - strengths & gaps",                       duration: "15m", done: false, xp: 25  },
    ],
  },
];

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  video:     { icon: Video,        color: "#0891B2", label: "Watch" },
  practice:  { icon: Code2,        color: "#5F4A8B", label: "Practice" },
  project:   { icon: Zap,          color: "#10B981", label: "Build" },
  quiz:      { icon: Trophy,       color: "#D97706", label: "Quiz" },
  interview: { icon: Sparkles,     color: "#5F4A8B", label: "Mock Q" },
  revision:  { icon: BookOpen,     color: "#818CF8", label: "Revise" },
};

export function WeeklyPlanView() {
  const [tasks, setTasks] = useState(WEEK_DAYS.flatMap(d => d.tasks));
  const [selectedDay, setSelectedDay] = useState("Tuesday");

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const getDayTasks = (day: string) => {
    const d = WEEK_DAYS.find(w => w.day === day);
    if (!d) return [];
    return d.tasks.map(t => tasks.find(tk => tk.id === t.id) ?? t);
  };

  const totalXpToday = getDayTasks(selectedDay).reduce((s, t) => s + t.xp, 0);
  const earnedXpToday = getDayTasks(selectedDay).filter(t => t.done).reduce((s, t) => s + t.xp, 0);
  const streak = 5;

  const allTasks = WEEK_DAYS.flatMap(d => d.tasks.map(t => tasks.find(tk => tk.id === t.id) ?? t));
  const weekDone = allTasks.filter(t => t.done).length;
  const weekTotal = allTasks.length;

  return (
    <div className="p-6 space-y-5">
      {/* Week overview */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Week Progress",   value: `${weekDone}/${weekTotal}`, sub: "tasks",           color: "#34D399", icon: Calendar },
          { label: "XP This Week",    value: "650",                       sub: "of 1200 XP",      color: "#C9A96E", icon: Zap      },
          { label: "Current Streak",  value: `${streak} 🔥`,             sub: "days active",     color: "#F472B6", icon: Flame    },
          { label: "Focus Topic",     value: "DevOps",                    sub: "Docker · K8s",    color: "#818CF8", icon: BookOpen },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-2xl bg-[#0A0A12] border border-white/[0.06] p-4">
              <Icon size={14} style={{ color: s.color }} className="mb-2" />
              <div className="text-[20px] font-black text-white">{s.value}</div>
              <div className="text-[9px] text-white/30">{s.sub}</div>
              <div className="text-[9px] text-white/20 font-medium mt-1">{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Day selector */}
      <div className="flex items-center gap-2">
        {WEEK_DAYS.map(day => {
          const dayTasks = getDayTasks(day.day);
          const allDone = dayTasks.every(t => t.done);
          const someDone = dayTasks.some(t => t.done);
          const isSelected = selectedDay === day.day;
          return (
            <button
              key={day.day}
              onClick={() => setSelectedDay(day.day)}
              className={`flex-1 p-3 rounded-xl border text-center transition-all cursor-pointer ${
                isSelected
                  ? "border-[#10B981]/40 bg-[#10B981]/10"
                  : "border-white/[0.05] bg-white/[0.01] hover:border-white/[0.1]"
              }`}
            >
              <div className="text-[9px] font-mono text-white/30 mb-0.5">{day.date}</div>
              <div className={`text-[11px] font-bold ${isSelected ? "text-white" : "text-white/50"}`}>{day.day.slice(0, 3)}</div>
              <div className="flex justify-center mt-1.5 gap-0.5">
                {dayTasks.map(t => (
                  <div key={t.id} className={`w-1.5 h-1.5 rounded-full ${
                    tasks.find(tk => tk.id === t.id)?.done ? "bg-[#34D399]" : "bg-white/[0.12]"
                  }`} />
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Day detail */}
      <div className="rounded-2xl border border-white/[0.07] bg-[#0A0A12] overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.04] flex items-center justify-between">
          <div>
            <h3 className="text-[14px] font-bold text-white">{selectedDay}</h3>
            <p className="text-[10px] text-white/35 mt-0.5">{getDayTasks(selectedDay).length} tasks · {totalXpToday} XP available</p>
          </div>
          <div className="text-right">
            <div className="text-[18px] font-black text-[#C9A96E]">+{earnedXpToday} XP</div>
            <div className="text-[9px] text-white/30">earned today</div>
          </div>
        </div>

        <div className="divide-y divide-white/[0.03]">
          {getDayTasks(selectedDay).map((task) => {
            const cfg = TYPE_CONFIG[task.type];
            const Icon = cfg?.icon ?? BookOpen;
            const isDone = tasks.find(t => t.id === task.id)?.done ?? task.done;

            return (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`flex items-center gap-4 px-5 py-4 cursor-pointer transition-all hover:bg-white/[0.02] ${isDone ? "opacity-60" : ""}`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTask(task.id);
                  }}
                  aria-label={isDone ? "Mark task incomplete" : "Mark task complete"}
                  className="shrink-0 cursor-pointer border-none bg-transparent p-0"
                >
                  {isDone
                    ? <CheckCircle2 size={20} className="text-[#287A55]" />
                    : <Circle size={20} className="text-white/20 hover:text-white/40 transition-colors" />}
                </button>

                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${cfg?.color}18`, border: `1px solid ${cfg?.color}30` }}
                >
                  <Icon size={14} style={{ color: cfg?.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-[12.5px] font-semibold leading-snug ${isDone ? "line-through text-white/35" : "text-white/80"}`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span
                      className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded"
                      style={{ color: cfg?.color, background: `${cfg?.color}15` }}
                    >
                      {cfg?.label}
                    </span>
                    <div className="flex items-center gap-1 text-[9px] text-white/25">
                      <Clock size={8} />
                      {task.duration}
                    </div>
                  </div>
                </div>

                <div className="text-[10px] font-black text-[#C9A96E] shrink-0">+{task.xp} XP</div>
                <ArrowRight size={13} className="text-white/15 shrink-0" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
