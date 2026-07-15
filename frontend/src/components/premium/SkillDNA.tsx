"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, TrendingUp, Target, Zap, Award,
  ChevronRight, Sparkles, Download, Share2,
  BarChart3, PieChart, LineChart
} from "lucide-react";
import { PremiumCard } from "./Card";
import { PremiumButton } from "./Button";
import { PremiumBadge } from "./Badge";
import { PremiumProgress } from "./Progress";
import { ScrollReveal } from "./ScrollReveal";
import { fadeInUp, scaleUp } from "@/src/lib/animations/framer-variants";

const skillCategories = [
  { name: "Technical", color: "#7a1730", skills: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "AWS"] },
  { name: "Soft Skills", color: "#c9975a", skills: ["Communication", "Leadership", "Teamwork", "Problem Solving"] },
  { name: "Design", color: "#6D001A", skills: ["UI/UX", "Figma", "CSS", "Animation"] },
  { name: "Business", color: "#C0506A", skills: ["Strategy", "Analytics", "Project Management"] },
];

const skillData = [
  { skill: "JavaScript", level: 95, category: "Technical" },
  { skill: "TypeScript", level: 88, category: "Technical" },
  { skill: "React", level: 92, category: "Technical" },
  { skill: "Node.js", level: 78, category: "Technical" },
  { skill: "Python", level: 72, category: "Technical" },
  { skill: "AWS", level: 65, category: "Technical" },
  { skill: "Communication", level: 85, category: "Soft Skills" },
  { skill: "Leadership", level: 70, category: "Soft Skills" },
  { skill: "Teamwork", level: 90, category: "Soft Skills" },
  { skill: "Problem Solving", level: 88, category: "Soft Skills" },
  { skill: "UI/UX", level: 75, category: "Design" },
  { skill: "Figma", level: 68, category: "Design" },
  { skill: "CSS", level: 85, category: "Design" },
  { skill: "Animation", level: 72, category: "Design" },
  { skill: "Strategy", level: 65, category: "Business" },
  { skill: "Analytics", level: 78, category: "Business" },
  { skill: "Project Management", level: 70, category: "Business" },
];

const personalityTraits = [
  { trait: "Analytical", score: 85, description: "Strong problem-solving abilities" },
  { trait: "Creative", score: 78, description: "Innovative thinking patterns" },
  { trait: "Leadership", score: 72, description: "Natural team guidance skills" },
  { trait: "Adaptability", score: 90, description: "Quick to learn and adjust" },
  { trait: "Communication", score: 85, description: "Clear and effective expression" },
  { trait: "Collaboration", score: 88, description: "Excellent teamwork abilities" },
];

const growthAreas = [
  { area: "Cloud Architecture", current: 65, target: 85, priority: "high" },
  { area: "System Design", current: 70, target: 90, priority: "high" },
  { area: "Team Management", current: 55, target: 75, priority: "medium" },
  { area: "Public Speaking", current: 60, target: 80, priority: "medium" },
];

