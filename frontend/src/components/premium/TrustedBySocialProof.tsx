"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Sparkles, Trophy, BarChart3 } from "lucide-react";
import { PremiumCard } from "./Card";
import { Badge } from "../ui/Badge";

const STAT_CARDS = [
  {
    icon: Shield,
    label: "ATS optimization lift",
    value: "+38%",
    note: "Average improvement after AI upgrades",
  },
  {
    icon: BarChart3,
    label: "Interview readiness",
    value: "4.6/5",
    note: "Loop score across structured signals",
  },
  {
    icon: Trophy,
    label: "Career progress",
    value: "12 wks",
    note: "Typical time to a measurable step-change",
  },
  {
    icon: Sparkles,
    label: "Automation coverage",
    value: "1 upload",
    note: "All modules stay synced via Career Intelligence",
  },
];

export function TrustedBySocialProof() {
  return (
    <section className="section-container py-20">
      <div className="max-w-3xl">
        <Badge variant="burgundy" dot>
          Trusted signals. Built for outcomes.
        </Badge>
        <h2 className="mt-4 font-heading font-black tracking-tight text-text-primary leading-[1.05]" style={{ fontSize: "clamp(2.1rem,4vw,3.2rem)" }}>
          Your career OS runs on <span className="text-gradient">one intelligence graph</span>.
        </h2>
        <p className="mt-4 text-body text-text-secondary leading-relaxed">
          Upload once. Hirevix turns your resume into Career Intelligence—then every module reflects the same truth.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <PremiumCard
                variant="glass"
                className="h-full p-6 border border-white/5 bg-white/[0.03] backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-burgundy-muted/40 border border-burgundy/20 flex items-center justify-center shadow-[0_0_0_1px_rgba(196,72,110,0.10)]">
                    <Icon className="w-5 h-5 text-burgundy-light" />
                  </div>
                  <div className="text-[11px] font-bold tracking-widest text-text-faint uppercase">
                    Outcome
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-3xl font-black font-numbers text-text-primary">{s.value}</div>
                  <div className="mt-2 font-heading font-bold text-text-primary">{s.label}</div>
                  <p className="mt-2 text-body-sm text-text-muted leading-relaxed">{s.note}</p>
                </div>
              </PremiumCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
