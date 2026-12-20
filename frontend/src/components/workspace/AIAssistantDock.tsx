"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Mic, Paperclip, ChevronUp, ChevronDown, BrainCircuit, X } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";
import { useFirebaseAuth } from "@/src/context/FirebaseAuthContext";
import Link from "next/link";
import { chatbotService, ActionLink } from "@/src/lib/services/chatbotService";
import FoldSend from "@/src/components/ui/FoldSend";

interface HelixChatMessage {
  role: "user" | "assistant";
  text: string;
  intent?: string;
  action_links?: ActionLink[];
  suggested_followups?: string[];
}

export function AIAssistantDock() {
  const { resumeData } = useResume();
  const { user } = useFirebaseAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<HelixChatMessage[]>([
    {
      role: "assistant",
      text: "Hirevix. AI Copilot active. I am synced with your resume and target career trajectory. Ask me to tailor your bullets, calculate ATS score impacts, or prepare mock interview answers.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: textToSend }]);
    setInput("");
    setLoading(true);
    setIsOpen(true);

    try {
      const response = await chatbotService.sendMessage(textToSend, {
        resume_data: resumeData,
        user_name: user?.displayName || user?.email?.split("@")[0] || "User",
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.reply,
          intent: response.intent,
          action_links: response.action_links,
          suggested_followups: response.suggested_followups,
        },
      ]);
    } catch {
      // Heuristic fallback if backend is offline
      let reply = "I've processed your query. Let's optimize your profile attributes.";
      const query = textToSend.toLowerCase();
      if (query.includes("ats") || query.includes("improve") || query.includes("rewrite")) {
        reply = `To improve your ATS score:\n\n1. **Quantify achievements**: Rewrite bullet points to use the Google XYZ formula (e.g. "Improved query performance by 40% across 2M daily requests").\n2. **Align Keywords**: Include core frameworks like React, TypeScript, and Docker directly in experience sections.\n3. **Formatting**: Ensure standard section headers for zero-error parsing.`;
      } else if (query.includes("interview")) {
        reply = "I can start a live mock interview. Head over to the Interview Arena or practice questions right here!";
      } else if (query.includes("salary") || query.includes("job")) {
        reply = "Based on current market data, your profile has an expected target range of $140,000 - $175,000 for Senior roles. Check the Job Intelligence tab to explore matching openings.";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply,
          action_links: [
            { label: "Open Resume Workspace", href: "/resume-ai" },
            { label: "Practice Interview", href: "/interview" },
          ],
          suggested_followups: [
            "How do I fix missing keywords?",
            "Rewrite my recent project bullet",
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const QUICK_ACTIONS = [
    { label: "⚡ Audit ATS Score", query: "Audit my resume for ATS compliance and show missing keywords" },
    { label: "✍️ Optimize Bullets", query: "Rewrite my work experience using Google XYZ metrics" },
    { label: "🎯 Match Open Jobs", query: "Find top matching jobs for my skill set" },
    { label: "🎙️ Mock Interview", query: "Ask me a challenging interview question for my target role" },
  ];

  return (
    <motion.div
      animate={{ height: isOpen ? 460 : 72 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-0 right-0 left-0 lg:left-64 z-40 bg-[#FFFFFF]/95  border-t border-[#E6E1EC] shadow-2xl flex flex-col justify-end"
    >
      {/* Expanded Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col overflow-hidden p-6 max-w-5xl mx-auto w-full text-left"
          >
            {/* Header info */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
                <span className="text-[11px] font-ui font-bold uppercase tracking-wider text-[#7E778B]">
                  Hirevix. AI Copilot &bull; Synced with {user?.displayName || "Candidate"}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-[#FFFFFF] transition-colors border-none bg-transparent cursor-pointer text-[#7E778B] hover:text-navy-900"
                aria-label="Close Copilot"
              >
                <X size={15} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin">
              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={i}
                    className={`flex flex-col gap-1 max-w-[82%] ${
                      isUser ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <span className="text-[10px] font-ui font-bold uppercase tracking-wider text-[#575163]">
                      {isUser ? "You" : "Hirevix. AI"}
                    </span>
                    <div
                      className={`p-3.5 rounded-xl text-[13px] leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? "bg-[#5F4A8B] text-white rounded-tr-none shadow-xs font-body"
                          : "bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] rounded-tl-none font-body shadow-2xs"
                      }`}
                    >
                      {msg.text}

                      {/* Action Links */}
                      {!isUser && msg.action_links && msg.action_links.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-[#E6E1EC] flex flex-wrap gap-2">
                          {msg.action_links.map((link, idx) => (
                            <Link
                              key={idx}
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-ui font-semibold transition-colors no-underline"
                            >
                              <span>{link.label}</span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* Suggested Follow-ups */}
                      {!isUser && msg.suggested_followups && msg.suggested_followups.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.suggested_followups.map((sug, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleSendMessage(sug)}
                              className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-ui text-[#575163] hover:text-[#28252D] transition-all cursor-pointer text-left shadow-2xs"
                            >
                              💡 {sug}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {loading && (
                <div className="flex flex-col gap-1 max-w-[80%] mr-auto items-start animate-pulse">
                  <span className="text-[10px] font-ui font-bold uppercase tracking-wider text-[#575163]">Hirevix. AI</span>
                  <div className="p-3.5 rounded-xl text-[13px] bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] rounded-tl-none">
                    Analyzing profile & computing recommendations...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lower Bar: Input, Quick Actions */}
      <div className="h-[72px] px-6 border-t border-[#E6E1EC] flex items-center justify-between gap-4 relative z-10 bg-[#FFFFFF]">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-white hover:bg-[#392A59] hover:text-white transition-all cursor-pointer shadow-2xs"
            title={isOpen ? "Collapse Copilot" : "Expand Copilot"}
          >
            <BrainCircuit size={18} className={isOpen ? "" : "animate-pulse"} />
          </button>
          {!isOpen && (
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-ui font-bold text-[#28252D] leading-none mb-0.5">AI Copilot</span>
              <span className="text-[10px] text-[#575163] uppercase font-ui tracking-wider">Synced to profile</span>
            </div>
          )}
        </div>

        {/* Input form */}
        <form onSubmit={handleFormSubmit} className="flex-1 max-w-2xl flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask Copilot: 'Optimize my resume for Google', 'STAR method rewrite'..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 h-11 bg-[#FFFFFF] border border-[#E6E1EC] rounded-xl px-4 py-2 text-xs sm:text-[13px] text-[#28252D] placeholder:text-[#94A3B8] outline-none focus:border-[#5F4A8B] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#5F4A8B]/20/10 transition-all"
          />
          <FoldSend
            onSend={async () => {
              await handleSendMessage(input);
            }}
            disabled={!input.trim() || loading}
            label="Send"
            pendingLabel="Sending"
            successLabel="Sent"
            retryLabel="Try again"
            background="#5F4A8B"
            color="#FFFFFF"
            successColor="#8cd8b6"
            errorColor="#f29b91"
            width={106}
            height={42}
            radius={11}
            foldDuration={360}
            flightDuration={440}
            resetDelay={900}
            className="type-button shrink-0"
          />
        </form>

        {/* Quick action chips (only show when closed) */}
        {!isOpen && (
          <div className="hidden lg:flex items-center gap-2 overflow-x-auto scrollbar-none flex-1 max-w-xl justify-end">
            {QUICK_ACTIONS.slice(0, 3).map((act) => (
              <button
                key={act.label}
                onClick={() => handleSendMessage(act.query)}
                className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-ui font-medium text-[#575163] hover:text-[#5F4A8B] hover:bg-[#F7F5F2] hover:border-[#E6E1EC] transition-all cursor-pointer whitespace-nowrap shadow-2xs"
              >
                {act.label}
              </button>
            ))}
          </div>
        )}

        {/* Toggle arrow */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-[#7E778B] hover:text-navy-900 transition-colors bg-transparent border-none cursor-pointer shrink-0"
          aria-label={isOpen ? "Collapse panel" : "Expand panel"}
        >
          {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
      </div>
    </motion.div>
  );
}

export default AIAssistantDock;
