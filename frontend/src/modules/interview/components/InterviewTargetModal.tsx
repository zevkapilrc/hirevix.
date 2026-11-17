"use client";

import React, { useState } from "react";
import { X, Target, Briefcase, Calendar, Check, Building2, Sliders, Mic, MessageSquare, Globe, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { InterviewTarget } from "../types";

interface InterviewTargetModalProps {
  isOpen: boolean;
  onClose: () => void;
  target: InterviewTarget;
  onSaveTarget: (updated: InterviewTarget) => void;
}

const COMMON_ROLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Software Engineer",
  "Full Stack Developer",
  "Backend Engineer",
  "Frontend Engineer",
  "DevOps / Cloud Engineer",
  "System Design Architect",
  "Data Scientist",
  "Engineering Manager",
];

const COMMON_COMPANIES = ["Anthropic", "OpenAI", "Google", "Stripe", "Amazon", "Meta", "Microsoft", "Netflix"];

const EXPERIENCE_LEVELS: InterviewTarget["experienceLevel"][] = [
  "Student",
  "Fresher",
  "Entry Level",
  "Mid Level",
  "Senior",
  "Lead / Staff",
];

const INTERVIEW_ROUNDS: NonNullable<InterviewTarget["interviewRound"]>[] = [
  "Comprehensive Mixed",
  "HR & Culture",
  "Technical Fundamentals",
  "Behavioral (STAR)",
  "System Design",
  "Coding & Problem Solving",
  "Resume Defense",
];

