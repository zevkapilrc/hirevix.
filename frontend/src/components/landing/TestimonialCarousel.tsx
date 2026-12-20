"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";

const TESTIMONIALS = [
  {
    id: "1",
    name: "Alexandre Moreau",
    role: "Staff Backend Engineer",
    company: "Stripe",
    transition: "Senior SRE → Staff Platform Lead",
    quote:
      "The Live AI Interviewer in System Design mode challenged my Kafka partitioning and cache stampede trade-offs exactly like my Stripe hiring committee did.",
    tags: ["System Design", "Offer Accepted"],
    scoreJump: "54% → 96%",
    featured: true,
  },
  {
    id: "2",
    name: "Elena Rostova",
    role: "Senior ML Engineer",
    company: "Databricks",
    transition: "Data Scientist → Senior ML Engineer",
    quote:
      "Hirevix.'s STAR rewriter turned my vague project descriptions into quantifiable model throughput metrics. Landed 3 callbacks in 7 days after months of silence.",
    tags: ["Resume AI", "28-Point ATS"],
    scoreJump: "62% → 98%",
    featured: false,
  },
  {
    id: "3",
    name: "Aarav Menon",
    role: "Financial Analyst",
    company: "Deloitte",
    transition: "B.Com Graduate → Deloitte Analyst",
    quote:
      "Unlike other platforms that only cater to developers, Hirevix. understood my accounting and financial modeling competencies. Cleared the corporate ATS in 48 hours.",
    tags: ["B.Com / Finance", "Corporate ATS"],
    scoreJump: "48% → 94%",
    featured: false,
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function TestimonialCarousel() {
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
            Real candidates.{" "}
            <span className="italic text-[#28252D]">Real results.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed">
            Verified career leaps from professionals across engineering, finance, and beyond.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              custom={idx}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className={`p-7 rounded-2xl border flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                item.featured
                  ? "bg-[#FFFFFF] border-[#5F4A8B]/20 shadow-sm"
                  : "bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#D1D5DB]"
              }`}
            >
              <div className="flex flex-col gap-4">
                {/* Stars + Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        fill="#A9812F"
                        className="text-[#A9812F]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#3F6B4A] bg-[#EDF5F0] px-2.5 py-0.5 rounded-full border border-[#D2E4D8]">
                    {item.scoreJump} ATS
                  </span>
                </div>

                {/* Quote */}
                <p className="text-sm text-[#374151] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[#F9FAFB] border border-[#E6E1EC] text-[#7E778B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author */}
              <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#28252D]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#7E778B]">
                    {item.role} · <span className="font-medium text-[#28252D]">{item.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-[#3F6B4A] font-medium">
                  <CheckCircle2 size={11} />
                  <span>Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
