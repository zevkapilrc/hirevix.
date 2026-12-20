"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, ShieldCheck, TrendingUp, Award, Lock, CreditCard } from "lucide-react";

const COMPANIES = [
  "Google", "Stripe", "Amazon", "Meta", "Microsoft",
  "Apple", "Netflix", "Databricks", "McKinsey & Co", "Goldman Sachs",
  "Deloitte", "Uber", "Airbnb", "Snowflake", "Palantir"
];

const STATS = [
  { label: "Resumes Built & Audited", value: "450,000+", icon: Briefcase, color: "#000000" },
  { label: "ATS Pass Rate", value: "98.4%", icon: ShieldCheck, color: "#10B981" },
  { label: "Recruiter Callback Uplift", value: "3.4×", icon: TrendingUp, color: "#D97706" },
  { label: "Avg Salary Increase", value: "+$32K / +₹6.5L", icon: Award, color: "#000000" },
];

const TRUST_BADGES = [
  { icon: ShieldCheck, text: "Workday & Greenhouse Certified" },
  { icon: CreditCard, text: "No Credit Card Required" },
  { icon: Lock, text: "Strict Privacy • Zero AI Training on Resumes" },
];

export default function LogoCloudSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E6E1EC] relative overflow-hidden">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7E778B]">
            Hirevix.-prepared candidates land offers at
          </p>
        </motion.div>

        {/* Marquee Companies Strip */}
        <div className="relative overflow-hidden py-3 rounded-xl border border-[#F3F4F6] bg-[#F9FAFB]">
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-[#F9FAFB] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-[#F9FAFB] to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee">
            {[...COMPANIES, ...COMPANIES].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex items-center justify-center px-6 sm:px-10 shrink-0"
              >
                <span className="font-serif text-sm sm:text-base font-semibold tracking-tight text-[#9CA3AF] whitespace-nowrap select-none">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Outcome Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-5 bg-[#FFFFFF] rounded-xl border border-[#E6E1EC] hover:border-[#D1D5DB] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm flex flex-col gap-3"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}10`, color: stat.color }}
                >
                  <Icon size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-[#28252D] tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#7E778B] font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Trust Badges Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 pt-2"
        >
          {TRUST_BADGES.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div key={idx} className="flex items-center gap-2 text-xs text-[#9CA3AF] font-medium">
                <Icon size={14} className="text-[#7E778B]" />
                <span>{badge.text}</span>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