export const InterviewTargetModal: React.FC<InterviewTargetModalProps> = ({
  isOpen,
  onClose,
  target,
  onSaveTarget,
}) => {
  const [role, setRole] = useState(target.role || "Software Engineer");
  const [jobDescription, setJobDescription] = useState(target.jobDescription || "");
  const [experienceLevel, setExperienceLevel] = useState<InterviewTarget["experienceLevel"]>(target.experienceLevel || "Entry Level");
  const [interviewRound, setInterviewRound] = useState<InterviewTarget["interviewRound"]>(target.interviewRound || "Comprehensive Mixed");
  const [difficulty, setDifficulty] = useState<InterviewTarget["difficulty"]>(target.difficulty || "Adaptive");
  const [durationMinutes, setDurationMinutes] = useState<number>(target.durationMinutes || 30);
  const [questionCount, setQuestionCount] = useState<number>(target.questionCount || 8);
  const [mode, setMode] = useState<"voice" | "text">(target.mode || "voice");
  const [language, setLanguage] = useState<string>(target.language || "English (US)");
  const [targetCompanies, setTargetCompanies] = useState<string[]>(target.targetCompanies || ["Google", "Stripe"]);
  const [prepTimelineDays, setPrepTimelineDays] = useState(target.prepTimelineDays || 21);
  const [showAdvanced, setShowAdvanced] = useState(false);

  if (!isOpen) return null;

  const toggleCompany = (company: string) => {
    if (targetCompanies.includes(company)) {
      setTargetCompanies(targetCompanies.filter((c) => c !== company));
    } else {
      setTargetCompanies([...targetCompanies, company]);
    }
  };

  const handleSave = () => {
    onSaveTarget({
      role,
      jobDescription,
      experienceLevel,
      interviewRound,
      difficulty,
      durationMinutes,
      questionCount,
      mode,
      language,
      prepTimelineDays,
      targetCompanies,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#120D2B]/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FFFFFF] rounded-3xl border border-[#E9E2FF] shadow-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E2FF] pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/8 px-2 py-0.5 rounded-full border border-[#120D2B]/20 flex items-center gap-1">
                <Sparkles size={11} />
                <span>Interview Intelligence Setup</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1535] tracking-tight m-0">
              Configure Interview Studio
            </h2>
            <p className="text-xs text-[#4A5578] mt-1 m-0">
              Personalize your interviewer&apos;s persona, difficulty, target requisition, and duration.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F5F7FC] hover:bg-[#E9E2FF] text-[#4A5578] hover:text-[#0B1535] flex items-center justify-center transition cursor-pointer shrink-0 border-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body Fields */}
        <div className="space-y-4 text-xs">
          {/* Target Role */}
          <div className="space-y-1.5">
            <label className="font-bold text-[#0B1535] block">Target Role</label>
            <div className="relative">
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Backend Engineer"
                className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none focus:border-[#120D2B]"
              />
            </div>
            {/* Quick chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {COMMON_ROLES.slice(0, 6).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-2 py-0.5 rounded-lg border text-[11px] font-medium transition cursor-pointer ${
                    role === r
                      ? "bg-[#120D2B] text-white border-[#120D2B]"
                      : "bg-[#F5F7FC] text-[#4A5578] border-[#E9E2FF] hover:bg-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Experience Level & Interview Round */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-[#0B1535] block">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as any)}
                className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none focus:border-[#120D2B]"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#0B1535] block">Interview Round</label>
              <select
                value={interviewRound}
                onChange={(e) => setInterviewRound(e.target.value as any)}
                className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none focus:border-[#120D2B]"
              >
                {INTERVIEW_ROUNDS.map((rnd) => (
                  <option key={rnd} value={rnd}>
                    {rnd}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interaction Mode */}
          <div className="space-y-1.5">
            <label className="font-bold text-[#0B1535] block">Studio Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("voice")}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition cursor-pointer ${
                  mode === "voice"
                    ? "bg-[#120D2B] text-white border-[#120D2B]"
                    : "bg-[#F5F7FC] text-[#4A5578] border-[#E9E2FF] hover:bg-white"
                }`}
              >
                <Mic size={14} />
                <span>Live Voice Interview</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("text")}
                className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-2 font-bold transition cursor-pointer ${
                  mode === "text"
                    ? "bg-[#120D2B] text-white border-[#120D2B]"
                    : "bg-[#F5F7FC] text-[#4A5578] border-[#E9E2FF] hover:bg-white"
                }`}
              >
                <MessageSquare size={14} />
                <span>Text Q&A Studio</span>
              </button>
            </div>
          </div>

          {/* Advanced Options Accordion */}
          <div className="pt-2 border-t border-[#E9E2FF]">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between text-xs font-bold text-[#120D2B] hover:text-[#0B1535] py-1 cursor-pointer bg-transparent border-0"
            >
              <span className="flex items-center gap-1.5">
                <Sliders size={13} />
                <span>Advanced Requisition & Duration Settings</span>
              </span>
              {showAdvanced ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {showAdvanced && (
              <div className="space-y-4 pt-3 mt-2 border-t border-dashed border-[#E9E2FF] animate-in fade-in duration-150">
                {/* Target Job Description */}
                <div className="space-y-1.5">
                  <label className="font-bold text-[#0B1535] block">Target Job Description (Optional)</label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste job posting requirements, responsibilities, or requisition text to ground questions..."
                    rows={3}
                    className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white text-xs font-normal text-[#0B1535] outline-none focus:border-[#120D2B] resize-none"
                  />
                </div>

                {/* Duration & Questions Count */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0B1535] block">Duration</label>
                    <select
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value))}
                      className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none"
                    >
                      <option value={15}>15 Minutes (Diagnostic)</option>
                      <option value={30}>30 Minutes (Standard)</option>
                      <option value={45}>45 Minutes (Full Loop)</option>
                      <option value={60}>60 Minutes (Deep Dive)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0B1535] block">Questions per Session</label>
                    <select
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none"
                    >
                      <option value={5}>5 Questions (Rapid)</option>
                      <option value={8}>8 Questions (Balanced)</option>
                      <option value={12}>12 Questions (Thorough)</option>
                      <option value={15}>15 Questions (Exhaustive)</option>
                    </select>
                  </div>
                </div>

                {/* Difficulty & Language */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0B1535] block">Adaptive Difficulty</label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as any)}
                      className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none"
                    >
                      <option value="Adaptive">Adaptive (Calibrates dynamically)</option>
                      <option value="Easy">Foundational</option>
                      <option value="Medium">Standard Industry</option>
                      <option value="Hard">Rigorous Tech</option>
                      <option value="Expert">Staff / Principal</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0B1535] block">Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full py-2 px-3 rounded-xl border border-[#D5DCE5] bg-white font-semibold text-[#0B1535] outline-none"
                    >
                      <option value="English (US)">English (US)</option>
                      <option value="English (UK)">English (UK)</option>
                      <option value="English (IN)">English (India)</option>
                    </select>
                  </div>
                </div>

                {/* Target Companies */}
                <div className="space-y-1.5">
                  <label className="font-bold text-[#0B1535] block">Target Employers (Tags)</label>
                  <div className="flex flex-wrap gap-1.5">
                    {COMMON_COMPANIES.map((company) => {
                      const selected = targetCompanies.includes(company);
                      return (
                        <button
                          key={company}
                          type="button"
                          onClick={() => toggleCompany(company)}
                          className={`px-2 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer ${
                            selected
                              ? "bg-[#120D2B] text-white border-[#120D2B]"
                              : "bg-[#F5F7FC] text-[#4A5578] border-[#E9E2FF] hover:bg-white"
                          }`}
                        >
                          {selected && <Check size={11} />}
                          <span>{company}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E9E2FF]">
          <button
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl border border-[#D5DCE5] font-bold text-[#4A5578] hover:text-[#0B1535] hover:bg-[#F5F7FC] transition cursor-pointer bg-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="py-2.5 px-6 rounded-xl bg-[#120D2B] hover:bg-[#0c1f35] text-white font-bold transition shadow-sm cursor-pointer border-0"
          >
            Save & Update Studio
          </button>
        </div>
      </div>
    </div>
  );
};
