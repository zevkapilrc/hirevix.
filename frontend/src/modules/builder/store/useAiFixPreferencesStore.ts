"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AiFixTone = "professional" | "concise" | "achievement" | "executive";
export type AiFixExperienceLevel = "fresher" | "experienced";

export interface AiFixLearnedHistory {
  acceptedCount: number;
  rejectedCount: number;
  editedCount: number;
  preferredLength: "short" | "medium";
  preferredVerbs: string[];
}

interface AiFixPreferencesState {
  targetRole: string;
  experienceLevel: AiFixExperienceLevel;
  tone: AiFixTone;
  learned: AiFixLearnedHistory;
  setTargetRole: (role: string) => void;
  setExperienceLevel: (level: AiFixExperienceLevel) => void;
  setTone: (tone: AiFixTone) => void;
  recordDecision: (action: "accept" | "reject" | "edit", finalText?: string) => void;
  resetLearned: () => void;
}

const DEFAULT_LEARNED: AiFixLearnedHistory = {
  acceptedCount: 0,
  rejectedCount: 0,
  editedCount: 0,
  preferredLength: "medium",
  preferredVerbs: [],
};

export const useAiFixPreferencesStore = create<AiFixPreferencesState>()(
  persist(
    (set) => ({
      targetRole: "",
      experienceLevel: "experienced",
      tone: "professional",
      learned: DEFAULT_LEARNED,

      setTargetRole: (targetRole) => set({ targetRole }),
      setExperienceLevel: (experienceLevel) => set({ experienceLevel }),
      setTone: (tone) => set({ tone }),

      recordDecision: (action, finalText) =>
        set((state) => {
          const next = { ...state.learned };
          if (action === "accept") next.acceptedCount += 1;
          if (action === "reject") next.rejectedCount += 1;
          if (action === "edit") next.editedCount += 1;

          if (finalText && (action === "accept" || action === "edit")) {
            const words = finalText.trim().split(/\s+/);
            if (words.length > 0) {
              next.preferredLength = words.length <= 16 ? "short" : "medium";
              const firstVerb = words[0].replace(/[^a-zA-Z]/g, "");
              if (firstVerb.length >= 4 && !next.preferredVerbs.includes(firstVerb)) {
                next.preferredVerbs = [firstVerb, ...next.preferredVerbs].slice(0, 6);
              }
            }
          }
          return { learned: next };
        }),

      resetLearned: () =>
        set({
          targetRole: "",
          experienceLevel: "experienced",
          tone: "professional",
          learned: DEFAULT_LEARNED,
        }),
    }),
    {
      name: "hirevix-ai-fix-preferences",
    }
  )
);
