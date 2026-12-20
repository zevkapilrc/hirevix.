"use client";

import React from "react";
import Link from "next/link";
import { Mic, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, Play, Award } from "lucide-react";

export default function HomepageInterviewPrep() {
  const criteria = [
    { label: "Structure (STAR)", rating: "Good", score: 86, color: "var(--hx-success)", isPositive: true },
    { label: "Specificity & Metrics", rating: "Needs Improvement", score: 62, color: "var(--hx-warning)", isPositive: false },
    { label: "Business Impact", rating: "Strong", score: 92, color: "var(--hx-success)", isPositive: true },
    { label: "Tone & Confidence", rating: "Good", score: 84, color: "var(--hx-success)", isPositive: true },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--hx-bg-band)] border-b border-[var(--hx-border)]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Voice & Text Simulation Arena
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-4">
            Be ready when opportunity calls.
          </h2>
          <p className="text-base sm:text-lg text-[var(--hx-text-2)] leading-relaxed">
            Rehearse realistic behavioral, role-specific, and technical questions with instant multi-pillar AI rubric evaluation.
          </p>
        </div>

        {/* Realistic Interview Simulator Card */}
        <div className="max-w-3xl mx-auto bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] shadow-[var(--hx-shadow-sm)] p-6 sm:p-8 text-left">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--hx-border-light)]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--hx-interview-bg)] text-[var(--hx-interview)] flex items-center justify-center font-bold text-xs border border-[var(--hx-interview)]/30">
                <Mic size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-[var(--hx-text)] block">AI Mock Interview Loop</span>
                <span className="text-[10px] text-[var(--hx-text-muted)] font-mono">Round: Behavioral & Technical Architecture</span>
              </div>
            </div>

            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[var(--hx-success-bg)] text-[var(--hx-success)] border border-[var(--hx-success)]/30">
              Live Evaluation
            </span>
          </div>

          {/* Question Prompt */}
          <div className="p-4 rounded-xl bg-[var(--hx-bg-alt)] border border-[var(--hx-border)] mb-6">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] block mb-1">
              Interview Question
            </span>
            <p className="text-sm sm:text-base font-semibold text-[var(--hx-text)]">
              &ldquo;Tell me about a challenging project you worked on and how you resolved an unforeseen bottleneck.&rdquo;
            </p>
          </div>

          {/* 4 Evaluation Criteria Breakdown */}
          <div className="space-y-3 mb-6">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--hx-text-muted)] block">
              Multi-Pillar Rubric Feedback
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {criteria.map((c) => (
                <div
                  key={c.label}
                  className="p-3 rounded-xl bg-[var(--hx-bg-alt)] border border-[var(--hx-border)] flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    {c.isPositive ? (
                      <CheckCircle2 size={16} className="text-[var(--hx-success)] shrink-0" />
                    ) : (
                      <AlertTriangle size={16} className="text-[var(--hx-warning)] shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-[var(--hx-text)]">{c.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-[11px] font-mono font-bold"
                      style={{ color: c.color }}
                    >
                      {c.rating}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Observation Note */}
          <div className="p-3.5 rounded-xl bg-[var(--hx-ai-soft)] border border-[var(--hx-primary-border)]/40 flex items-start gap-2.5 mb-6 text-xs text-[var(--hx-text)]">
            <Sparkles size={16} className="text-[var(--hx-primary)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[var(--hx-text)] font-semibold">AI Recommendation:</strong> Your STAR outline is clear, but state the exact baseline latency before you deployed your optimization to make your impact undeniable.
            </p>
          </div>

          {/* Bottom Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[var(--hx-border-light)]">
            <span className="text-xs text-[var(--hx-text-muted)]">
              Practice 100+ role-specific technical and leadership questions.
            </span>
            <Link
              href="/interview"
              className="no-underline px-5 py-2.5 rounded-lg bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] active:bg-[var(--hx-primary-active)] text-white text-xs font-semibold transition-all inline-flex items-center gap-2 shadow-xs"
            >
              <span>Practice Interview</span>
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
