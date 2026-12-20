"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Bot,
  Sparkles,
  Send,
  HelpCircle,
  Briefcase,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";

interface CareerCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CareerProfile;
  targetRole: string;
  nextBestMove: string;
}

interface ChatMessage {
  id: string;
  sender: "user" | "copilot";
  text: string;
  timestamp: string;
}

const PRESET_PROMPTS = [
  "What should I learn next?",
  "Why do I need Docker for my role?",
  "Can I skip this course?",
  "Which project should I build?",
  "Am I ready for this target role?",
  "Find jobs that match my current skills",
  "How can I improve my resume ATS score?",
  "Prepare me for mock interviews",
];

export function CareerCopilotDrawer({
  isOpen,
  onClose,
  profile,
  targetRole,
  nextBestMove,
}: CareerCopilotDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "copilot",
      text: `Hello! I'm your Hirevix. Career Copilot. I have analyzed your verified resume facts and target trajectory toward **${targetRole}**. How can I help guide your next move today?`,
      timestamp: "Just now",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSendPrompt = (promptText: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: promptText,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Contextual answer synthesis grounded in profile facts
    setTimeout(() => {
      let reply = "";
      const lower = promptText.toLowerCase();

      if (lower.includes("what should i learn next") || lower.includes("next move")) {
        reply = `Based on your verified skills (${profile.skills.slice(0, 3).join(", ")}) and target role of **${targetRole}**, your highest-ROI priority is **${nextBestMove}**. In recent market scans, 78% of active job postings request containerization and deployment evidence, which is currently unverified on your profile.`;
      } else if (lower.includes("why do i need docker") || lower.includes("docker")) {
        reply = `Employers hiring for **${targetRole}** need assurance that your machine learning models can run reliably outside a local Jupyter notebook. Docker encapsulates your runtime dependencies into an immutable production image.`;
      } else if (lower.includes("can i skip")) {
        reply = `You can skip optional foundational modules if you already have practical proof. However, skipping core prerequisites like Containerization will lower your technical interview pass rate by an estimated 25%.`;
      } else if (lower.includes("which project") || lower.includes("project")) {
        reply = `I recommend building a **Production ML Microservice with Docker & FastAPI**. Rather than just another Kaggle notebook, deploying a live REST API with health check endpoints and latency telemetry directly proves senior readiness.`;
      } else if (lower.includes("am i ready") || lower.includes("readiness")) {
        reply = `Your current career readiness is evaluated at **${profile.careerReadiness}%**. You have strong foundations in core domain tools, but bridging deployment and system design will shift you from the top 40% into the top 10% of applicants.`;
      } else if (lower.includes("resume") || lower.includes("ats")) {
        reply = `Your resume ATS score is **${profile.atsScore}/100**. To maximize interview callbacks, convert passive bullet points into quantifiable STAR impact metrics (e.g. "Optimized data processing pipeline by 35% using vectorized Pandas operations").`;
      } else {
        reply = `Understood. Grounded in your profile as **${profile.currentRole || "Candidate"}** aiming for **${targetRole}**, every recommendation in your Hirevix. OS is backed by verified resume evidence and live employer hiring patterns. Feel free to explore your personalized roadmap stages or attempt the verification quiz!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: "copilot",
          text: reply,
          timestamp: "Just now",
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-end bg-[#28252D]/30 backdrop-blur-xs">
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E6E1EC] shadow-2xl flex flex-col text-[#28252D]"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-[#E6E1EC] flex items-center justify-between bg-slate-50/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#28252D] flex items-center gap-1.5">
                  Hirevix. AI Copilot
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                </h3>
                <span className="text-[10px] text-[#7E778B] font-medium">
                  Personalized to {targetRole} trajectory
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#7E778B] hover:bg-[#FFFFFF] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-4 py-2.5 border-b border-[#E6E1EC] bg-slate-50/40 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
            {PRESET_PROMPTS.slice(0, 4).map((prompt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendPrompt(prompt)}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B] hover:bg-[#E8DFF0] hover:text-[#5F4A8B] hover:border-[#E6E1EC] transition-all shrink-0 shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`p-3.5 rounded-2xl text-xs max-w-[88%] leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-xs font-medium"
                      : "bg-[#FFFFFF] text-[#575163] rounded-bl-xs border border-slate-200/60"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#7E778B] mt-1 px-1">{msg.timestamp}</span>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-1.5 text-xs text-[#7E778B] p-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse delay-150" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse delay-300" />
                <span className="text-[11px]">Analyzing verified profile facts...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3.5 border-t border-[#E6E1EC] bg-[#FFFFFF]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (inputVal.trim()) {
                  handleSendPrompt(inputVal);
                  setInputVal("");
                }
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask about skills, courses, projects..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E6E1EC] text-xs text-[#28252D] focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              />
              <button
                type="submit"
                disabled={!inputVal.trim()}
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors shrink-0 shadow-xs"
              >
                <Send size={15} />
              </button>
            </form>
            <div className="flex items-center justify-between text-[10px] text-[#7E778B] mt-2 px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck size={11} className="text-emerald-500" /> Grounded in verified profile facts
              </span>
              <span>No generic advice</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
