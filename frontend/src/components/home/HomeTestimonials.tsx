"use client";

import React from "react";
import { CheckCircle2, Star, Quote } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { AvatarTile } from "@/src/components/ui/AvatarTile";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  verifiedPlacement: string;
  avatarVariant: "violet" | "indigo" | "rose" | "teal" | "amber" | "sky";
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Software Engineer II",
    company: "Datadog Cloud",
    quote: "The 28-point diagnostic flagged that my experience bullets lacked throughput numbers. Once I added concrete P99 latency metrics using the STAR worksheet, my interview screening rate tripled.",
    verifiedPlacement: "Verified Placement 2024",
    avatarVariant: "violet",
  },
  {
    name: "Karan Patel",
    role: "Infrastructure Engineer",
    company: "Stripe",
    quote: "I was tired of generic AI resume generators that hallucinated fake achievements. Hyrevix forced me to document the actual Kafka replication lag we solved. Recruiters noticed the difference immediately.",
    verifiedPlacement: "Verified Placement 2024",
    avatarVariant: "indigo",
  },
  {
    name: "Ananya Rao",
    role: "Frontend Architect",
    company: "Razorpay",
    quote: "The STAR Answer Studio in the Mock Interview section completely changed my prep. The AI challenged my state management choices rather than asking generic textbook questions.",
    verifiedPlacement: "Verified Placement 2024",
    avatarVariant: "rose",
  },
  {
    name: "Rohan Mehta",
    role: "Systems Engineer",
    company: "Zepto Platform",
    quote: "Being able to see exactly how enterprise ATS scanners parse single-column layout geometry saved me from hidden multi-column table traps. 100% clean vector parse every time.",
    verifiedPlacement: "Verified Placement 2024",
    avatarVariant: "teal",
  },
];

export function HomeTestimonials() {
  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-ink-950 border-b border-border-light dark:border-border-dark select-none text-left relative overflow-hidden">
      {/* Background soft mesh blobs */}
      <div
        className="absolute top-10 left-10 w-[450px] h-[450px] bg-violet-500/10 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-peach/20 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-3">
          <div className="inline-block">
            <Eyebrow>Candidate Evidence</Eyebrow>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.12] m-0 font-display">
            Real outcomes. Zero{" "}
            <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
              hallucinated
            </span>{" "}
            claims.
          </h2>

          <p className="text-sm sm:text-base text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed m-0 font-medium">
            Hear from software engineers who landed roles by grounding their resumes in verifiable metrics and structured STAR interview practice.
          </p>
        </div>

        {/* Staggered Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.name}
              className={`p-7 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-xs hover:shadow-md hover:border-violet-300 dark:hover:border-violet-700 transition-all flex flex-col justify-between ${
                idx % 2 === 1 ? "md:translate-y-4" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200">
                    {t.verifiedPlacement}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-ink-700 dark:text-ink-200 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center gap-3">
                <AvatarTile name={t.name} size="sm" />
                <div>
                  <div className="text-xs font-bold text-ink-950 dark:text-white leading-tight">
                    {t.name}
                  </div>
                  <div className="text-[11px] text-ink-500 dark:text-ink-400 leading-tight mt-0.5">
                    {t.role} · <span className="text-violet-600 font-semibold">{t.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HomeTestimonials;

