"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Compass,
} from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="py-24 sm:py-36 bg-gradient-to-b from-[#FFFFFF] via-[#F7F5F2] to-slate-50 text-[#28252D] relative overflow-hidden border-t border-slate-200/80">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-rose-100/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10 text-center">
        
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider shadow-xs"
          >
            <Sparkles size={13} className="text-[#28252D]" />
            <span>START TODAY</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-[#28252D] font-display leading-[1.08]"
          >
            Your next career move{" "}
            <span className="bg-gradient-to-r from-[#5F4A8B] via-[#000000] to-[#F59E0B] bg-clip-text text-transparent">
              should be intentional.
            </span>
          </motion.h2>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg sm:text-xl text-[#7E778B] font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Understand where you stand. Discover where you can go. Build the verified path between them.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/resume-ai"
              className="no-underline px-9 py-4 rounded-full text-sm font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] shadow-[0_4px_20px_rgba(45, 7, 21,0.35)] transition-all duration-300 flex items-center gap-2.5 group cursor-pointer"
            >
              <span>Start Your Career Intelligence</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/features"
              className="no-underline px-8 py-4 rounded-full text-sm font-bold text-[#575163] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Explore Features</span>
            </Link>
          </motion.div>

          {/* Bottom Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-8 border-t border-[#E6E1EC] flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#7E778B]"
          >
            <span>• No Credit Card Required</span>
            <span>• Instant 10-Category ATS Audit</span>
            <span>• Zero Private Data Model Training</span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
