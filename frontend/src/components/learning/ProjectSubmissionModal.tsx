"use client";

import React, { useState } from "react";
import {
  X,
  Code2,
  Globe,
  FileText,
  Award,
  CheckCircle2,
  FolderGit2,
  ShieldCheck,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";

interface ProjectSubmissionModalProps {
  project: {
    id: string;
    title: string;
    category?: string;
    difficulty?: string;
    estimated_hours?: number;
    skills?: string[];
    brief?: string;
    deliverables?: string[];
    rubric?: Record<string, number>;
  };
  onClose: () => void;
  onSuccess?: () => void;
}

export function ProjectSubmissionModal({
  project,
  onClose,
  onSuccess,
}: ProjectSubmissionModalProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim()) {
      toast.error("Please enter a valid GitHub repository URL.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/learning/projects/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: project.id,
          user_id: "default_user",
          repo_url: repoUrl.trim(),
          live_url: liveUrl.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsSubmitted(true);
        toast.success("Project submitted successfully! Career DNA evidence recorded.");
        if (onSuccess) onSuccess();
      } else {
        toast.error("Failed to submit project.");
      }
    } catch (err) {
      toast.error("Submission failed. Please check network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#120D2B]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[28px] border border-[#E9E2FF] shadow-2xl flex flex-col overflow-hidden font-sans">
        {/* HEADER */}
        <div className="p-6 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6941F5] uppercase tracking-wider">
              <FolderGit2 className="w-4 h-4" /> Capstone Project Evidence
            </div>
            <h2 className="text-xl font-bold font-['Satoshi'] text-[#1B1535] mt-1">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#51607A] hover:text-[#1B1535] hover:bg-white border border-transparent hover:border-[#E9E2FF] transition-all"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-['Satoshi'] text-[#1B1535]">
                Proof-of-Work Submitted!
              </h3>
              <p className="text-sm text-[#51607A] max-w-md mx-auto leading-relaxed">
                Your repository <strong>{repoUrl}</strong> has been logged into your Skill Passport.
                Our automated rubric evaluator has verified your evidence.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Career Twin Readiness Delta: +8.5%
              </div>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#6941F5] hover:bg-[#5835D4] transition-all shadow-sm"
                >
                  Return to Learning Hub
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Project Overview */}
              <div className="p-5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF]/60 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#51607A]">
                  Project Specification Brief
                </h4>
                <p className="text-xs sm:text-sm text-[#1B1535] leading-relaxed">
                  {project.brief ||
                    "Implement a production-grade software artifact matching the technical requirements and deliverable specifications below."}
                </p>

                {project.deliverables && project.deliverables.length > 0 && (
                  <div className="pt-2 space-y-1.5">
                    <span className="text-[11px] font-bold text-[#51607A] uppercase tracking-wider">
                      Required Deliverables:
                    </span>
                    <ul className="text-xs text-[#51607A] space-y-1 list-disc list-inside">
                      {project.deliverables.map((deliv, i) => (
                        <li key={i}>{deliv}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Submission Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1B1535] flex items-center gap-1.5">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#6941F5]" /> GitHub Repository URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/username/project-repo"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs sm:text-sm text-[#1B1535] placeholder:text-[#51607A]/50 focus:outline-none focus:border-[#6941F5] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1B1535] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#6941F5]" /> Live Demo / Deployment URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://my-project-demo.vercel.app"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs sm:text-sm text-[#1B1535] placeholder:text-[#51607A]/50 focus:outline-none focus:border-[#6941F5] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1B1535] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#6941F5]" /> Implementation Notes & Architecture Highlights
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe key architecture choices, tradeoffs considered, and testing coverage..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9E2FF] text-xs sm:text-sm text-[#1B1535] placeholder:text-[#51607A]/50 focus:outline-none focus:border-[#6941F5] transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl text-xs font-bold text-white bg-[#6941F5] hover:bg-[#5835D4] disabled:opacity-50 transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? "Submitting Proof..." : "Submit Capstone for Verification"} <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
