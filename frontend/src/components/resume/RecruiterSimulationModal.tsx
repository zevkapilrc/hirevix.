"use client";

import React, { useState, useEffect } from "react";
import {
  Eye,
  X,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Award,
} from "lucide-react";
import { ReadinessRing } from "@/src/components/ui/ReadinessRing";

interface RecruiterSimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName?: string;
  targetRole?: string;
  atsScore?: number;
}

export function RecruiterSimulationModal({
  isOpen,
  onClose,
  candidateName = "Alex Mercer",
  targetRole = "AI Systems Engineer",
  atsScore = 88,
}: RecruiterSimulationModalProps) {
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [activeZone, setActiveZone] = useState<number>(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen && isRunning && secondsElapsed < 6) {
      timer = setInterval(() => {
        setSecondsElapsed((prev) => {
          const next = prev + 1;
          setActiveZone(next);
          return next;
        });
      }, 1000);
    } else if (secondsElapsed >= 6) {
      setIsRunning(false);
    }
    return () => clearInterval(timer);
  }, [isOpen, isRunning, secondsElapsed]);

  const restartSimulation = () => {
    setSecondsElapsed(0);
    setActiveZone(0);
    setIsRunning(true);
  };

  if (!isOpen) return null;

  const verdict =
    atsScore >= 85
      ? {
          status: "SHORTLIST FOR SCREENING",
          color: "text-[#1F8A5B] bg-[#F5FAF7] border-[#A8E1CD]",
          summary: "Passed initial 6-second scan. Experience title, verified FastAPI tech stack, and clear GitHub evidence caught immediate attention.",
          redFlag: "Missing quantitative throughput numbers in second project bullet.",
        }
      : {
          status: "FURTHER REVIEW REQUIRED",
          color: "text-[#C98A1B] bg-[#FFF9EC] border-[#C98A1B]/30",
          summary: "Scan slowed down on multi-column formatting and lack of prominent leadership action verbs.",
          redFlag: "Recruiter eyes wandered searching for core containerization evidence.",
        };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl border border-[#E9E2FF] shadow-soft-lg flex flex-col max-h-[96vh] sm:max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E9E2FF] bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] text-white flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base sm:text-xl text-[#17143F] font-normal m-0">
                  Recruiter 6-Second Skim Simulation
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FAF8FF] text-[#6941F5] border border-[#E9E2FF] whitespace-nowrap">
                  F-Pattern Eye Tracking
                </span>
              </div>
              <p className="font-sans text-xs text-[#51607A] m-0 mt-0.5 line-clamp-1 sm:line-clamp-none">
                Simulates real-world technical recruiter initial screening behavior on your resume.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#51607A] hover:text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer transition-colors shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content: 2-Column (Simulated Resume Skim Map vs Recruiter Verdict) */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
          
          {/* Left: 6-Second Heatmap Simulation (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6941F5]" />
                <span className="font-mono text-xs font-bold text-[#17143F]">
                  Timer: 0{secondsElapsed}.0s / 06.0s
                </span>
              </div>

              <button
                type="button"
                onClick={restartSimulation}
                className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#6941F5] hover:text-[#5427D9] hover:underline cursor-pointer bg-transparent border-none p-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Scan</span>
              </button>
            </div>

            {/* Resume Page Mock with Dynamic Eye-Fixation Heatmap */}
            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-4 relative overflow-hidden select-none">
              
              {/* Scanline Tracker */}
              {isRunning && (
                <div
                  className="absolute left-0 right-0 h-1 bg-[#6941F5] transition-all duration-1000 ease-linear z-20 pointer-events-none"
                  style={{ top: `${(secondsElapsed / 6) * 90 + 5}%` }}
                />
              )}

              {/* Zone 1: Contact Header & Target Role (0s - 1.5s) */}
              <div
                className={`p-3 rounded-xl border transition-all ${
                  activeZone >= 1
                    ? "bg-[#FFF4DC] border-[#C98A1B] ring-2 ring-[#C98A1B]/20"
                    : "bg-white border-[#E9E2FF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-sm text-[#17143F]">{candidateName}</span>
                  <span className="font-mono text-[10px] text-[#C98A1B] font-bold">
                    Fixation 01 (1.2s)
                  </span>
                </div>
                <div className="font-sans text-xs text-[#6941F5] font-semibold">{targetRole}</div>
                <div className="font-sans text-[11px] text-[#51607A]">Bengaluru, India • github.com/candidate • alex@hyrevix.com</div>
              </div>

              {/* Zone 2: Most Recent Role & Company (1.5s - 3s) */}
              <div
                className={`p-3 rounded-xl border transition-all ${
                  activeZone >= 2
                    ? "bg-[#FFF4DC] border-[#C98A1B] ring-2 ring-[#C98A1B]/20"
                    : "bg-white border-[#E9E2FF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-bold text-[#17143F]">Software Engineer · Platform Systems</span>
                  <span className="font-mono text-[10px] text-[#C98A1B] font-bold">
                    Fixation 02 (1.8s)
                  </span>
                </div>
                <p className="font-sans text-[11px] text-[#51607A] m-0 mt-1 leading-relaxed">
                  • Architected async model inference microservice handling concurrent API requests.
                </p>
              </div>

              {/* Zone 3: Technical Skills Cloud (3s - 4.5s) */}
              <div
                className={`p-3 rounded-xl border transition-all ${
                  activeZone >= 3
                    ? "bg-[#FFF4DC] border-[#C98A1B] ring-2 ring-[#C98A1B]/20"
                    : "bg-white border-[#E9E2FF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#17143F]">SKILLS &amp; TECHNOLOGIES</span>
                  <span className="font-mono text-[10px] text-[#C98A1B] font-bold">
                    Fixation 03 (1.4s)
                  </span>
                </div>
                <div className="font-sans text-[11px] text-[#51607A] mt-1">
                  Python, FastAPI, PyTorch, Docker, PostgreSQL, Redis, Git, Linux
                </div>
              </div>

              {/* Zone 4: Education & Degree (4.5s - 6s) */}
              <div
                className={`p-3 rounded-xl border transition-all ${
                  activeZone >= 4
                    ? "bg-[#FFF4DC] border-[#C98A1B] ring-2 ring-[#C98A1B]/20"
                    : "bg-white border-[#E9E2FF]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-bold text-[#17143F]">B.Tech in Computer Science</span>
                  <span className="font-mono text-[10px] text-[#C98A1B] font-bold">
                    Fixation 04 (0.8s)
                  </span>
                </div>
                <div className="font-sans text-[11px] text-[#51607A]">Class of 2024 • CGPA 8.7 / 10.0</div>
              </div>

            </div>
          </div>

          {/* Right: Recruiter Verdict & Psychology (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase text-[#51607A] tracking-wider">
                Simulated Screening Decision
              </span>
              <div className={`mt-1 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold ${verdict.color}`}>
                {verdict.status}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] space-y-2">
              <div className="font-sans text-xs font-bold text-[#17143F]">What Recruiter Noticed:</div>
              <p className="font-sans text-xs text-[#51607A] m-0 leading-relaxed">
                {verdict.summary}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#C2272D]/30 space-y-1">
              <div className="font-sans text-xs font-bold text-[#C2272D] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Immediate Red Flag:</span>
              </div>
              <p className="font-sans text-xs text-[#51607A] m-0 leading-relaxed">
                {verdict.redFlag}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E9E2FF] space-y-2 text-xs">
              <div className="font-semibold text-[#17143F]">Psychology Rule:</div>
              <p className="text-[#51607A] m-0 leading-relaxed">
                Recruiters do not read resumes left-to-right; they scan for job title alignment, primary stack keywords, and quantifiable scope within 6 seconds.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E9E2FF] bg-white flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-sans font-semibold cursor-pointer border-none transition-colors"
          >
            Done with Recruiter View
          </button>
        </div>

      </div>
    </div>
  );
}

export default RecruiterSimulationModal;
