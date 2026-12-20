"use client";

import React, { useState } from "react";
import { X, Trophy, Check, ArrowRight } from "lucide-react";
import { Checkbox } from "@/src/components/ui/Checkbox";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  targetRole: string;
  initialType?: string;
  onStart: (config: {
    role: string;
    type: string;
    difficulty: string;
    duration: number;
    questionCount: number;
    useResume: boolean;
    useJobTarget: boolean;
  }) => void;
}

export function MockSetupModal({
  isOpen,
  onClose,
  targetRole = "Machine Learning / AI Engineer",
  initialType = "Technical",
  onStart,
}: Props) {
  const [role, setRole] = useState(targetRole);
  const [type, setType] = useState(initialType);
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [duration, setDuration] = useState(30);
  const [questionCount, setQuestionCount] = useState(10);
  const [useResume, setUseResume] = useState(true);
  const [useJobTarget, setUseJobTarget] = useState(false);

  if (!isOpen) return null;

  const TYPES = ["Technical", "Behavioral", "System Design", "HR & Culture"];
  const DIFFICULTIES = ["Fundamental", "Intermediate", "Advanced"];

  const handleStart = () => {
    onStart({
      role,
      type,
      difficulty,
      duration,
      questionCount,
      useResume,
      useJobTarget,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40  animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E6E1EC]">
          <div>
            <h3 className="text-lg font-bold text-[#28252D] m-0">
              Prepare for your mock interview
            </h3>
            <p className="text-[13px] text-[#7E778B] mt-0.5 m-0">
              Simulate realistic interview rounds with timing and comprehensive evaluation.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#7E778B] hover:text-[#28252D] hover:bg-[#FFFFFF] transition-colors border-none bg-transparent cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Target Role */}
          <div>
            <label className="block text-[12px] font-medium text-[#7E778B] mb-1.5">
              Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] text-[14px] focus:outline-none focus:ring-1 focus:ring-[#5F4A8B]/20"
            />
          </div>

          {/* Interview Type */}
          <div>
            <label className="block text-[12px] font-medium text-[#7E778B] mb-1.5">
              Interview type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-all text-left border cursor-pointer ${
                    type.toLowerCase() === t.toLowerCase()
                      ? "bg-[#F4F7FC] text-white border-[#5F4A8B]/40"
                      : "bg-[#F9FAFB] text-[#4B5563] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-[12px] font-medium text-[#7E778B] mb-1.5">
              Difficulty
            </label>
            <div className="flex items-center gap-2">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 px-3 py-2 rounded-lg text-[13px] font-medium transition-all border cursor-pointer ${
                    difficulty === d
                      ? "bg-[#111827] text-white border-transparent"
                      : "bg-[#F9FAFB] text-[#4B5563] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Duration & Question Count */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-medium text-[#7E778B] mb-1.5">
                Duration
              </label>
              <div className="flex items-center gap-2">
                {[15, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDuration(mins)}
                    className={`flex-1 py-1.5 rounded-md text-[12px] font-medium border cursor-pointer ${
                      duration === mins
                        ? "bg-[#F4F7FC] text-white border-[#5F4A8B]/30"
                        : "bg-[#FFFFFF] text-[#4B5563] border-[#E6E1EC]"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#7E778B] mb-1.5">
                Questions
              </label>
              <div className="flex items-center gap-2">
                {[5, 10, 15].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`flex-1 py-1.5 rounded-md text-[12px] font-medium border cursor-pointer ${
                      questionCount === cnt
                        ? "bg-[#F4F7FC] text-white border-[#5F4A8B]/30"
                        : "bg-[#FFFFFF] text-[#4B5563] border-[#E6E1EC]"
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Context Toggles */}
          <div className="pt-2 border-t border-[#E6E1EC] space-y-2.5 flex flex-col">
            <Checkbox
              checked={useResume}
              onChange={(e) => setUseResume(e.target.checked)}
              label={
                <span className="text-[13px] font-normal text-[#28252D]">
                  Ground questions in my resume projects &amp; experience
                </span>
              }
            />

            <Checkbox
              checked={useJobTarget}
              onChange={(e) => setUseJobTarget(e.target.checked)}
              label={
                <span className="text-[13px] font-normal text-[#28252D]">
                  Target requirements from my saved job description
                </span>
              }
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 bg-[#F9FAFB] border-t border-[#E6E1EC]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#4B5563] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#5F4A8B] hover:bg-[#56101B] active:bg-[#430C15] text-white text-[13px] font-medium transition-colors shadow-xs cursor-pointer border-none"
          >
            <span>Start interview</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
