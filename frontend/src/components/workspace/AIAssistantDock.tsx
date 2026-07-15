"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Mic, Paperclip, ChevronUp, ChevronDown, BrainCircuit, X } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

export function AIAssistantDock() {
  const { resumeData, isAnalyzed } = useResume();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    { role: "assistant", text: "Helix AI Workspace active. I am fully synced with your resume, skills DNA, and company readiness targets. Ask me to draft a cover letter, rewrite a section, or simulate an interview question." }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: textToSend }]);
    setInput("");
    setLoading(true);
    setIsOpen(true);

    setTimeout(() => {
      setLoading(false);
      let reply = "I've processed your query. Let's analyze your skills DNA to see how it matches.";
      
      const query = textToSend.toLowerCase();
      if (query.includes("ats") || query.includes("improve") || query.includes("rewrite")) {
        reply = `To improve your ATS matching rate for modern software roles:\n\n1. **Quantify achievements**: Rewrite passive descriptions to use concrete metrics (e.g. "Improved query performance by 40%").\n2. **Align Keywords**: Inject core frameworks like React, TypeScript, and Docker directly in your experience sections.\n3. **Refactor Headers**: Use standardized headings (Education, Professional Experience) to guarantee ATS parsing.`;
      } else if (query.includes("skills") || query.includes("dna") || query.includes("gap")) {
        reply = "Looking at your Skill DNA radar, your strongest dimension is Technical Execution (92%) and your primary gap lies in Leadership & Architecture (65%). I recommend checking out our Learning Roadmap to target System Design.";
      } else if (query.includes("interview") || query.includes("arena")) {
        reply = "I can initiate a mock interview loop based on your target stack. Try asking: 'Mock interview me for a Senior Frontend role'.";
      } else if (query.includes("salary") || query.includes("potential")) {
        reply = `Based on your current skill profile, your expected salary potential is ₹14.8 LPA. Adding certifications in AWS or Cloud Architecture could unlock an additional 15-20% boost in market value.`;
      } else if (query.includes("job") || query.includes("company") || query.includes("target")) {
        reply = "I've computed your company readiness map. You are 88% ready for Freshworks, but need to improve system design experience for Google (65%). Click 'Company Readiness' in the sidebar to review details.";
      }

      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    }, 1200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleSendMessage(input);
  };

  const QUICK_ACTIONS = [
    { label: "Rewrite Section", query: "Rewrite my resume summary to emphasize leadership and React development." },
    { label: "Explain ATS Score", query: "Explain my ATS score and show missing keywords." },
    { label: "Improve Skills", query: "What skills should I add to my profile to become more hireable?" },
    { label: "Suggest Projects", query: "Suggest 3 premium portfolio projects matching my target role." },
    { label: "Prepare Interview", query: "Give me 3 behavioral interview questions for a Senior Engineer role." },
    { label: "Find Jobs", query: "Which companies are hiring for my current skill stack?" }
  ];

  return (
    <motion.div
      animate={{ height: isOpen ? 450 : 72 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 left-0 right-0 bg-[#0C0C12]/95 backdrop-blur-2xl border-t border-[var(--glass-border)] z-50 flex flex-col justify-end shadow-[0_-12px_40px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      {/* Upper Panel: Message Thread */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col p-6 overflow-y-auto"
            style={{ maxHeight: "360px" }}
          >
            {/* Header / Info bar */}
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.04] mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  Helix AI Synced Context ({resumeData?.personalInfo?.name || "Kapil"})
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-white/5 transition-colors border-none bg-transparent cursor-pointer text-text-muted"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin">
              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={i}
                    className={`flex flex-col gap-1 max-w-[80%] ${
                      isUser ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <span className="text-[9px] font-bold uppercase tracking-widest text-text-faint">
                      {isUser ? "User" : "Helix Engine"}
                    </span>
                    <div
                      className={`p-3.5 rounded-2xl text-[12.5px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? "bg-burgundy text-white rounded-tr-none"
                          : "bg-white/[0.02] border border-white/[0.04] text-text-secondary rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              {loading && (
                <div className="flex flex-col gap-1 max-w-[80%] mr-auto items-start animate-pulse">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-text-faint">Helix Engine</span>
                  <div className="p-3 rounded-2xl text-[12.5px] bg-white/[0.02] border border-white/[0.04] text-text-muted rounded-tl-none">
                    Syncing resume attributes...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lower Bar: Input, Quick Actions */}
      <div className="h-[72px] px-6 border-t border-white/[0.03] flex items-center justify-between gap-6 relative z-10 bg-[#0A0A0F]">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-xl bg-burgundy/10 border border-burgundy-light/20 flex items-center justify-center text-burgundy-light hover:bg-burgundy/20 hover:border-burgundy-light/40 transition-all cursor-pointer"
          >
            <BrainCircuit size={18} className={isOpen ? "" : "animate-pulse"} />
          </button>
          {!isOpen && (
            <div className="hidden md:flex flex-col">
              <span className="text-[11px] font-bold text-white leading-none mb-0.5">Helix AI Assistant</span>
              <span className="text-[9px] text-text-muted uppercase font-mono tracking-wider">Synced to profile</span>
            </div>
          )}
        </div>

        {/* Input form */}
        <form onSubmit={handleFormSubmit} className="flex-1 max-w-2xl relative flex items-center">
          <input
            type="text"
            placeholder="Ask Helix: 'Improve my ATS score' or 'Prepare interview questions'..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-11 bg-white/[0.02] border border-white/[0.06] rounded-2xl px-4 py-2.5 text-[12.5px] text-white placeholder:text-text-faint outline-none focus:border-burgundy-light/40 transition-colors pr-20"
          />
          <div className="absolute right-2 flex items-center gap-1.5">
            <button
              type="button"
              className="p-1.5 text-text-muted hover:text-white transition-colors bg-transparent border-none cursor-pointer"
            >
              <Mic size={14} />
            </button>
            <button
              type="submit"
              className="p-1.5 bg-burgundy text-white rounded-lg hover:bg-burgundy-light/80 transition-all border-none cursor-pointer flex items-center justify-center shadow-[0_2px_8px_rgba(122,27,62,0.3)]"
            >
              <Send size={14} />
            </button>
          </div>
        </form>

        {/* Quick action chips (only show when closed) */}
        {!isOpen && (
          <div className="hidden lg:flex items-center gap-2 overflow-x-auto scrollbar-none flex-1 max-w-xl justify-end">
            {QUICK_ACTIONS.slice(0, 3).map((act) => (
              <button
                key={act.label}
                onClick={() => handleSendMessage(act.query)}
                className="px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05] text-[11px] font-semibold text-text-secondary hover:text-white hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-pointer whitespace-nowrap"
              >
                {act.label}
              </button>
            ))}
          </div>
        )}

        {/* Toggle arrow */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-text-muted hover:text-white transition-colors bg-transparent border-none cursor-pointer shrink-0"
        >
          {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
      </div>
    </motion.div>
  );
}