export function PremiumSkillDNA() {
  const [selectedCategory, setSelectedCategory] = useState("Technical");
  const [radarData, setRadarData] = useState(skillData);

  // Calculate average skill level per category
  const categoryAverages = skillCategories.map(category => {
    const categorySkills = skillData.filter(s => s.category === category.name);
    const average = categorySkills.reduce((sum, s) => sum + s.level, 0) / categorySkills.length;
    return { ...category, average };
  });

  const RadarChart = () => {
    const size = 300;
    const center = size / 2;
    const radius = size / 2 - 40;
    const levels = 5;
    const angleStep = (2 * Math.PI) / categoryAverages.length;

    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
        {/* Background circles */}
        {[...Array(levels)].map((_, i) => {
          const levelRadius = (radius / levels) * (i + 1);
          return (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={levelRadius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {categoryAverages.map((_, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data polygon */}
        <motion.polygon
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          points={categoryAverages.map((cat, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const value = (cat.average / 100) * radius;
            const x = center + value * Math.cos(angle);
            const y = center + value * Math.sin(angle);
            return `${x},${y}`;
          }).join(" ")}
          fill="rgba(122, 23, 48, 0.3)"
          stroke="#7a1730"
          strokeWidth="2"
        />

        {/* Data points */}
        {categoryAverages.map((cat, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const value = (cat.average / 100) * radius;
          const x = center + value * Math.cos(angle);
          const y = center + value * Math.sin(angle);
          return (
            <motion.circle
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              cx={x}
              cy={y}
              r="6"
              fill="#7a1730"
            />
          );
        })}

        {/* Labels */}
        {categoryAverages.map((cat, i) => {
          const angle = i * angleStep - Math.PI / 2;
          const labelRadius = radius + 25;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
              fontSize="12"
              fontWeight="600"
            >
              {cat.name}
            </text>
          );
        })}
      </svg>
    );
  };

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
              <Brain className="w-5 h-5 text-[var(--color-burgundy)]" />
              <span className="text-lg font-bold font-display">Skill DNA</span>
            </motion.button>
            <PremiumBadge variant="success">AI Analysis Complete</PremiumBadge>
          </div>
          
          <div className="flex items-center gap-3">
            <PremiumButton variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
              Export Report
            </PremiumButton>
            <PremiumButton variant="outline" size="sm" icon={<Share2 className="w-4 h-4" />}>
              Share
            </PremiumButton>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Overview Cards */}
            <ScrollReveal>
              <div className="grid md:grid-cols-4 gap-6">
                {categoryAverages.map((cat, index) => (
                  <motion.div
                    key={cat.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <PremiumCard variant="glass" hover className="p-6 text-center">
                      <div className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${cat.color}20` }}>
                        <Brain className="w-6 h-6" style={{ color: cat.color }} />
                      </div>
                      <p className="text-3xl font-bold text-[var(--color-white)] mb-1">{Math.round(cat.average)}%</p>
                      <p className="text-sm text-[var(--color-white-muted)]">{cat.name}</p>
                    </PremiumCard>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Radar Chart & Details */}
            <div className="grid lg:grid-cols-2 gap-8">
              <ScrollReveal delay={0.1}>
                <PremiumCard variant="glass" className="p-8">
                  <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6 text-center">Skill Radar</h3>
                  <RadarChart />
                  <div className="mt-6 text-center">
                    <p className="text-sm text-[var(--color-white-muted)]">
                      Your skill distribution across key categories
                    </p>
                  </div>
                </PremiumCard>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <PremiumCard variant="glass" className="p-6">
                  <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6">Skill Breakdown</h3>
                  
                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skillCategories.map((category) => (
                      <motion.button
                        key={category.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedCategory === category.name
                            ? "bg-[var(--color-burgundy)] text-white"
                            : "bg-[var(--glass-bg)] text-[var(--color-white-muted)] hover:text-[var(--color-white)]"
                        }`}
                      >
                        {category.name}
                      </motion.button>
                    ))}
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {skillData
                      .filter(s => s.category === selectedCategory)
                      .map((skill, index) => (
                        <motion.div
                          key={skill.skill}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-[var(--color-white)]">{skill.skill}</span>
                            <span className="text-sm text-[var(--color-white-muted)]">{skill.level}%</span>
                          </div>
                          <PremiumProgress value={skill.level} size="sm" variant="default" />
                        </motion.div>
                      ))}
                  </div>
                </PremiumCard>
              </ScrollReveal>
            </div>

            {/* Personality Traits */}
            <ScrollReveal delay={0.3}>
              <PremiumCard variant="glass" className="p-8">
                <h3 className="text-xl font-semibold text-[var(--color-white)] mb-6">Personality Analysis</h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {personalityTraits.map((trait, index) => (
                    <motion.div
                      key={trait.trait}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-lg font-semibold text-[var(--color-white)]">{trait.trait}</h4>
                        <PremiumBadge variant="success">{trait.score}%</PremiumBadge>
                      </div>
                      <p className="text-sm text-[var(--color-white-muted)] mb-4">{trait.description}</p>
                      <PremiumProgress value={trait.score} size="sm" variant="success" />
                    </motion.div>
                  ))}
                </div>
              </PremiumCard>
            </ScrollReveal>

            {/* Growth Areas */}
            <ScrollReveal delay={0.4}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[var(--color-white)]">Growth Opportunities</h3>
                  <PremiumBadge variant="info">AI Recommendations</PremiumBadge>
                </div>
                
                <div className="space-y-6">
                  {growthAreas.map((area, index) => (
                    <motion.div
                      key={area.area}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          < h4 className="text-lg font-semibold text-[var(--color-white)] mb-1">{area.area}</h4>
                          <p className="text-sm text-[var(--color-white-muted)]">
                            Current: {area.current}% → Target: {area.target}%
                          </p>
                        </div>
                        <PremiumBadge 
                          variant={area.priority === "high" ? "error" : "warning"}
                          size="sm"
                        >
                          {area.priority} priority
                        </PremiumBadge>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <PremiumProgress value={area.current} size="md" variant="default" />
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <PremiumButton size="sm" icon={<Target className="w-4 h-4" />}>
                          Start Learning
                        </PremiumButton>
                        <PremiumButton variant="outline" size="sm">
                          View Resources
                        </PremiumButton>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </PremiumCard>
            </ScrollReveal>

            {/* AI Insights */}
            <ScrollReveal delay={0.5}>
              <PremiumCard variant="glass" className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-burgundy)]/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-[var(--color-burgundy)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[var(--color-white)] mb-4">AI Insights</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[var(--color-white-muted)]">
                          Your technical skills are exceptional. Consider focusing on leadership roles to maximize your career potential.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-[var(--color-burgundy)] flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[var(--color-white-muted)]">
                          Cloud Architecture and System Design are high-demand skills that would significantly boost your market value.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[var(--color-white-muted)]">
                          Your adaptability score of 90% indicates strong potential for rapid career advancement in dynamic environments.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </PremiumCard>
            </ScrollReveal>
          </div>
        </main>
      </div>
    </div>
  );
}
