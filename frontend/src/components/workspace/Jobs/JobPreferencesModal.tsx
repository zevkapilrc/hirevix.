"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal, MapPin, Briefcase, DollarSign, Check, ShieldCheck } from "lucide-react";
import type { CareerProfile } from "@/src/store/useCareerProfileStore";
import toast from "react-hot-toast";

interface JobPreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CareerProfile;
  onSavePreferences: (updated: {
    targetRole: string;
    locations: string[];
    workModes: string[];
    experienceLevel: string;
    minSalary: string;
  }) => void;
}

export function JobPreferencesModal({
  isOpen,
  onClose,
  profile,
  onSavePreferences,
}: JobPreferencesModalProps) {
  const currentTarget = profile.targetRole || "AI Engineer";
  const currentLocs = profile.detailedPreferences?.locations || ["Chennai", "Bengaluru", "Remote"];
  const currentModes = profile.detailedPreferences?.workModes || ["Remote", "Hybrid"];

  const [targetRole, setTargetRole] = useState(currentTarget);
  const [locations, setLocations] = useState<string[]>(currentLocs);
  const [workModes, setWorkModes] = useState<string[]>(currentModes);
  const [experienceLevel, setExperienceLevel] = useState(profile.careerLevel || "0-2 years");
  const [minSalary, setMinSalary] = useState("₹12,00,000 / yr");

  if (!isOpen) return null;

  const toggleLocation = (city: string) => {
    setLocations((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const toggleWorkMode = (mode: string) => {
    setWorkModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleSave = () => {
    onSavePreferences({
      targetRole,
      locations,
      workModes,
      experienceLevel,
      minSalary,
    });
    toast.success("Job preferences synchronized with profile!");
    onClose();
  };

  const commonCities = ["Chennai", "Bengaluru", "Hyderabad", "Pune", "Mumbai", "Delhi NCR", "Coimbatore", "Remote"];
  const commonModes = ["Remote", "Hybrid", "On-site"];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1B1535]/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] shadow-2xl overflow-hidden text-[#1B1535] my-auto"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#120D2B]/10 text-[#120D2B] flex items-center justify-center font-bold">
                <SlidersHorizontal size={16} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1B1535]">Job Calibration Preferences</h3>
                <p className="text-xs text-[#6B6585]">Tune your opportunity matching parameters</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0] transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-xs">
            {/* Target Role */}
            <div>
              <label className="font-bold text-[#1B1535] block mb-1.5 uppercase tracking-wider text-[11px]">
                Target Opportunity Role
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. AI Engineer, Full Stack Developer, Data Scientist..."
                className="w-full p-2.5 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#1B1535] outline-none focus:border-[#120D2B] font-medium"
              />
            </div>

            {/* Preferred Locations (Multi-select) */}
            <div>
              <label className="font-bold text-[#1B1535] block mb-1.5 uppercase tracking-wider text-[11px]">
                Preferred Work Locations
              </label>
              <div className="flex flex-wrap gap-2">
                {commonCities.map((city) => {
                  const isSelected = locations.includes(city);
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => toggleLocation(city)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#120D2B] text-[#FFFCF7] border-[#120D2B]"
                          : "bg-[#FFFCF7] text-[#1B1535] border-[#E7E3F5] hover:bg-[#EEE9E0]"
                      }`}
                    >
                      {isSelected && <Check size={12} />}
                      <span>{city}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Work Modes */}
            <div>
              <label className="font-bold text-[#1B1535] block mb-1.5 uppercase tracking-wider text-[11px]">
                Work Mode Flexibility
              </label>
              <div className="flex flex-wrap gap-2">
                {commonModes.map((mode) => {
                  const isSelected = workModes.includes(mode);
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => toggleWorkMode(mode)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#120D2B] text-[#FFFCF7] border-[#120D2B]"
                          : "bg-[#FFFCF7] text-[#1B1535] border-[#E7E3F5] hover:bg-[#EEE9E0]"
                      }`}
                    >
                      {isSelected && <Check size={12} />}
                      <span>{mode}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="font-bold text-[#1B1535] block mb-1.5 uppercase tracking-wider text-[11px]">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#1B1535] outline-none focus:border-[#120D2B]"
              >
                <option value="0-1 years">Fresher (0-1 years)</option>
                <option value="0-2 years">Early Career (0-2 years)</option>
                <option value="1-3 years">Junior / Mid (1-3 years)</option>
                <option value="3-5+ years">Senior Practitioner (3-5+ years)</option>
              </select>
            </div>

            {/* Minimum Expected Salary */}
            <div>
              <label className="font-bold text-[#1B1535] block mb-1.5 uppercase tracking-wider text-[11px]">
                Target Compensation Floor
              </label>
              <input
                type="text"
                value={minSalary}
                onChange={(e) => setMinSalary(e.target.value)}
                placeholder="e.g. ₹12,00,000 / yr"
                className="w-full p-2.5 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#1B1535] outline-none focus:border-[#120D2B] font-medium"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#1B1535] hover:bg-[#EEE9E0] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] text-xs font-bold transition shadow-xs cursor-pointer"
            >
              Apply & Calibrate Feed
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
