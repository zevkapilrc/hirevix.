"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MorphSlider, MorphSliderItem } from "@/src/components/MorphSlider";
import { RESUME_PREVIEW_POOL, getShuffledResumes, ResumePreviewItem } from "@/src/data/resumePreviewData";
import { ResumeStatusCard } from "./ResumeStatusCard";
import {
  Sparkles,
  Shield,
  CheckCircle2,
  FileText,
  Target,
  Zap,
  Cpu,
  Copy,
  Check,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Award,
  Layers,
} from "lucide-react";

export function HeroResumeShowcase() {
  const [shuffledResumes, setShuffledResumes] = useState<ResumePreviewItem[]>(RESUME_PREVIEW_POOL);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [activeTab, setActiveTab] = useState<"morph" | "ats" | "rewrite" | "interview">("morph");
  const [copiedBullet, setCopiedBullet] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const randomized = getShuffledResumes(RESUME_PREVIEW_POOL);
    setShuffledResumes(randomized);
  }, []);

  const morphItems: MorphSliderItem[] = useMemo(() => {
    return shuffledResumes.map((item) => ({
      image: item.image,
      fallbackImage: item.fallbackImage,
      caption: item.caption,
      role: item.role,
      score: item.score,
    }));
  }, [shuffledResumes]);

  const currentResume = shuffledResumes[currentIndex] || shuffledResumes[0];

  const handleCopyBullet = () => {
    setCopiedBullet(true);
    setTimeout(() => setCopiedBullet(false), 2000);
  };

  return (
    <div className="relative w-full max-w-[620px] lg:max-w-[660px] mx-auto select-none flex flex-col items-center">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute -inset-6 rounded-[40px] pointer-events-none opacity-50 -z-10"
        style={{
          background: "radial-gradient(circle at 60% 40%, rgba(16, 40, 68, 0.16), transparent 70%)",
        }}
      />

      {/* Main Studio Frame Container */}
      <div
        className="relative w-full rounded-[24px] bg-[#FFFFFF] border border-[#E6E1EC] overflow-hidden shadow-2xl p-2.5 sm:p-3 flex flex-col gap-3"
        style={{
          boxShadow: "0 28px 70px rgba(23, 20, 23, 0.09), 0 8px 24px rgba(16, 40, 68, 0.07)",
        }}
      >
        {/* macOS Executive Chrome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3 pt-2 pb-2.5 border-b border-[#F7F5F2]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span className="text-[11px] font-mono font-bold text-[#28252D] ml-1.5 flex items-center gap-1.5">
              <span>Hirevix_Studio_v3.4</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#FFFFFF] text-[#B42318] font-semibold border border-[#E6E1EC]">
                LIVE ENGINE
              </span>
            </span>
          </div>

          {/* Studio Navigation Tabs */}
          <div className="flex items-center gap-1 bg-[#FFFFFF] p-1 rounded-xl border border-[#E6E1EC] self-start sm:self-auto overflow-x-auto max-w-full">
            {[
              { id: "morph", label: "Live Morph", icon: FileText },
              { id: "ats", label: "15-Point ATS", icon: Target },
              { id: "rewrite", label: "STAR AI", icon: Sparkles },
              { id: "interview", label: "Mock Loop", icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all duration-200 border cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-[#FFFFFF] text-[#B42318] border-[#E6E1EC] shadow-xs"
                      : "bg-transparent text-[#7E778B] border-transparent hover:text-[#28252D]"
                  }`}
                >
                  <Icon size={12} className={isActive ? "text-[#B42318]" : "text-[#7E778B]"} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display Area */}
        <div className="relative w-full aspect-[4/5] min-h-[490px] sm:min-h-[560px] lg:min-h-[610px] rounded-[18px] overflow-hidden bg-[#FFFFFF] border border-[#F7F5F2]">
          <AnimatePresence mode="wait">
            {/* ── TAB 1: LIVE RESUME MORPH CANVAS ── */}
            {activeTab === "morph" && (
              <motion.div
                key="morph"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full relative"
              >
                {/* Real-time AI Laser Scanning Sweep Effect */}
                <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#AA3B5D] to-transparent shadow-[0_0_12px_rgba(170,59,93,0.8)] z-10 pointer-events-none animate-float-slow opacity-80" />

                {/* React Bits MorphSlider */}
                <div className="w-full h-full">
                  {isClient ? (
                    <MorphSlider
                      items={morphItems}
                      startIndex={currentIndex}
                      transition="melt"
                      duration={1.2}
                      intensity={0.32}
                      scale={2.4}
                      aberration={0.12}
                      drift={0.18}
                      autoplay={true}
                      autoplayDelay={3.8}
                      loop={true}
                      radius={18}
                      overlayColor="#FCFBF9"
                      showCaptions={false}
                      showControls={false}
                      showIndicators={false}
                      onIndexChange={(idx) => setCurrentIndex(idx)}
                      className="w-full h-full"
                    />
                  ) : (
                    <img
                      src={RESUME_PREVIEW_POOL[0].image}
                      alt="Hirevix. Resume Preview"
                      className="w-full h-full object-cover rounded-[18px]"
                    />
                  )}
                </div>

                {/* Floating Top Left AI Radar Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute top-4 left-4 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFFFF]/95 border border-[#E6E1EC] shadow-md text-[11px] font-mono font-bold text-[#B42318]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-ping" />
                  <span>Real-time ATS Scanning Active</span>
                </motion.div>

                {/* Floating Bottom Right Status Card */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute -bottom-2 -right-2 sm:bottom-3 sm:right-3 z-20 max-w-[270px] sm:max-w-[310px]"
                >
                  <ResumeStatusCard currentResume={currentResume} />
                </motion.div>

                {/* Floating Bottom Left Parser Safety Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF]/95 border border-[#E6E1EC] shadow-md text-[11px] font-mono font-bold text-[#15803D]"
                >
                  <Shield size={13} className="text-[#15803D]" />
                  <span>Workday & Taleo 100% Safe</span>
                </motion.div>
              </motion.div>
            )}

            {/* ── TAB 2: 15-POINT ATS AUDIT BREAKDOWN ── */}
            {activeTab === "ats" && (
              <motion.div
                key="ats"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-[#FCFCFD] text-[#28252D]"
              >
                <div className="space-y-4">
                  {/* Gauge & Top Metrics */}
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full border-4 border-[#B42318] border-t-[#AA3B5D] flex flex-col items-center justify-center shrink-0 shadow-inner bg-[#FDF9FA]">
                        <span className="text-xl font-extrabold font-mono text-[#28252D]">96%</span>
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-[#B42318] uppercase tracking-wider">
                          Overall ATS Health
                        </div>
                        <h4 className="text-sm font-bold text-[#28252D]">Taleo & Workday Parser Ready</h4>
                        <p className="text-[11px] text-[#7E778B]">0 syntax errors · 15/15 checks passed</p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                      HIGH CONFIDENCE
                    </span>
                  </div>

                  {/* 4 Vector Progress Breakdown */}
                  <div className="space-y-3 bg-[#FFFFFF] p-4 rounded-2xl border border-[#E6E1EC] shadow-xs">
                    <div className="text-xs font-bold text-[#28252D] flex items-center justify-between pb-1 border-b border-[#F7F5F2]">
                      <span>Parser Dimension Breakdown</span>
                      <span className="text-[11px] font-mono text-[#B42318]">15-Point Vector Engine</span>
                    </div>

                    {[
                      { label: "Layout & Single-Col Hierarchy", score: "100%", color: "#15803D", desc: "No tables, textboxes, or parser-trapping headers" },
                      { label: "Role Keyword Density (PyTorch, Kafka)", score: "95%", color: "#B42318", desc: "18 role-specific hard skills matched against JD" },
                      { label: "Quantified STAR Impact Metrics", score: "94%", color: "#B42318", desc: "85% of bullet points contain revenue or scale data" },
                      { label: "Executive Action Verbs (Architected)", score: "92%", color: "#15803D", desc: "Replaced weak passive verbs with leadership signals" },
                    ].map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-[#28252D]">{metric.label}</span>
                          <span className="font-mono text-[#B42318]">{metric.score}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#FFFFFF] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{ width: metric.score, background: metric.color }}
                          />
                        </div>
                        <div className="text-[10px] text-[#787884] font-mono">{metric.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compatibility Badges */}
                <div className="p-3.5 rounded-xl bg-[#FFFFFF]/50 border border-[#E6E1EC] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#7E778B] text-[11px]">Validated against ATS engines:</span>
                  <span className="font-bold text-[#B42318] text-[11px]">Greenhouse · Workday · Lever · Taleo</span>
                </div>
              </motion.div>
            )}

            {/* ── TAB 3: STAR BULLET AI REWRITER ── */}
            {activeTab === "rewrite" && (
              <motion.div
                key="rewrite"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-[#FCFCFD] text-[#28252D]"
              >
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#B42318] uppercase tracking-wider">
                      STAR Formula Bullet Optimizer
                    </div>
                    <h4 className="text-sm font-bold text-[#28252D] mt-0.5">
                      Weak Description ➔ High-Impact Executive Metric
                    </h4>
                  </div>

                  {/* Before Box */}
                  <div className="p-4 rounded-2xl bg-[#FFF5F5] border border-[#FED7D7] space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#C53030]">
                      <span>BEFORE (Weak / Passive / 48% ATS Match)</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#FEB2B2]">0 METRICS</span>
                    </div>
                    <p className="text-xs text-[#4A5568] leading-relaxed font-sans">
                      &quot;Responsible for optimizing backend database queries and maintaining server performance for our API.&quot;
                    </p>
                  </div>

                  {/* After Box */}
                  <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2 relative shadow-xs">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#15803D]">
                      <span className="flex items-center gap-1.5">
                        <Sparkles size={12} className="text-[#16A34A]" />
                        Hirevix. EVIDENCE REWRITE (STAR Quantified Impact)
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#86EFAC] text-[#15803D]">
                        +42% QUANTIFIED
                      </span>
                    </div>
                    <p className="text-xs text-[#1A202C] leading-relaxed font-medium">
                      &quot;Architected high-throughput microservices using <span className="text-[#B42318] font-bold">Go and Kafka</span>, reducing p99 API latency by <span className="text-[#15803D] font-bold">42%</span> and scaling transaction throughput to <span className="text-[#15803D] font-bold">14M daily requests</span> across 99.99% uptime.&quot;
                    </p>
                  </div>

                  {/* AI Tags Added */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      "+42% Latency Reduction",
                      "14M Daily Requests",
                      "Go & Kafka Injected",
                      "99.99% SLA",
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-[#FFFFFF] border border-[#E6E1EC] text-[#B42318]"
                      >
                        ✓ {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Copy Action Button */}
                <button
                  type="button"
                  onClick={handleCopyBullet}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#B42318] hover:bg-[#922447] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  {copiedBullet ? (
                    <>
                      <Check size={14} className="text-emerald-300" />
                      <span>Copied Enhanced Bullet!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy Enhanced Bullet to Clipboard</span>
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* ── TAB 4: MOCK INTERVIEW LOOP ── */}
            {activeTab === "interview" && (
              <motion.div
                key="interview"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-[#FCFCFD] text-[#28252D]"
              >
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#B42318] uppercase tracking-wider">
                      Role-Tailored Interview Simulation
                    </div>
                    <h4 className="text-sm font-bold text-[#28252D] mt-0.5">
                      Predicted Technical & System Design Questions
                    </h4>
                  </div>

                  {/* Question Card 1 */}
                  <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#B42318] font-mono">Q1 · SYSTEM DESIGN & DISTRIBUTED SYSTEMS</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#FFFFFF] text-[#B42318] font-bold">FAANG LOOP</span>
                    </div>
                    <p className="text-xs text-[#2D3748] leading-relaxed">
                      &quot;How did you resolve race conditions and cache stampedes in distributed Redis caching across your high-concurrency Go microservices?&quot;
                    </p>
                  </div>

                  {/* Question Card 2 */}
                  <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#15803D] font-mono">Q2 · IMPACT & BEHAVIORAL FRAMEWORK</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] font-bold">EXECUTIVE</span>
                    </div>
                    <p className="text-xs text-[#2D3748] leading-relaxed">
                      &quot;Walk me through the metrics framework you used to measure and prove the 42% latency improvement to executive stakeholders.&quot;
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-[11px] text-[#7E778B] font-mono flex items-center gap-2">
                    <Sparkles size={13} className="text-[#AA3B5D] shrink-0" />
                    <span>60+ questions generated directly from your resume bullets.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-bold text-[#B42318] flex items-center justify-between">
                  <span>AI Voice & System Design Simulation</span>
                  <span className="font-mono text-[11px]">AVAILABLE IN WORKSPACE →</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Quick Role Switcher Bar */}
        <div className="pt-2 border-t border-[#F7F5F2] flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#7E778B] px-1">
            <span className="font-bold text-[#28252D]">Live Candidate Archetypes:</span>
            <span className="text-[#B42318]">Click to preview real-time morph</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
            {shuffledResumes.slice(0, 5).map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setActiveTab("morph");
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-all duration-200 border cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#B42318] text-white border-[#B42318] shadow-xs"
                      : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC] hover:bg-[#FFFFFF] hover:text-[#28252D]"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-[#FFFFFF]" : "bg-[#AA3B5D]"}`} />
                  <span>{item.role}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroResumeShowcase;
