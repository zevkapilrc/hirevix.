"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SavedJobRecord {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: string;
  salaryDisplay?: string;
  source: string;
  applicationUrl: string;
  companyLogo?: string | null;
  postedDateFormatted?: string;
  matchScore?: number;
  matchedSkills?: string[];
  missingSkills?: string[];
  savedAt: string;
  status:
    | "Saved"
    | "Applied"
    | "Assessment"
    | "Interview"
    | "Interviewing"
    | "Offer"
    | "Offered"
    | "Rejected"
    | "Withdrawn"
    | "Closed";
  appliedDate?: string;
  notes?: string;
}

interface SavedJobsState {
  savedJobs: Record<string, SavedJobRecord>;
  saveJob: (job: Partial<SavedJobRecord> & { id: string; title: string; company: string; location: string; applicationUrl: string }) => void;
  removeSavedJob: (jobId: string) => void;
  clearAllSavedJobs: () => void;
  updateJobStatus: (jobId: string, status: SavedJobRecord["status"]) => void;
  updateJobNotes: (jobId: string, notes: string) => void;
  isJobSaved: (jobId: string) => boolean;
}

export const useSavedJobsStore = create<SavedJobsState>()(
  persist(
    (set, get) => ({
      savedJobs: {},

      saveJob: (job) =>
        set((state) => ({
          savedJobs: {
            ...state.savedJobs,
            [job.id]: {
              id: job.id,
              title: job.title,
              company: job.company,
              location: job.location,
              workMode: job.workMode || "On-site",
              salaryDisplay: job.salaryDisplay || "Competitive",
              source: job.source || "Adzuna",
              applicationUrl: job.applicationUrl,
              companyLogo: job.companyLogo,
              postedDateFormatted: job.postedDateFormatted || "Recently",
              matchScore: job.matchScore,
              matchedSkills: job.matchedSkills || [],
              missingSkills: job.missingSkills || [],
              savedAt: job.savedAt || new Date().toISOString(),
              status: job.status || "Saved",
              notes: job.notes,
            },
          },
        })),

      removeSavedJob: (jobId) =>
        set((state) => {
          const next = { ...state.savedJobs };
          delete next[jobId];
          return { savedJobs: next };
        }),

      clearAllSavedJobs: () => set({ savedJobs: {} }),

      updateJobStatus: (jobId, status) =>
        set((state) => {
          const existing = state.savedJobs[jobId];
          if (!existing) return state;
          return {
            savedJobs: {
              ...state.savedJobs,
              [jobId]: { ...existing, status },
            },
          };
        }),

      updateJobNotes: (jobId, notes) =>
        set((state) => {
          const existing = state.savedJobs[jobId];
          if (!existing) return state;
          return {
            savedJobs: {
              ...state.savedJobs,
              [jobId]: { ...existing, notes },
            },
          };
        }),

      isJobSaved: (jobId) => Boolean(get().savedJobs[jobId]),
    }),
    {
      name: "hirevix-saved-jobs-store",
    }
  )
);
