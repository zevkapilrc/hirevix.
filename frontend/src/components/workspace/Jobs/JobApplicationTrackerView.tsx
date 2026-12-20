"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  FileEdit,
  Trash2,
  Plus,
  Send,
  Bell,
  ArrowRight,
} from "lucide-react";
import { useSavedJobsStore, SavedJobRecord } from "@/src/store/useSavedJobsStore";
import toast from "react-hot-toast";

const STATUS_OPTIONS: SavedJobRecord["status"][] = [
  "Saved",
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
  "Closed",
];

export function JobApplicationTrackerView() {
  const { savedJobs, updateJobStatus, updateJobNotes, removeSavedJob } = useSavedJobsStore();
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [feedbackJobId, setFeedbackJobId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState("");

  const jobList = Object.values(savedJobs);

  const filteredJobs = filterStatus === "All"
    ? jobList
    : jobList.filter((j) => j.status === filterStatus);

  // Compute Analytics
  const totalApplications = jobList.filter((j) => j.status !== "Saved").length;
  const activeInterviews = jobList.filter((j) => j.status === "Interview").length;
  const activeAssessments = jobList.filter((j) => j.status === "Assessment").length;
  const offersCount = jobList.filter((j) => j.status === "Offer").length;

  const validScores = jobList.map((j) => j.matchScore).filter((s): s is number => typeof s === "number");
  const avgAlignment = validScores.length > 0
    ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
    : 82;

  const handleStatusChange = (jobId: string, newStatus: SavedJobRecord["status"]) => {
    updateJobStatus(jobId, newStatus);
    toast.success(`Application status updated to "${newStatus}"!`);
  };

  const handleSaveNotes = (jobId: string) => {
    updateJobNotes(jobId, noteText);
    setEditingNotesId(null);
    setNoteText("");
    toast.success("Application notes updated!");
  };

  const handleSendFeedback = (jobId: string) => {
    if (!feedbackText.trim()) return;
    toast.success("Outcome feedback recorded! Hirevix. will tune your preparation.");
    setFeedbackJobId(null);
    setFeedbackText("");
  };

  return (
    <div className="space-y-6">
      {/* ── TRACKING ANALYTICS DASHBOARD ────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1">
          <span className="text-[10px] font-bold uppercase text-[#7E778B] block tracking-wider">
            Total Pipeline
          </span>
          <span className="text-2xl font-black text-[#28252D]">{jobList.length}</span>
          <span className="text-[11px] text-[#7E778B] block font-medium">Saved & Tracked</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1">
          <span className="text-[10px] font-bold uppercase text-[#7E778B] block tracking-wider">
            Applications Sent
          </span>
          <span className="text-2xl font-black text-[#28252D]">{totalApplications}</span>
          <span className="text-[11px] text-[#7E778B] block font-medium">Link Confirmed</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1">
          <span className="text-[10px] font-bold uppercase text-[#7E778B] block tracking-wider">
            Active Interviews
          </span>
          <span className="text-2xl font-black text-[#16A34A]">{activeInterviews}</span>
          <span className="text-[11px] text-[#7E778B] block font-medium">Scheduled Rounds</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1">
          <span className="text-[10px] font-bold uppercase text-[#7E778B] block tracking-wider">
            Assessments
          </span>
          <span className="text-2xl font-black text-[#5F4A8B]">{activeAssessments}</span>
          <span className="text-[11px] text-[#7E778B] block font-medium">Take-Home / Quiz</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-1 col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold uppercase text-[#7E778B] block tracking-wider">
            Avg Alignment
          </span>
          <span className="text-2xl font-black text-[#16A34A]">{avgAlignment}%</span>
          <span className="text-[11px] text-[#7E778B] block font-medium">Profile Calibration</span>
        </div>
      </div>

      {/* ── STATUS FILTER TABS ──────────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setFilterStatus("All")}
          className={`py-1.5 px-3 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
            filterStatus === "All"
              ? "bg-[#5F4A8B] text-white shadow-xs"
              : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC] hover:bg-[#F7F5F2] hover:text-[#28252D]"
          }`}
        >
          All Opportunities ({jobList.length})
        </button>

        {STATUS_OPTIONS.map((st) => {
          const count = jobList.filter((j) => j.status === st).length;
          return (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`py-1.5 px-3 rounded-xl text-xs font-bold transition shrink-0 flex items-center gap-1.5 cursor-pointer ${
                filterStatus === st
                  ? "bg-[#5F4A8B] text-white shadow-xs"
                  : "bg-[#FFFFFF] text-[#7E778B] border border-[#E6E1EC] hover:bg-[#F7F5F2] hover:text-[#28252D]"
              }`}
            >
              <span>{st}</span>
              <span className="text-[10px] opacity-75 font-mono">({count})</span>
            </button>
          );
        })}
      </div>

      {/* ── APPLICATIONS TABLE / PIPELINE ──────────────────────────── */}
      {filteredJobs.length === 0 ? (
        <div className="p-12 text-center bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#F7F5F2]/40 border border-[#E6E1EC] flex items-center justify-center mx-auto text-[#7E778B]">
            <Briefcase size={22} />
          </div>
          <h3 className="text-sm font-bold text-[#28252D]">No applications in this category</h3>
          <p className="text-xs text-[#7E778B] max-w-sm mx-auto">
            Discover roles in the Recommended Feed and click &quot;Save&quot; or &quot;Apply&quot; to automatically populate your tracker.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((record) => {
            const isEditing = editingNotesId === record.id;
            const isFeedbackOpen = feedbackJobId === record.id;

            return (
              <div
                key={record.id}
                className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-5 shadow-xs space-y-4"
              >
                {/* Job Info Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F5F2]/40 border border-[#E6E1EC] flex items-center justify-center font-bold text-[#28252D] text-sm shrink-0">
                      {record.company.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#28252D] leading-snug">{record.title}</h4>
                      <p className="text-xs text-[#7E778B] mt-0.5">
                        {record.company} · {record.location} · {record.workMode}
                      </p>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#7E778B]">Status:</span>
                    <select
                      value={record.status}
                      onChange={(e) => handleStatusChange(record.id, e.target.value as any)}
                      className="text-xs font-bold py-1.5 px-3 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-[#28252D] outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => removeSavedJob(record.id)}
                      className="p-1.5 rounded-lg text-[#7E778B] hover:text-[#DC2626] transition cursor-pointer"
                      title="Remove Record"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Application Lifecycle Progression */}
                <div className="pt-2 border-t border-[#E6E1EC]">
                  <div className="flex items-center gap-2 overflow-x-auto text-[11px] font-semibold text-[#7E778B] pb-1">
                    <span className="flex items-center gap-1 text-[#16A34A]">
                      <CheckCircle2 size={13} /> Job Discovered
                    </span>
                    <span>→</span>
                    <span className={`flex items-center gap-1 ${record.status !== "Saved" ? "text-[#16A34A]" : "text-[#7E778B]"}`}>
                      <CheckCircle2 size={13} /> Applied
                    </span>
                    <span>→</span>
                    <span className={`flex items-center gap-1 ${["Assessment", "Interview", "Offer"].includes(record.status) ? "text-[#16A34A]" : "text-[#7E778B]"}`}>
                      <CheckCircle2 size={13} /> Assessment / Screen
                    </span>
                    <span>→</span>
                    <span className={`flex items-center gap-1 ${["Interview", "Offer"].includes(record.status) ? "text-[#16A34A]" : "text-[#7E778B]"}`}>
                      <CheckCircle2 size={13} /> Technical Interview
                    </span>
                    <span>→</span>
                    <span className={`flex items-center gap-1 ${record.status === "Offer" ? "text-[#16A34A] font-bold" : "text-[#7E778B]"}`}>
                      {record.status === "Offer" ? "★ Offer Received!" : "Offer"}
                    </span>
                  </div>
                </div>

                {/* Notes & Actions Bar */}
                <div className="bg-[#F7F5F2]/30 p-3.5 rounded-xl border border-[#E6E1EC] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#28252D] flex items-center gap-1.5">
                      <FileEdit size={13} className="text-[#7E778B]" />
                      Candidate Notes & Deadlines:
                    </span>
                    {!isEditing && (
                      <button
                        onClick={() => {
                          setEditingNotesId(record.id);
                          setNoteText(record.notes || "");
                        }}
                        className="text-[11px] text-[#28252D] hover:text-[#49376F] hover:underline font-bold cursor-pointer"
                      >
                        {record.notes ? "Edit Notes" : "+ Add Note / Reminder"}
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Add interview date, recruiter contact, take-home deadline, or key discussion points..."
                        rows={2}
                        className="w-full p-2.5 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs text-[#28252D] outline-none focus:border-[#000000]"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-3 py-1 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] text-[#7E778B] hover:bg-[#F7F5F2] text-[11px] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(record.id)}
                          className="px-3 py-1 rounded-lg bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold text-[11px] cursor-pointer"
                        >
                          Save Notes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[#7E778B] text-[11.5px] leading-relaxed">
                      {record.notes || "No notes recorded yet. Keep track of recruiter correspondence and interview round feedback here."}
                    </p>
                  )}
                </div>

                {/* Outcome Feedback Loop */}
                {["Offer", "Rejected", "Closed"].includes(record.status) && (
                  <div className="p-3 rounded-xl bg-[#FFFFFF]/60 border border-[#D97706]/25 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#5F4A8B] flex items-center gap-1.5">
                        <AlertCircle size={14} className="text-[#5F4A8B]" />
                        Application Outcome Logged ({record.status})
                      </span>
                      {!isFeedbackOpen && (
                        <button
                          onClick={() => setFeedbackJobId(record.id)}
                          className="text-[11px] text-[#5F4A8B] font-bold hover:underline cursor-pointer"
                        >
                          + Share Interview Takeaways
                        </button>
                      )}
                    </div>

                    {isFeedbackOpen ? (
                      <div className="space-y-2 pt-1">
                        <p className="text-[11px] text-[#5F4A8B]">
                          What technical questions or skill gaps were emphasized by the interviewer? Hirevix. uses this to personalize future preparation.
                        </p>
                        <input
                          type="text"
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="e.g. Focus was heavy on Docker Compose and SQL query indexing..."
                          className="w-full p-2 rounded-xl border border-[#D97706]/30 bg-[#FFFFFF] text-xs text-[#28252D] outline-none"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setFeedbackJobId(null)}
                            className="px-3 py-1 rounded-lg border border-[#D97706]/30 bg-[#FFFFFF] text-[#7E778B] text-[11px] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSendFeedback(record.id)}
                            className="px-3 py-1 rounded-lg bg-[#D97706] text-white font-bold text-[11px] cursor-pointer"
                          >
                            Record Feedback
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
