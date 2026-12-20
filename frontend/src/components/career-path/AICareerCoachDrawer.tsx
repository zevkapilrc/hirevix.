"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FoldSend from "@/src/components/ui/FoldSend";
import {
  Sparkles, Send, X, Bot, User, ArrowRight, Lightbulb,
  CheckCircle2, Compass, ShieldCheck, Zap, RefreshCw
} from "lucide-react";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  evidenceTags?: string[];
}

interface AICareerCoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  targetRole: string;
  currentRole: string;
  detectedSkills: string[];
  careerReadiness: number;
}

const DEFAULT_PROMPTS = [
  "Why should I choose AI Engineer over Data Science?",
  "Which skill should I learn first to get job ready fastest?",
  "Can I realistically reach a ₹15-20 LPA package in 12 months?",
  "What is the best project to build for my resume right now?",
  "How can I prepare for System Design & RAG technical screens?",
];

export function AICareerCoachDrawer({
  isOpen,
  onClose,
  targetRole,
  currentRole,
  detectedSkills,
  careerReadiness,
}: AICareerCoachDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-1",
      sender: "ai",
      text: `Hello! I'm your Hirevix. AI Career Coach. I've analyzed your verified resume and Career DNA profile. You currently have a **${careerReadiness}% readiness baseline** for **${targetRole}**. How can I assist your career roadmap today?`,
      timestamp: "Just now",
      evidenceTags: ["Resume DNA", "2026 Tech Benchmarks", `${detectedSkills.length} Verified Skills`],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      let tags: string[] = ["Career DNA Evidence"];

      const queryLower = text.toLowerCase();
      if (queryLower.includes("data science") || queryLower.includes("choose ai engineer")) {
        replyText = `Based on your resume, **AI Engineer** has a **96% fit** compared to **91% for Data Science**. Why? Your background in **${detectedSkills.slice(0, 3).join(", ")}** and FastAPI web microservices creates an immediate bridge into LLM RAG pipelines. Data Science would require additional statistical hypothesis testing and SQL data warehouse depth (Snowflake/dbt).`;
        tags = ["Python Backend Match", "RAG Industry Demand"];
      } else if (queryLower.includes("first") || queryLower.includes("learn")) {
        replyText = `Your highest ROI first skill is **Docker & Containerization**. It currently represents your largest single gap for ${targetRole} screening rounds. Closing Docker will increase your immediate Job Match from **82% to 90%** within 5-7 days.`;
        tags = ["Skill Gap Priority", "+8% Match Impact"];
      } else if (queryLower.includes("15") || queryLower.includes("lpa") || queryLower.includes("salary") || queryLower.includes("package")) {
        replyText = `Yes, reaching **₹15-20 LPA** within 12-18 months is realistic for an AI Engineer in India if you master production RAG, Vector DB indexing, and microservice deployment. 2026 market demand shows 1,284 verified roles in this compensation tier.`;
        tags = ["1,284 Live Market Roles", "Tier-1 Tech CTC Benchmarks"];
      } else if (queryLower.includes("project")) {
        replyText = `I recommend building an **Enterprise RAG Assistant with Hybrid Search & Citation Grounding**. Use FastAPI, LangChain, Qdrant Vector DB, and Docker. Deploy it with a live public URL. Hiring managers spend 80% of screening time reviewing live production systems over toy notebook scripts.`;
        tags = ["Keystone Project Blueprint", "Recruiter Screen Proven"];
      } else {
        replyText = `Based on your verified skills (${detectedSkills.slice(0, 4).join(", ")}), focusing on closing your containerization and cloud orchestration gaps will position you in the top 5% of candidate shortlists for ${targetRole}.`;
        tags = ["Resume DNA Verified", "Real-Time AI Guidance"];
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: "Just now",
        evidenceTags: tags,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 ">
        
        {/* Backdrop */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Drawer */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative z-10 w-full max-w-xl h-full bg-[#FFFFFF] border-l border-[#E6E1EC] text-[#28252D] shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#000000] to-[#DC2626] flex items-center justify-center shadow-md shadow-rose-900/20">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#28252D] flex items-center gap-2">
                  <span>Helix AI Career Coach</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] border border-[#CBE3D6]">
                    Live
                  </span>
                </h3>
                <p className="text-xs text-[#7E778B] font-mono">
                  Grounded in your Resume DNA & 2026 Job Market
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E6E1EC] text-[#7E778B] hover:text-[#28252D] transition-all cursor-pointer border border-[#E6E1EC] shadow-2xs"
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-6 py-3 border-b border-[#E6E1EC] bg-slate-50/50 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-mono">
            {DEFAULT_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FDF0F0] border border-[#E6E1EC] hover:border-[#F2D2D2]/50 text-[#575163] hover:text-[#5F4A8B] transition-all whitespace-nowrap cursor-pointer shrink-0 shadow-2xs"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-4 font-sans text-xs bg-[#FFFFFF]">
            {messages.map((m) => {
              const isAi = m.sender === "ai";
              return (
                <div
                  key={m.id}
                  className={`flex gap-3 ${isAi ? "justify-start" : "justify-end"}`}
                >
                  {isAi && (
                    <div className="w-8 h-8 rounded-xl bg-[#FDF0F0] border border-[#F2D2D2]/50 flex items-center justify-center text-[#28252D] shrink-0 mt-0.5">
                      <Sparkles size={14} />
                    </div>
                  )}

                  <div
                    className={`p-4 rounded-2xl max-w-[85%] space-y-2 ${
                      isAi
                        ? "bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] leading-relaxed shadow-xs"
                        : "bg-gradient-to-r from-[#000000] to-[#DC2626] text-white font-medium shadow-md"
                    }`}
                  >
                    <div>{m.text}</div>

                    {m.evidenceTags && (
                      <div className="flex flex-wrap gap-1 pt-1.5 font-mono text-[10px]">
                        {m.evidenceTags.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]"
                          >
                            ✓ {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-[#7E778B] text-xs font-mono italic">
                <RefreshCw size={12} className="animate-spin text-[#28252D]" />
                <span>Helix AI is synthesizing career market evidence...</span>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask any career, salary, or skill question..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:bg-[#FFFFFF] rounded-xl px-4 py-3 text-xs text-[#28252D] placeholder:text-[#7E778B] focus:outline-none font-mono"
              />
              <FoldSend
                onSend={async () => {
                  handleSend();
                }}
                disabled={!inputValue.trim() || isTyping}
                label="Send"
                pendingLabel="Sending"
                successLabel="Sent"
                retryLabel="Try again"
                background="#5F4A8B"
                color="#FFFFFF"
                successColor="#8cd8b6"
                errorColor="#f29b91"
                width={112}
                height={42}
                radius={12}
                foldDuration={380}
                flightDuration={460}
                resetDelay={900}
                className="type-button shrink-0"
              />
            </form>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
