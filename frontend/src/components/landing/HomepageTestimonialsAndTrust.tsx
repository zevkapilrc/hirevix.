"use client";

import React from "react";
import { ShieldCheck, Lock, EyeOff, UserCheck, CheckCircle2 } from "lucide-react";

export default function HomepageTestimonialsAndTrust() {
  const testimonials = [
    {
      quote:
        "The deterministic ATS audit showed me that two columns in my old Word document were causing parsers to drop my education section completely. After switching to the Single Column layout, my interview callback rate jumped significantly.",
      author: "Priya S.",
      role: "Product Manager",
      industry: "Fintech · Bengaluru",
    },
    {
      quote:
        "What sets Hirevix. apart from generic AI builders is that it doesn't invent false achievements. It pushed me to quantify the actual pipeline optimizations I delivered, giving me answers I was proud to defend in my technical rounds.",
      author: "Rahul N.",
      role: "Senior Backend Engineer",
      industry: "Enterprise SaaS · Hyderabad",
    },
    {
      quote:
        "Having my resume, cover letter, and interview prep in one synchronized platform meant I didn't have to keep re-entering my work history across three different tools. The experience feels like a cohesive operating system.",
      author: "Ananya M.",
      role: "Data Analyst",
      industry: "HealthTech · Chennai",
    },
  ];

  const securityBadges = [
    {
      title: "Encrypted at Rest & in Transit",
      desc: "All personal candidate data and uploaded resumes are secured using industry-standard TLS 1.3 and AES-256 encryption.",
      icon: Lock,
    },
    {
      title: "Zero Third-Party Training",
      desc: "Your private resume content and confidential compensation details are never used to train public large language models.",
      icon: EyeOff,
    },
    {
      title: "User-Controlled Data",
      desc: "You have complete sovereign control to export, purge, or delete your resumes and documents at any time with a single click.",
      icon: UserCheck,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--hx-bg-band)] border-b border-[var(--hx-border)]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* Testimonials Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-primary)] block mb-2.5">
            Candidate Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[var(--hx-text)] tracking-tight leading-[1.15] mb-4">
            Built for ambitious professionals.
          </h2>
          <p className="text-base sm:text-lg text-[var(--hx-text-2)] leading-relaxed">
            Real feedback from engineers, analysts, and leaders navigating high-stakes career transitions.
          </p>
        </div>

        {/* 3 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] p-7 text-left flex flex-col justify-between shadow-[var(--hx-shadow-sm)] hover:border-[var(--hx-primary-border)] hover:shadow-[var(--hx-shadow-hover)] hover:-translate-y-0.5 transition-all"
            >
              <div className="mb-6">
                <div className="text-2xl text-[var(--hx-primary)] font-serif mb-3">“</div>
                <p className="text-sm text-[var(--hx-text)] leading-relaxed italic">
                  {t.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--hx-border-light)]">
                <div className="font-bold text-[var(--hx-text)] text-sm">{t.author}</div>
                <div className="text-xs font-semibold text-[var(--hx-primary)]">{t.role}</div>
                <div className="text-[11px] text-[var(--hx-text-muted)] mt-0.5">{t.industry}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust & Security Pillar */}
        <div className="max-w-4xl mx-auto bg-[#FFFFFF] rounded-[var(--hx-radius)] border border-[var(--hx-border)] p-8 sm:p-10 shadow-[var(--hx-shadow-sm)] text-left">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--hx-border-light)]">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--hx-success)] block mb-1">
                Security & Data Sovereignty
              </span>
              <h3 className="text-2xl font-black text-[var(--hx-text)] tracking-tight">
                Privacy-first career intelligence.
              </h3>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--hx-success-bg)] text-[var(--hx-success)] border border-[var(--hx-success)]/30 text-xs font-mono font-bold shrink-0">
              <ShieldCheck size={16} />
              <span>Sovereign Storage</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {securityBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.title} className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-[var(--hx-primary-soft)] border border-[var(--hx-primary-border)]/40 text-[var(--hx-primary)] flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[var(--hx-text)]">
                    {badge.title}
                  </h4>
                  <p className="text-xs text-[var(--hx-text-2)] leading-relaxed">
                    {badge.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
