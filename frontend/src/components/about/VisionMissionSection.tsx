"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Target,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Compass,
} from "lucide-react";

export default function VisionMissionSection() {
  return (
    <section className="py-24 sm:py-36 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-100/30 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Large Cinematic Vision */}
        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider"
          >
            <Eye size={13} className="text-[#120D2B]" />
            <span>THE LONG-TERM VISION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 font-display leading-[1.08]"
          >
            We&apos;re building the{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              operating system for career growth.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
          >
            <p>
              We envision a world where talented individuals never have to navigate their careers through blind guesses, unhelpful ATS rejection emails, or fragmented tools.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 font-mono text-xs sm:text-sm text-slate-800">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-2xs">
                <span className="text-[#120D2B] font-bold">01</span>
                <span>Your career profile understands you.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-2xs">
                <span className="text-[#120D2B] font-bold">02</span>
                <span>Your AI understands your context.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-2xs">
                <span className="text-[#120D2B] font-bold">03</span>
                <span>Your opportunities understand your skills.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-2xs">
                <span className="text-[#120D2B] font-bold">04</span>
                <span>Your learning adapts to your exact gaps.</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Concise Mission Statement Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#FAF8FF] via-white to-slate-50 border border-rose-200 shadow-xl space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#120D2B] font-bold uppercase tracking-wider">
            <Target size={14} />
            <span>OUR MISSION</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            &ldquo;Our mission is to make career intelligence understandable, actionable, and accessible - so people can make better career decisions with confidence.&rdquo;
          </h3>

          <div className="pt-2 text-xs font-mono text-slate-500">
            Hirevix • Engineered for Global Engineers & Innovators
          </div>
        </motion.div>

      </div>
    </section>
  );
}
