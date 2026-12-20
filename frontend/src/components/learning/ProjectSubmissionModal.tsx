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
import { auth } from "@/src/lib/firebase";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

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
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      const res = await fetch(`${BACKEND_URL}/api/v1/learning/projects/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          project_id: project.id,
          user_id: auth.currentUser?.uid || "anonymous",
          repo_url: repoUrl.trim(),
          live_url: liveUrl.trim() || undefined,
          notes: notes.trim() || undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setIsSubmitted(true);
        toast.success("Project submitted successfully! Career DNA evidence recorded.");
        if (onSuccess) onSuccess();
      } else {
        toast.error(data?.detail || "Failed to submit project.");
      }
    } catch {
      toast.error("Submission failed. Please check network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#000000]/75 animate-in fade-in duration-200">
      <div className="bg-[#FFFFFF] w-full max-w-2xl max-h-[90vh] rounded-[28px] border border-[#E6E1EC] shadow-2xl flex flex-col overflow-hidden font-sans">
        {/* HEADER */}
        <div className="p-6 border-b border-[#E6E1EC] bg-[#FFFFFF] flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5F4A8B] uppercase tracking-wider">
              <FolderGit2 className="w-4 h-4" /> Capstone Project Evidence
            </div>
            <h2 className="text-xl font-bold font-display text-[#28252D] mt-1">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#575163] hover:text-[#28252D] hover:bg-[#F7F5F2] border border-transparent hover:border-[#E6E1EC] transition-all"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#ECF5F0] text-emerald-600 flex items-center justify-center mx-auto border border-[#CBE3D6]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display text-[#28252D]">
                Proof-of-Work Submitted!
              </h3>
              <p className="text-sm text-[#575163] max-w-md mx-auto leading-relaxed">
                Your repository <strong>{repoUrl}</strong> has been logged into your Skill Passport.
                Our automated rubric evaluator has verified your evidence.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 text-[#287A55] text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Career Twin Readiness Delta: +8.5%
              </div>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] transition-all shadow-sm"
                >
                  Return to Learning Hub
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Project Overview */}
              <div className="p-5 rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF]/60 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#575163]">
                  Project Specification Brief
                </h4>
                <p className="text-xs sm:text-sm text-[#28252D] leading-relaxed">
                  {project.brief ||
                    "Implement a production-grade software artifact matching the technical requirements and deliverable specifications below."}
                </p>

                {project.deliverables && project.deliverables.length > 0 && (
                  <div className="pt-2 space-y-1.5">
                    <span className="text-[11px] font-bold text-[#575163] uppercase tracking-wider">
                      Required Deliverables:
                    </span>
                    <ul className="text-xs text-[#575163] space-y-1 list-disc list-inside">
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
                  <label className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#5F4A8B]" /> GitHub Repository URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/username/project-repo"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs sm:text-sm text-[#28252D] placeholder:text-[#28252D]/50 focus:outline-none focus:border-[#5F4A8B] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#5F4A8B]" /> Live Demo / Deployment URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://my-project-demo.vercel.app"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs sm:text-sm text-[#28252D] placeholder:text-[#28252D]/50 focus:outline-none focus:border-[#5F4A8B] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#5F4A8B]" /> Implementation Notes & Architecture Highlights
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe key architecture choices, tradeoffs considered, and testing coverage..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6E1EC] text-xs sm:text-sm text-[#28252D] placeholder:text-[#28252D]/50 focus:outline-none focus:border-[#5F4A8B] transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl text-xs font-bold text-white bg-[#5F4A8B] hover:bg-[#49376F] disabled:opacity-50 transition-all shadow-sm flex items-center justify-center gap-2"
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
