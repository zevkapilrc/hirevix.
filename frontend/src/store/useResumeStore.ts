import { create } from "zustand";
import { ResumeData } from "@/src/types/resume";

interface ResumeState {
  resume: ResumeData | null;
  file: File | null;
  scanState: "idle" | "uploading" | "scanning" | "done" | "error";
  uploadProgress: number;
  error: string | null;

  setFile: (file: File | null) => void;
  setScanState: (state: ResumeState["scanState"]) => void;
  setUploadProgress: (progress: number) => void;
  setResume: (resume: ResumeData | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  resume: null,
  file: null,
  scanState: "idle",
  uploadProgress: 0,
  error: null,

  setFile: (file) => set({ file }),
  setScanState: (scanState) => set({ scanState }),
  setUploadProgress: (uploadProgress) => set({ uploadProgress }),
  setResume: (resume) => set({ resume }),
  setError: (error) => set({ error, scanState: "error" }),

  reset: () =>
    set({
      resume: null,
      file: null,
      scanState: "idle",
      uploadProgress: 0,
      error: null,
    }),
}));
