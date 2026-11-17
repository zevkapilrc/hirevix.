"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, MapPin, Building2, CheckCircle2, ArrowRight, Target } from "lucide-react";

export default function HomepageJobIntelligence() {
  const jobs = [
    {
      role: "Senior Software Engineer",
      company: "Razorpay",
      location: "Bengaluru, Karnataka",
      type: "Full-time · Hybrid",
      matchScore: 94,
      skills: ["React", "TypeScript", "Node.js", "System Design"],
      salary: "₹28L - ₹36L",
    },
    {
      role: "Lead Data Analyst",
      company: "Swiggy",
      location: "Bengaluru, Karnataka",
      type: "Full-time · On-site",
      matchScore: 91,
      skills: ["SQL", "Python", "Tableau", "Statistical Modeling"],
      salary: "₹22L - ₹30L",
    },
    {
      role: "AI / Machine Learning Engineer",
      company: "PhonePe",
      location: "Hyderabad, Telangana",
      type: "Full-time · Hybrid",
      matchScore: 96,
      skills: ["Python", "PyTorch", "LLMs", "Vector DBs"],
      salary: "₹32L - ₹42L",
    },
    {
      role: "Technical Product Analyst",
      company: "Zoho Corp",
      location: "Chennai, Tamil Nadu",
      type: "Full-time · On-site",
      matchScore: 89,
      skills: ["Product Metrics", "SQL", "A/B Testing", "User Journeys"],
      salary: "₹16L - ₹24L",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F6] border-b border-[#E7E1DE] relative overflow-hidden">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6941F5]/10 border border-[#6941F5]/20 text-[#17143F] text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <Target size={13} className="text-[#17143F]" />
            <span>Opportunity Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#1B1535] tracking-tight leading-[1.15] mb-4">
            Find opportunities that fit you.
          </h2>
          <p className="text-base sm:text-lg text-[#6B6585] leading-relaxed">
            Hirevix parses the semantic distance between your verified resume skills and real hiring requisitions to deliver calibrated match scores.
          </p>
        </div>

        {/* 4 Job Cards Grid - Warm White surfaces for elite readability */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {jobs.map((job) => (
            <div
              key={job.role}
              className="bg-white rounded-2xl border border-[#E7E3F5] p-6 shadow-xs hover:shadow-md hover:border-[#6941F5]/40 transition-all duration-200 text-left flex flex-col justify-between group"
            >
              <div>
                {/* Top Row: Role + Match Pill */}
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div>
                    <h3 className="text-base font-bold text-[#1B1535] group-hover:text-[#6941F5] transition-colors">
                      {job.role}
                    </h3>
                    <p className="text-xs font-semibold text-[#6B6585] flex items-center gap-1.5 mt-0.5">
                      <Building2 size={13} className="text-[#17143F]" />
                      {job.company}
                    </p>
                  </div>

                  <div className="px-3 py-1 rounded-lg bg-[#6941F5]/10 border border-[#6941F5]/20 text-[#17143F] flex items-center gap-1.5 shrink-0">
                    <Target size={13} />
                    <span className="font-mono font-bold text-xs">{job.matchScore}% Match</span>
                  </div>
                </div>

                {/* Location & Salary Info */}
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-[#6B6585] mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-[#6B6585]" />
                    {job.location}
                  </span>
                  <span>·</span>
                  <span>{job.type}</span>
                  <span>·</span>
                  <span className="font-semibold text-[#1B1535]">{job.salary}</span>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#FFFCF7] border border-[#E7E3F5] text-[#1B1535]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Row: Actions */}
              <div className="pt-4 border-t border-[#E7E3F5] flex items-center justify-between">
                <span className="text-[11px] text-[#16A34A] font-mono flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-[#16A34A]" />
                  Tailored resume ready
                </span>
                <Link
                  href="/interview"
                  className="no-underline px-4 py-2 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-semibold transition-all inline-flex items-center gap-1.5 shadow-xs"
                >
                  <span>Prepare for Interview</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Jobs CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/jobs"
            className="no-underline inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-[#6941F5]/10 text-[#17143F] border border-[#E7E3F5] text-sm font-semibold tracking-tight transition-all shadow-xs"
          >
            <Briefcase size={16} className="text-[#17143F]" />
            <span>Explore All Verified Roles & Market Trends</span>
            <ArrowRight size={15} />
          </Link>
        </div>

      </div>
    </section>
  );
}
