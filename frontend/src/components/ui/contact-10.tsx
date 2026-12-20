"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, Mail, ShieldCheck, Building2, Send, MessageSquare } from "lucide-react";

import FoldSend from "./FoldSend";

export default function Contact10() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    volume: "10-50 Resumes / Month",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="w-full py-24 px-6 relative overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Ambient Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(16, 40, 68,0.4), transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">

        {/* ── LEFT COLUMN: CONSULTATION BENEFITS & INFO ── */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#5F4A8B] bg-[#5F4A8B]/15 border border-[#5F4A8B]/30 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 self-start">
            <Sparkles size={12} /> Enterprise & Sales Consultation
          </span>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Accelerate Candidate Pipeline Velocity with <span className="text-gradient">Hirevix. AI</span>
          </h1>

          <p className="text-xs text-[#7E778B] leading-relaxed">
            Whether you are a university career service, enterprise recruiter, or high-volume candidate agency, our team is ready to setup custom Hirevix. AI integrations.
          </p>

          <div className="space-y-4 pt-2">
            {[
              { title: "24-Hour AI Response SLA", desc: "Dedicated support engineers and custom AI prompt tuning." },
              { title: "Enterprise API & Webhook Licensing", desc: "Direct REST API access for automated PDF ATS scanning." },
              { title: "Dedicated Candidate Analytics", desc: "Institutional dashboard tracking resume scores across cohorts." },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-[#27272A] flex items-start gap-3" style={{ background: "var(--bg-surface)" }}>
                <div className="w-8 h-8 rounded-xl bg-[#245FA8]/15 border border-[#245FA8]/30 text-[#245FA8] flex items-center justify-center shrink-0">
                  <Check size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{item.title}</div>
                  <div className="text-[11px] text-[#7E778B] mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN: DENSE ENTERPRISE SALES FORM ── */}
        <div className="lg:col-span-7 p-8 rounded-3xl border border-[#27272A] shadow-2xl" style={{ background: "var(--bg-surface)" }}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Contact Enterprise Sales</h3>
                <p className="text-xs text-[#7E778B]">Fill out the consultation form below.</p>
              </div>
              <MessageSquare size={20} style={{ color: "#5F4A8B" }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Jane"
                  value={formData.firstName}
                  onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                  className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none focus:border-[#5F4A8B]"
                  style={{ borderColor: "var(--border)" }}
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                  className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none focus:border-[#5F4A8B]"
                  style={{ borderColor: "var(--border)" }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">Work Email *</label>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none focus:border-[#5F4A8B]"
                  style={{ borderColor: "var(--border)" }}
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">Company / Institution *</label>
                <input
                  type="text"
                  required
                  placeholder="Acme Corp"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none focus:border-[#5F4A8B]"
                  style={{ borderColor: "var(--border)" }}
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">Monthly Candidate Volume</label>
              <select
                value={formData.volume}
                onChange={(e) => setFormData(prev => ({ ...prev, volume: e.target.value }))}
                className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none cursor-pointer"
                style={{ borderColor: "var(--border)" }}
              >
                <option value="10-50 Resumes / Month">10 - 50 Resumes / Month</option>
                <option value="50-250 Resumes / Month">50 - 250 Resumes / Month</option>
                <option value="250-1000 Resumes / Month">250 - 1,000 Resumes / Month</option>
                <option value="1000+ Enterprise">1,000+ Enterprise Volume</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block mb-1">Message / Requirements</label>
              <textarea
                rows={4}
                placeholder="Tell us about your team size, custom API needs, or trial requirements..."
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full p-3 rounded-xl border text-xs text-white bg-zinc-950 focus:outline-none focus:border-[#5F4A8B]"
                style={{ borderColor: "var(--border)" }}
              />
            </div>

            <div className="pt-2">
              {(() => {
                const isFormValid = Boolean(
                  formData.firstName.trim() &&
                  formData.lastName.trim() &&
                  formData.email.trim() &&
                  formData.email.includes("@") &&
                  formData.message.trim().length >= 10
                );
                return (
                  <FoldSend
                    onSend={async () => {
                      setSubmitted(true);
                      setTimeout(() => setSubmitted(false), 3000);
                    }}
                    disabled={!isFormValid}
                    label="Send Inquiry"
                    pendingLabel="Sending"
                    successLabel="Sent"
                    retryLabel="Try again"
                    background="#5F4A8B"
                    color="#FFFFFF"
                    successColor="#8cd8b6"
                    errorColor="#f29b91"
                    width={176}
                    height={48}
                    radius={12}
                    className="type-button"
                  />
                );
              })()}
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
