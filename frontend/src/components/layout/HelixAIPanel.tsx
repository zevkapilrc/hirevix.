"use client";
import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Send, Paperclip, Mic, MicOff, Check, AlertCircle, CircleDot, BrainCircuit, X } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

export default function HelixAIPanel() {
  const { resumeData, isAnalyzed } = useResume();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Welcome to Helix AI. I am fully synchronized with your resume profile, career gaps, interview simulations, and job targets. Ask me anything to begin." }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages(prev => [...prev, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      let reply = "I am parsing your profile context. Let's analyze your skills DNA.";
      
      if (userText.toLowerCase().includes("ats") || userText.toLowerCase().includes("improve")) {
        reply = `Here are 3 concrete improvements to boost your ATS score from **84** to **96**:\n\n1. **Inject missing keywords**: Add \`GraphQL\`, \`CI/CD\`, and \`Microservices\` to your skills matrix.\n2. **Quantify achievements**: Rewrite \`Managed page speed performance\` as \`Optimized page load speed by 24%, boosting Core Web Vitals.\`\n3. **Formatting consistency**: Avoid double-column layouts; use our *Linear Clean* template.`;
      } else if (userText.toLowerCase().includes("salary") || userText.toLowerCase().includes("negotiate")) {
        reply = "Based on current United States metrics for a Senior Frontend dev with 5 years experience, target an annual base range of **$145,000 - $160,000**. Emphasize team ownership in final loops.";
      }
      
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Side Panel */}
      {isOpen && (
        <div 
          className="w-80 sm:w-96 rounded-2xl border flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300"
          style={{
            height: "520px",
            background: "rgba(17,17,20,0.92)",
            backdropFilter: "blur(24px)",
            borderColor: "rgba(255,255,255,0.06)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.6)"
          }}
        >
          {/* Header */}
          <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.01)" }}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(107,18,56,0.12)", border: "1px solid rgba(107,18,56,0.2)" }}>
                <Sparkles size={14} style={{ color: "var(--burgundy-light)" }} />
              </div>
              <div>
                <h4 className="font-heading font-black text-xs text-white">Helix AI Workspace</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[9px] uppercase tracking-wider text-text-muted font-bold">Context Synced</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 rounded-lg hover:bg-white/5 transition-colors border-none bg-transparent cursor-pointer text-text-muted">
              <X size={14} />
            </button>
          </div>

          {/* Context Badges Bar */}
          <div className="px-4 py-2 border-b flex gap-2 flex-wrap" style={{ borderColor: "rgba(255,255,255,0.03)", background: "rgba(255,255,255,0.005)" }}>
            {[
              { label: "Resume Aware", active: isAnalyzed },
              { label: "Career Gaps Active", active: isAnalyzed },
              { label: "Jobs Active", active: isAnalyzed }
            ].map((badge, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider" style={{
                background: badge.active ? "rgba(34,197,94,0.08)" : "rgba(255,255,255,0.03)",
                color: badge.active ? "#22c55e" : "var(--text-faint)",
                border: `1px solid ${badge.active ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.05)"}`
              }}>
                {badge.label}
              </span>
            ))}
          </div>

          {/* Message Thread */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 no-scrollbar">
            {messages.map((msg, i) => {
              const isUser = msg.role === "user";
              return (
                <div 
                  key={i} 
                  className={`flex flex-col gap-1 max-w-[85%] 
                    ${isUser ? "ml-auto items-end" : "mr-auto items-start"}
                  `}
                >
                  <span className="text-[9px] uppercase tracking-wider text-text-faint font-bold">
                    {isUser ? "User" : "Helix"}
                  </span>
                  <div 
                    className={`p-3 rounded-xl text-xs leading-relaxed font-medium whitespace-pre-wrap
                      ${isUser 
                        ? "bg-burgundy text-white rounded-tr-none" 
                        : "bg-white/[0.02] border border-white/[0.04] text-text-secondary rounded-tl-none"}
                    `}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            {loading && (
              <div className="flex flex-col gap-1 max-w-[85%] mr-auto items-start animate-pulse">
                <span className="text-[9px] uppercase tracking-wider text-text-faint font-bold">Helix</span>
                <div className="p-3 rounded-xl text-xs bg-white/[0.02] border border-white/[0.04] text-text-muted rounded-tl-none">
                  Syncing insights...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t flex gap-2" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <button type="button" className="p-2 hover:bg-white/5 rounded-lg text-text-muted border-none bg-transparent cursor-pointer">
              <Paperclip size={14} />
            </button>
            <input
              placeholder="Ask Helix: 'Improve my ATS'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full py-2 px-3 rounded-xl text-xs font-medium outline-none text-white placeholder:text-text-faint border focus:border-burgundy"
              style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
            />
            <button type="submit" className="p-2 bg-burgundy text-white rounded-lg hover:bg-burgundy-hover transition-colors border-none cursor-pointer">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-5 py-2.5 rounded-full hover:bg-burgundy-hover text-white flex items-center gap-2 shadow-2xl transition-all duration-300 active:scale-95 border font-bold"
        style={{
          background: "var(--burgundy)",
          borderColor: "rgba(107,18,56,0.5)",
          boxShadow: "0 0 24px rgba(107,18,56,0.3)"
        }}
      >
        <BrainCircuit size={16} />
        <span className="text-xs uppercase tracking-wider">Helix AI</span>
      </button>
    </div>
  );
}
