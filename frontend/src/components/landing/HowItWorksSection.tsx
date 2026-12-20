"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, Sparkles, Rocket } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Drop any PDF or DOCX file. Our deterministic parser extracts everything in under 10 seconds - no formatting corruption.",
    accent: "#000000",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Get AI-Powered Analysis",
    description:
      "28-point ATS audit, STAR bullet rewrites, skill gap detection, and interview simulations - all from a single upload.",
    accent: "#A9812F",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Land Your Dream Role",
    description:
      "Apply with a 99.4% ATS-passing resume, ace interviews with rubric-backed prep, and negotiate with data-driven confidence.",
    accent: "#3F6B4A",
  },
];

const stepVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto flex flex-col gap-4"
        >
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal tracking-tight text-[#28252D] leading-tight">
            How it <span className="italic text-[#28252D]">works</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed">
            Three steps from upload to offer. No complexity, no guesswork.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[52px] left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-[#E5E7EB] via-[#D1D5DB] to-[#E5E7EB]" />

          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                custom={idx}
                variants={stepVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="relative flex flex-col items-center text-center gap-5 p-6 sm:p-8"
              >
                {/* Step Number Circle */}
                <div className="relative z-10">
                  <div
                    className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center border-2 bg-[#FFFFFF]"
                    style={{ borderColor: `${step.accent}30` }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${step.accent}08` }}
                    >
                      <Icon size={24} style={{ color: step.accent }} strokeWidth={1.5} />
                    </div>
                  </div>
                  {/* Step Number Badge */}
                  <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-lg flex items-center justify-center text-white text-[11px] font-bold shadow-sm"
                    style={{ backgroundColor: step.accent }}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#28252D] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7E778B] leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
