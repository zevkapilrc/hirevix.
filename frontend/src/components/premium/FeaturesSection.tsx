"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FileText, Briefcase, MessageSquare, TrendingUp, 
  MapPin, BookOpen, Brain, BarChart3, ArrowRight,
  Sparkles, Zap, Shield, Target, Users, Globe
} from "lucide-react";
import { PremiumButton } from "./Button";
import { PremiumCard } from "./Card";
import { ScrollReveal, StaggerReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const modules = [
  {
    icon: FileText,
    name: "Resume Forge",
    description: "AI-powered resume analysis with ATS scoring, keyword matching, and intelligent suggestions to optimize your CV for any role.",
    color: "from-burgundy-500 to-cyan-500",
    features: ["ATS Score Analysis", "Keyword Optimization", "Format Suggestions", "Grammar Check"]
  },
  {
    icon: Briefcase,
    name: "Career Radar",
    description: "Comprehensive career intelligence with salary predictions, market trends, and personalized growth recommendations.",
    color: "from-purple-500 to-pink-500",
    features: ["Salary Predictions", "Market Trends", "Growth Path", "Skill Requirements"]
  },
  {
    icon: MessageSquare,
    name: "Interview Arena",
    description: "AI-powered interview simulation with real-time feedback, confidence scoring, and personalized improvement tips.",
    color: "from-orange-500 to-red-500",
    features: ["AI Interviewer", "Real-time Feedback", "Confidence Scoring", "Question Bank"]
  },
  {
    icon: TrendingUp,
    name: "Growth Path",
    description: "Interactive career roadmap with milestone tracking, skill development plans, and progress visualization.",
    color: "from-green-500 to-emerald-500",
    features: ["Career Roadmap", "Milestone Tracking", "Skill Plans", "Progress Charts"]
  },
  {
    icon: MapPin,
    name: "Job Matches",
    description: "Smart job matching with company insights, application tracking, and personalized recommendations based on your profile.",
    color: "from-indigo-500 to-violet-500",
    features: ["Smart Matching", "Company Insights", "Application Tracking", "Salary Estimates"]
  },
  {
    icon: BookOpen,
    name: "Learning Path",
    description: "Personalized learning recommendations with course suggestions, project ideas, and certification tracking.",
    color: "from-yellow-500 to-amber-500",
    features: ["Course Recommendations", "Project Ideas", "Certification Tracking", "Skill Assessments"]
  },
  {
    icon: Brain,
    name: "Skill DNA",
    description: "Advanced skill analysis with personality insights, technical assessments, and growth potential visualization.",
    color: "from-rose-500 to-pink-500",
    features: ["Skill Radar", "Personality Analysis", "Growth Potential", "Comparison Tools"]
  },
  {
    icon: BarChart3,
    name: "Analytics",
    description: "Comprehensive analytics dashboard with activity tracking, performance metrics, and AI-powered insights.",
    color: "from-teal-500 to-cyan-500",
    features: ["Activity Tracking", "Performance Metrics", "AI Insights", "Custom Reports"]
  }
];

const benefits = [
  { icon: Sparkles, title: "AI-Native", desc: "Built with advanced AI at its core" },
  { icon: Zap, title: "Lightning Fast", desc: "Real-time analysis and feedback" },
  { icon: Shield, title: "Secure & Private", desc: "Enterprise-grade data protection" },
  { icon: Target, title: "Precision Targeting", desc: "Tailored to your career goals" },
  { icon: Users, title: "Proven Results", desc: "Trusted by 10,000+ professionals" },
  { icon: Globe, title: "Global Reach", desc: "Opportunities across 15+ countries" }
];

export function PremiumFeaturesSection() {
  return (
    <section className="relative py-32 bg-[var(--color-black)] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[var(--color-burgundy)]/10 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--glass-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--glass-border)_1px,transparent_1px)] bg-[size:80px_80px] opacity-[0.02]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-burgundy)]/10 border border-[var(--color-burgundy)]/20 text-[var(--color-burgundy)] text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Powerful Modules
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[var(--color-white)] font-display mb-6">
            Everything You Need to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-burgundy)] to-[var(--color-burgundy-light)]">
              Accelerate Your Career
            </span>
          </h2>
          <p className="text-lg text-[var(--color-white-muted)] max-w-2xl mx-auto">
            Eight powerful AI modules designed to give you the competitive edge in today&apos;s job market.
          </p>
        </ScrollReveal>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {modules.map((module, index) => (
            <ScrollReveal key={module.name} delay={index * 0.05}>
              <PremiumCard variant="glass" hover className="h-full group">
                <div className="p-6 space-y-4">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <module.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[var(--color-white)] font-display">
                      {module.name}
                    </h3>
                    <p className="text-sm text-[var(--color-white-muted)] leading-relaxed">
                      {module.description}
                    </p>
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-2">
                    {module.features.slice(0, 3).map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-xs text-[var(--color-white-muted)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-burgundy)]" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-sm font-semibold text-[var(--color-burgundy)] group-hover:text-[var(--color-burgundy-light)] transition-colors"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </PremiumCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Benefits Section */}
        <ScrollReveal className="mb-20">
          <div className="rounded-3xl bg-[var(--color-black-elevated)] border border-[var(--glass-border)] p-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-[var(--color-burgundy)]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold text-[var(--color-white)]">{benefit.title}</h4>
                    <p className="text-sm text-[var(--color-white-muted)]">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* CTA Section */}
        <ScrollReveal>
          <div className="text-center space-y-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-[var(--color-white)] font-display">
              Ready to Transform Your Career?
            </h3>
            <p className="text-lg text-[var(--color-white-muted)] max-w-2xl mx-auto">
              Join thousands of professionals who have accelerated their career growth with HireVix.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <PremiumButton size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Start Free Trial
              </PremiumButton>
              <PremiumButton variant="outline" size="lg">
                Schedule Demo
              </PremiumButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
