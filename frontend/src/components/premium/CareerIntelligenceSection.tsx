"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "../ui/Badge";
import { PremiumCard } from "./Card";
import { Sparkles, Database, Shield, Zap, Radar } from "lucide-react";

const POINTS = [
  {
    icon: Database,
    title: "Career Intelligence (single object)",
    desc: "One canonical profile generated from your upload. Every module reads the same truth.",
  },
  {
    icon: Zap,
    title: "Connected modules, no isolated features",
    desc: "Recommendations update as Intelligence changes—ATS, learning, jobs, interview, analytics.",
  },
  {
    icon: Radar,
    title: "Skill DNA as a structured signal",
    desc: "Competency radar maps your strengths + gaps into measurable learning targets.",
  },
  {
    icon: Shield,
    title: "Trust by design",
    desc: "Your intelligence remains your intelligence—built for privacy, integrity, and consistency.",
  },
  {
    icon: Zap,
    title: "Speed without shortcuts",
    desc: "Fast interactions feel premium because the system stays truthful—no fake metrics.",
  },
  {
    icon: Sparkles,
    title: "Luxury clarity",
    desc: "Elegant outputs: confidence-weighted actions, not overwhelming dashboards.",
  },
];

export function CareerIntelligenceSection() {
  return (
    <section className="section-container py-20">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <Badge variant="burgundy" dot>Career Intelligence</Badge>
          <h2
            className="mt-4 font-heading font-black tracking-tight text-text-primary leading-[1.05]"
            style={{ fontSize: "clamp(2rem,4.3vw,3.3rem)" }}
          >
            Your career OS learns. <span className="text-gradient">Then it orchestrates.</span>
          </h2>
          <p className="mt-4 text-body text-text-secondary leading-relaxed">
            Hirevix isn’t a set of disconnected tools. It’s a connected intelligence layer that powers every screen.
            You upload once. Everything stays synced.
          </p>

          <div className="mt-10">
            <PremiumCard variant="glass" className="p-6 border border-white/5 bg-white/[0.03] backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-burgundy-muted/40 border border-burgundy/20">
                  <Sparkles className="w-5 h-5 text-burgundy-light" />
                </div>
                <div>
                  <div className="text-[11px] font-black tracking-widest text-text-faint uppercase">Signal integrity</div>
                  <div className="mt-2 font-heading font-bold text-text-primary text-[20px]">
                    One intelligence graph across all modules
                  </div>
                  <p className="mt-2 text-body-sm text-text-muted leading-relaxed">
                    Every recommendation is derived from the same structured object, so your system stays coherent.
                  </p>
                </div>
              </div>
            </PremiumCard>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid md:grid-cols-2 gap-4">
            {POINTS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PremiumCard
                    variant="glass"
                    className="p-6 border border-white/5 bg-white/[0.03] backdrop-blur-xl h-full"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/[0.03] border border-white/10">
                        <Icon className="w-5 h-5 text-burgundy-light" />
                      </div>
                      <div>
                        <div className="font-heading font-bold text-text-primary text-[18px] leading-tight">
                          {p.title}
                        </div>
                        <p className="mt-2 text-body-sm text-text-muted leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                  </PremiumCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
