"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, DollarSign, Building2, Clock, 
  Briefcase, Heart, Share2, Filter, Search,
  ChevronDown, CheckCircle2, AlertCircle, TrendingUp,
  ArrowRight, Sparkles, Star, Bookmark
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const jobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "TechCorp",
    logo: "bg-gradient-to-br from-blue-500 to-cyan-500",
    location: "San Francisco, CA",
    salary: "$150k - $180k",
    type: "Full-time",
    posted: "2 days ago",
    atsScore: 92,
    skillMatch: 88,
    skills: ["React", "TypeScript", "Node.js", "AWS"],
    saved: false,
    applied: false
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "InnovateTech",
    logo: "bg-gradient-to-br from-purple-500 to-pink-500",
    location: "New York, NY",
    salary: "$130k - $160k",
    type: "Full-time",
    posted: "1 week ago",
    atsScore: 85,
    skillMatch: 82,
    skills: ["Vue.js", "Python", "PostgreSQL", "Docker"],
    saved: true,
    applied: false
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "DesignHub",
    logo: "bg-gradient-to-br from-orange-500 to-red-500",
    location: "Remote",
    salary: "$120k - $140k",
    type: "Remote",
    posted: "3 days ago",
    atsScore: 78,
    skillMatch: 75,
    skills: ["React", "CSS", "Figma", "Animation"],
    saved: false,
    applied: true
  },
  {
    id: 4,
    title: "Backend Engineer",
    company: "DataFlow",
    logo: "bg-gradient-to-br from-green-500 to-emerald-500",
    location: "Austin, TX",
    salary: "$140k - $170k",
    type: "Full-time",
    posted: "5 days ago",
    atsScore: 90,
    skillMatch: 85,
    skills: ["Go", "Kubernetes", "Microservices", "Redis"],
    saved: false,
    applied: false
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "CloudScale",
    logo: "bg-gradient-to-br from-indigo-500 to-violet-500",
    location: "Seattle, WA",
    salary: "$145k - $175k",
    type: "Full-time",
    posted: "1 day ago",
    atsScore: 88,
    skillMatch: 80,
    skills: ["AWS", "Terraform", "CI/CD", "Linux"],
    saved: true,
    applied: false
  },
  {
    id: 6,
    title: "Mobile Developer",
    company: "AppWorks",
    logo: "bg-gradient-to-br from-amber-500 to-yellow-500",
    location: "Los Angeles, CA",
    salary: "$125k - $155k",
    type: "Full-time",
    posted: "4 days ago",
    atsScore: 82,
    skillMatch: 78,
    skills: ["React Native", "iOS", "Android", "Swift"],
    saved: false,
    applied: false
  }
];

const filters = [
  { label: "Remote", count: 24 },
  { label: "Full-time", count: 156 },
  { label: "Contract", count: 32 },
  { label: "Part-time", count: 18 },
  { label: "$100k+", count: 89 },
  { label: "$150k+", count: 45 },
];

