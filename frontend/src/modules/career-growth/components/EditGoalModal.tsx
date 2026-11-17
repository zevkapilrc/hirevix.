"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Target,
  Compass,
  Briefcase,
  Clock,
  BookOpen,
  Building,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface EditGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTargetRole: string;
  currentDomain: string;
  currentSeniority?: string;
  onSave: (
    targetRole: string,
    specialization: string,
    seniority: string,
    industry: string,
    weeklyHours?: number,
    modality?: string
  ) => void;
}

const COMMON_TARGET_ROLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "DevOps & Cloud Architect",
  "Cybersecurity Analyst",
  "UI/UX Designer",
  "Product Manager",
  "Backend Systems Engineer",
  "Clinical Nurse Specialist",
  "Mechanical Design Engineer",
  "Civil Project Engineer",
  "Financial Analyst",
];

export function EditGoalModal({
  isOpen,
  onClose,
  currentTargetRole,
  currentDomain,
  currentSeniority = "Student / Early Career",
  onSave,
}: EditGoalModalProps) {
  const [targetRole, setTargetRole] = useState(currentTargetRole || "AI Engineer");
  const [specialization, setSpecialization] = useState("Production Systems & Scalable Architecture");
  const [seniority, setSeniority] = useState(currentSeniority);
  const [industry, setIndustry] = useState("Technology & Artificial Intelligence");
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [modality, setModality] = useState("Project-First (Build Capstones)");

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(targetRole, specialization, seniority, industry, weeklyHours, modality);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#0B1D33]/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-lg bg-white rounded-2xl border border-[#E5EAF1] shadow-2xl overflow-hidden text-[#172B45]"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#F4F6F9]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FAF8FF] border border-[#CFD7E2] flex items-center justify-center text-[#17143F]">
                <Target size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196] block">
                  Trajectory Configuration
                </span>
                <h3 className="text-sm font-bold text-[#172B45] m-0">Set or Update Your Career Goal</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#758196] hover:text-[#172B45] hover:bg-[#FAF8FF] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 space-y-4 max-h-[72vh] overflow-y-auto">
            {/* Target Role */}
            <div>
              <label className="block text-xs font-bold text-[#172B45] mb-1.5 flex items-center gap-1.5">
                <Briefcase size={13} className="text-[#17143F]" />
                Target Career Role
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. AI Engineer, Full Stack Developer, Data Analyst..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium"
              />
              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {COMMON_TARGET_ROLES.slice(0, 7).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setTargetRole(role)}
                    className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all ${
                      targetRole === role
                        ? "bg-[#6941F5] text-white border-[#6941F5]"
                        : "bg-[#F4F6F9] text-[#536174] border-[#E5EAF1] hover:bg-[#FAF8FF] hover:text-[#172B45]"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Seniority Tier */}
            <div>
              <label className="block text-xs font-bold text-[#172B45] mb-1.5">
                Current Experience Level
              </label>
              <select
                value={seniority}
                onChange={(e) => setSeniority(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium bg-white"
              >
                <option value="Student / Early Career">Student / Early Career (0-2 years)</option>
                <option value="Career Switcher">Career Switcher (Transitioning from another field)</option>
                <option value="Mid-Level Professional">Mid-Level Professional (2-5 years)</option>
                <option value="Senior Specialist / Lead">Senior Specialist / Tech Lead (5-8 years)</option>
                <option value="Staff / Principal / Director">Staff / Principal / Director (8+ years)</option>
              </select>
            </div>

            {/* Weekly Hours & Learning Modality */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#172B45] mb-1.5 flex items-center gap-1.5">
                  <Clock size={13} className="text-[#17143F]" />
                  Weekly Time Available
                </label>
                <select
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium bg-white"
                >
                  <option value={5}>5 Hours / Week (Light)</option>
                  <option value={10}>10 Hours / Week (Steady)</option>
                  <option value={15}>15 Hours / Week (Accelerated)</option>
                  <option value={20}>20+ Hours / Week (Sprint)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172B45] mb-1.5 flex items-center gap-1.5">
                  <BookOpen size={13} className="text-[#17143F]" />
                  Preferred Modality
                </label>
                <select
                  value={modality}
                  onChange={(e) => setModality(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium bg-white"
                >
                  <option value="Project-First (Build Capstones)">Project-First (Build Capstones)</option>
                  <option value="Courses & Documentation">Courses & Documentation</option>
                  <option value="Interview & Problem Solving">Interview & Problem Solving</option>
                </select>
              </div>
            </div>

            {/* Specialization */}
            <div>
              <label className="block text-xs font-bold text-[#172B45] mb-1.5 flex items-center gap-1.5">
                <Compass size={13} className="text-[#17143F]" />
                Career Direction / Specialization
              </label>
              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="e.g. Production AI Systems, Full-Stack SaaS, Cloud Infrastructure..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="block text-xs font-bold text-[#172B45] mb-1.5 flex items-center gap-1.5">
                <Building size={13} className="text-[#17143F]" />
                Target Industry Sector
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Technology, Healthcare, FinTech, Autonomous Systems..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFD7E2] text-xs text-[#172B45] focus:outline-hidden focus:ring-2 focus:ring-[#6941F5]/20/20 focus:border-[#6941F5] transition-all font-medium"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#F4F6F9] border border-[#E5EAF1] text-[11px] text-[#536174] leading-relaxed flex items-start gap-2">
              <Sparkles size={14} className="text-[#17143F] shrink-0 mt-0.5" />
              <span>
                Updating your target role recalibrates your entire Career Path: your roadmap milestones, skill gap priorities, verified free course recommendations, projects, and interview questions will adjust in real-time.
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E5EAF1] bg-[#F4F6F9] flex items-center justify-between">
            <button
              onClick={onClose}
              className="py-2 px-4 rounded-xl border border-[#CFD7E2] text-[#536174] text-xs font-semibold hover:bg-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="py-2 px-5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              Update Career Path <ArrowRight size={13} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
