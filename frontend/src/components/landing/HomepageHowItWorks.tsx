"use client";

import React from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileSearch, Sparkles, Send } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Intake",
    oneLine: "Upload an existing PDF/DOCX or select an ATS template to start from scratch.",
    icon: UploadCloud,
  },
  {
    step: "02",
    title: "Diagnostic",
    oneLine: "Review a 28-point mathematical audit checking OCR geometry, glyphs, and keywords.",
    icon: FileSearch,
  },
  {
    step: "03",
    title: "Calibrate",
    oneLine: "Transform passive duties into Google XYZ metrics with human-in-the-loop diffs.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Tailor & Prepare",
    oneLine: "Align with target job requisitions and practice technical defense in the STAR Arena.",
    icon: Send,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomepageHowItWorks() {
  return (
    <section className="py-20 lg:py-24 bg-[var(--surface-alt)] border-b border-[var(--hairline)] relative select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3">
            Clear 4-stage workflow
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[var(--text-1)] tracking-tight leading-[1.12] mb-4">
            How Hirevix strengthens your job applications.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed">
            A transparent, deterministic workflow to take your profile from an unformatted draft to an interview-ready application.
          </p>
        </div>

        {/* 4 Cards in a Row connected by a hairline line */}
        <div className="relative">
          {/* Connecting line behind the cards (desktop only) */}
          <div className="hidden lg:block absolute top-[44px] left-[12%] right-[12%] h-[1px] bg-[var(--hairline)] z-0" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
          >
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  variants={cardVariants}
                  className="bg-[var(--surface)] rounded-[24px] border border-[var(--hairline)] p-6 sm:p-7 flex flex-col items-center text-center shadow-soft hover:shadow-hover hover:border-[var(--wine-200)] transition-all duration-300 group"
                >
                  {/* Step Number & Icon */}
                  <div className="relative mb-6 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] border border-[var(--hairline)] flex items-center justify-center transition-transform group-hover:scale-105 shadow-soft">
                      <Icon size={22} strokeWidth={1.5} className="text-[var(--wine-600)]" />
                    </div>
                    <span className="absolute -top-1.5 -right-2 px-2 py-0.5 rounded-full bg-[var(--wine-600)] text-white font-mono text-[10px] font-semibold shadow-soft">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--text-1)] mb-2 m-0">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[var(--text-2)] leading-relaxed m-0 text-center">
                    {item.oneLine}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