export function PremiumJobMatch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set([2, 5]));
  const [appliedJobs, setAppliedJobs] = useState<Set<number>>(new Set([3]));

  const toggleSave = (jobId: number) => {
    setSavedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev => {
      if (prev.includes(filter)) {
        return prev.filter(f => f !== filter);
      } else {
        return [...prev, filter];
      }
    });
  };

  const toggleApply = (jobId: number) => {
    setAppliedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilters = selectedFilters.length === 0 || 
                          selectedFilters.some(filter => 
                            job.location.toLowerCase().includes(filter.toLowerCase()) ||
                            job.type.toLowerCase().includes(filter.toLowerCase()) ||
                            job.salary.includes(filter)
                          );
    return matchesSearch && matchesFilters;
  });

  return (
    <div className="min-h-screen bg-[var(--color-black)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--color-black)]/80 backdrop-blur-[var(--glass-blur-strong)] border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-[var(--color-white)]"
            >
              <Briefcase className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Job Matches</span>
            </motion.button>
            <PremiumBadge variant="success">{filteredJobs.length} Matches</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <PremiumButton variant="outline" size="sm">Saved Jobs ({savedJobs.size})</PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Filters */}
        <aside className="w-72 border-r border-[var(--glass-border)] p-6 space-y-6 hidden lg:block">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-white)] mb-4">Quick Filters</h3>
            <div className="space-y-2">
              {filters.map((filter) => (
                <motion.button
                  key={filter.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleFilter(filter.label)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all
                    ${selectedFilters.includes(filter.label)
                      ? "bg-[var(--color-burgundy)]/10 border border-[var(--color-burgundy)]/30 text-[var(--color-burgundy)]"
                      : "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
                    }
                  `}
                >
                  <span className="text-sm font-medium">{filter.label}</span>
                  <span className="text-xs">{filter.count}</span>
                </motion.button>
              ))}
            </div>
          </div>
          
          <div className="pt-6 border-t border-[var(--glass-border)]">
            <h3 className="text-sm font-semibold text-[var(--color-white)] mb-4">Salary Range</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[var(--color-white-muted)] mb-2 block">Min: $100k</label>
                <input
                  type="range"
                  min="50"
                  max="300"
                  defaultValue="100"
                  className="w-full accent-[var(--color-burgundy)]"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--color-white-muted)] mb-2 block">Max: $200k</label>
                <input
                  type="range"
                  min="50"
                  max="300"
                  defaultValue="200"
                  className="w-full accent-[var(--color-burgundy)]"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Search Bar */}
            <ScrollReveal>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-white-muted)]" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-[var(--color-black-elevated)] border border-[var(--glass-border)] rounded-2xl text-[var(--color-white)] placeholder:text-[var(--color-white-muted)] focus:outline-none focus:border-[var(--color-burgundy)] transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-[var(--color-burgundy)] text-white text-sm font-medium hover:bg-[var(--color-burgundy-dark)] transition-colors"
                >
                  Search
                </motion.button>
              </div>
            </ScrollReveal>

            {/* Job Cards */}
            <div className="space-y-4">
              {filteredJobs.map((job, index) => (
                <ScrollReveal key={job.id} delay={index * 0.05}>
                  <PremiumCard variant="glass" hover className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Company Logo */}
                      <div className={`w-16 h-16 rounded-xl ${job.logo} flex items-center justify-center flex-shrink-0`}>
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                      
                      {/* Job Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-[var(--color-white)] mb-1">{job.title}</h3>
                            <p className="text-sm text-[var(--color-white-muted)]">{job.company}</p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleSave(job.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              savedJobs.has(job.id)
                                ? "bg-[var(--color-burgundy)]/10 text-[var(--color-burgundy)]"
                                : "bg-[var(--glass-bg)] text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
                            }`}
                          >
                            <Bookmark className={`w-5 h-5 ${savedJobs.has(job.id) ? "fill-current" : ""}`} />
                          </motion.button>
                        </div>
                        
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <div className="flex items-center gap-1.5 text-sm text-[var(--color-white-muted)]">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-[var(--color-white-muted)]">
                            <DollarSign className="w-4 h-4" />
                            <span className="font-medium text-[var(--color-white)]">{job.salary}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-[var(--color-white-muted)]">
                            <Clock className="w-4 h-4" />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-[var(--color-white-muted)]">
                            <Clock className="w-4 h-4" />
                            <span>{job.posted}</span>
                          </div>
                        </div>
                        
                        {/* Match Scores */}
                        <div className="flex items-center gap-6 mb-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            </div>
                            <div>
                              <p className="text-xs text-[var(--color-white-muted)]">ATS Score</p>
                              <p className="text-sm font-semibold text-[var(--color-white)]">{job.atsScore}%</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-[var(--color-burgundy)]/10 flex items-center justify-center">
                              <TrendingUp className="w-4 h-4 text-[var(--color-burgundy)]" />
                            </div>
                            <div>
                              <p className="text-xs text-[var(--color-white-muted)]">Skill Match</p>
                              <p className="text-sm font-semibold text-[var(--color-white)]">{job.skillMatch}%</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Skills */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-xs font-medium text-[var(--color-white-muted)]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        
                        {/* Actions */}
                        <div className="flex items-center gap-3">
                          {appliedJobs.has(job.id) ? (
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
                              <CheckCircle2 className="w-3 h-3" />
                              Applied
                            </div>
                          ) : (
                            <PremiumButton
                              size="sm"
                              onClick={() => toggleApply(job.id)}
                              icon={<ArrowRight className="w-4 h-4" />}
                            >
                              Apply Now
                            </PremiumButton>
                          )}
                          <PremiumButton variant="outline" size="sm" icon={<Share2 className="w-4 h-4" />}>
                            Share
                          </PremiumButton>
                        </div>
                      </div>
                    </div>
                  </PremiumCard>
                </ScrollReveal>
              ))}
            </div>

            {/* Load More */}
            {filteredJobs.length > 0 && (
              <ScrollReveal>
                <div className="text-center">
                  <PremiumButton variant="outline" size="lg">
                    Load More Jobs
                  </PremiumButton>
                </div>
              </ScrollReveal>
            )}
            
            {/* No Results */}
            {filteredJobs.length === 0 && (
              <ScrollReveal>
                <PremiumCard variant="glass" className="p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-[var(--color-white-muted)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-white)] mb-2">No jobs found</h3>
                  <p className="text-[var(--color-white-muted)] mb-6">
                    Try adjusting your search or filters to find more opportunities
                  </p>
                  <PremiumButton onClick={() => { setSearchQuery(""); setSelectedFilters([]); }}>
                    Clear Filters
                  </PremiumButton>
                </PremiumCard>
              </ScrollReveal>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
