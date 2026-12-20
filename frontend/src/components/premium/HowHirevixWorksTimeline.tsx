"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, Sparkles, Zap, TrendingUp, MessageSquare, GraduationCap, LineChart } from "lucide-react";
import { Badge } from "../ui/Badge";
import { PremiumCard } from "./Card";

const NODES = [
  {
    icon: Upload,
    step: "01",
    title: "Upload resume once",
    desc: "Drop any format. Hirevix. creates a canonical career profile you can reuse everywhere.",
    accent: "from-burgundy/40 to-burgundy-dark/10",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Parse into Career Intelligence",
    desc: "OCR + parsing produces structured signals: skills, experience, impact, and context.",
    accent: "from-purple-500/20 to-purple-900/10",
  },
  {
    icon: Zap,
    step: "03",
    title: "AI Intelligence Engine",
    desc: "Career Intelligence updates continuously as your data evolves-no redundant re-analysis.",
    accent: "from-cyan-500/20 to-cyan-900/10",
  },
  {
    icon: MessageSquare,
    step: "04",
    title: "Recommendations sync automatically",
    desc: "Every module reads from the same brain: ATS upgrades, learning plans, job matches, and interview loops.",
    accent: "from-emerald-500/20 to-emerald-900/10",
  },
  {
    icon: TrendingUp,
    step: "05",
    title: "Progress that compounds",
    desc: "Track outcomes across time. Your Career Growth reflects decisions and results-not guesswork.",
    accent: "from-amber-500/20 to-amber-900/10",
  },
  {
    icon: GraduationCap,
    step: "06",
    title: "Learning Hub activation",
    desc: "Skill gaps convert into an adaptive weekly plan, mapped directly to your career goals.",
    accent: "from-rose-500/20 to-rose-900/10",
  },
  {
    icon: LineChart,
    step: "07",
    title: "Analytics & confidence",
    desc: "See what changed, why it changed, and what to do next-so you move faster with precision.",
    accent: "from-indigo-500/20 to-indigo-900/10",
  },
];

export function HowHirevixWorksTimeline() {
  return (
    <section className="section-container py-20">
      <div className="max-w-4xl">
        <Badge variant="burgundy" dot>How Hirevix. works</Badge>
        <h2
          className="mt-4 font-heading font-black tracking-tight text-text-primary leading-[1.05]"
          style={{ fontSize: "clamp(2rem,4.2vw,3.3rem)" }}
        >
          Upload → Parse → Intelligence → Actions
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl leading-relaxed">
          A single pipeline powers every module. Each step animates as you scroll, so the “one brain” concept feels real.
        </p>
      </div>

      <div className="relative mt-16">
        {/* vertical line */}
        <div
          className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-burgundy/40 via-white/10 to-transparent"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {NODES.map((n, idx) => (
            <motion.div
              key={n.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className={idx % 2 === 0 ? "md:pl-[55%]" : "md:pr-[55%]"}
            >
              <div
                className={`relative flex flex-col md:items-start ${idx % 2 === 0 ? "md:items-end" : "md:items-start"}`}
              >
                <div
                  className="absolute left-1/2 top-5 w-3 h-3 -translate-x-1/2 rounded-full bg-burgundy-light shadow-[0_0_0_6px_rgba(196,72,110,0.18)]"
                  aria-hidden="true"
                />
                <PremiumCard
                  variant="glass"
                  className="p-6 border border-white/5 bg-white/[0.03] backdrop-blur-xl"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10 bg-gradient-to-br from-burgundy/15 to-white/[0.02]">
                        <n.icon className="w-5 h-5 text-burgundy-light" />
                      </div>
                      <div>
                        <div className="text-[11px] font-black tracking-widest text-text-faint">
                          STEP {n.step}
                        </div>
                        <h3 className="mt-1 font-heading font-bold text-text-primary text-[18px]">
                          {n.title}
                        </h3>
                        <p className="mt-2 text-body-sm text-text-muted leading-relaxed max-w-[560px]">
                          {n.desc}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:block">
                      <div className={`w-28 h-2 rounded-full bg-gradient-to-r ${n.accent} opacity-90`} />
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
