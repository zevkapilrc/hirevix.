"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { chatbotService, ActionLink, ProposedChange } from "@/src/lib/services/chatbotService";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

export interface HelixEvidence {
  facts: string[];
  inferences: string[];
  recommendations: string[];
}

export interface HelixMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  intent?: string;
  confidence?: number;
  action_links?: ActionLink[];
  suggested_followups?: string[];
  evidence?: HelixEvidence;
  proposed_change?: ProposedChange | null;
  applied?: boolean;
}

interface HelixStoreState {
  isOpen: boolean;
  isExpanded: boolean;
  isLoading: boolean;
  input: string;
  messages: HelixMessage[];
  activeIntent?: string;
  error?: string | null;

  // Actions
  openHelix: (initialPrompt?: string) => void;
  closeHelix: () => void;
  toggleHelix: () => void;
  setExpanded: (expanded: boolean) => void;
  setInput: (input: string) => void;
  sendMessage: (textToSend?: string) => Promise<void>;
  applyProposedChange: (messageId: string) => void;
  dismissProposedChange: (messageId: string) => void;
  clearConversation: () => void;
  getCareerContextSummary: () => {
    targetRole: string;
    readiness: number;
    atsScore: number;
    verifiedSkillsCount: number;
    missingSkillsCount: number;
    hasResume: boolean;
  };
}

const INITIAL_GREETING: HelixMessage = {
  id: "greeting-0",
  role: "assistant",
  content:
    "Hello! I'm **Helix**, your AI Career Copilot. I'm connected to your verified career profile, resume intelligence, target jobs, and interview arena.\n\nAsk me how your resume matches target roles, identify skill gaps, strengthen bullet points, or plan your next career milestone.",
  timestamp: new Date().toISOString(),
  intent: "general",
  confidence: 1.0,
  action_links: [
    { label: "Resume Builder", href: "/resume/builder", icon: "file-text" },
    { label: "ATS Scanner", href: "/resume/analyze/pipeline", icon: "target" },
    { label: "High-Match Jobs", href: "/job-matches", icon: "search" },
    { label: "Interview Arena", href: "/interview", icon: "mic" },
  ],
  suggested_followups: [
    "How well does my resume match my target role?",
    "Which resume improvements should I prioritize?",
    "What are my critical skill gaps and how do I close them?",
    "Prepare practice interview questions for my target role",
  ],
  evidence: {
    facts: [
      "Hyrevix Career Intelligence engine connected",
      "Real-time ATS parsing and scoring synchronized",
    ],
    inferences: [
      "Ready to analyze career readiness and job-fit benchmarks",
    ],
    recommendations: [
      "Upload or verify your resume for targeted bullet diagnostics",
    ],
  },
};

export const useHelixStore = create<HelixStoreState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      isExpanded: false,
      isLoading: false,
      input: "",
      messages: [INITIAL_GREETING],
      activeIntent: undefined,
      error: null,

      openHelix: (initialPrompt?: string) => {
        set({ isOpen: true });
        if (initialPrompt && initialPrompt.trim()) {
          set({ input: initialPrompt });
          get().sendMessage(initialPrompt);
        }
      },

      closeHelix: () => set({ isOpen: false }),

      toggleHelix: () => set((state) => ({ isOpen: !state.isOpen })),

      setExpanded: (expanded: boolean) => set({ isExpanded: expanded }),

      setInput: (input: string) => set({ input }),

      getCareerContextSummary: () => {
        try {
          const profile = useCareerProfileStore.getState().profile;
          const candidate = (profile as any)?.candidateIntelligence;
          const templateResume = useTemplateEngineStore.getState().resumeData;

          let targetRole =
            profile?.targetRoles?.[0] ||
            templateResume?.personalInfo?.professionalTitle ||
            (profile as any)?.academicDomain ||
            "Software Engineer";

          let atsScore = profile?.atsScore ?? 84;
          let readiness = profile?.careerReadiness ?? 82;

          // Check localStorage for analyzed resume data if present
          if (typeof window !== "undefined") {
            try {
              const raw = localStorage.getItem("hirevix_analyzed_resume_data");
              if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed.overallScore) atsScore = parsed.overallScore;
              }
            } catch {}
          }

          const candidateTech = candidate?.skills?.technical || [];
          const templateTech = templateResume?.skills?.technical || [];
          const verifiedSkills = candidateTech.concat(templateTech);
          const missingSkills = profile?.missingSkills || [];

          return {
            targetRole,
            readiness,
            atsScore,
            verifiedSkillsCount: Array.from(new Set(verifiedSkills)).length,
            missingSkillsCount: missingSkills.length,
            hasResume: Boolean(
              templateResume?.experience?.length || templateResume?.skills?.technical?.length
            ),
          };
        } catch {
          return {
            targetRole: "Software Engineer",
            readiness: 80,
            atsScore: 82,
            verifiedSkillsCount: 5,
            missingSkillsCount: 2,
            hasResume: false,
          };
        }
      },

      sendMessage: async (textToSend?: string) => {
        const text = (textToSend || get().input).trim();
        if (!text || get().isLoading) return;

        // Clear input field
        set({ input: "", isLoading: true, error: null });

        // Add user message
        const userMsg: HelixMessage = {
          id: `user-${Date.now()}`,
          role: "user",
          content: text,
          timestamp: new Date().toISOString(),
        };

        set((state) => ({ messages: [...state.messages, userMsg] }));

        try {
          // Assemble compact career context from live stores
          const profile = useCareerProfileStore.getState().profile;
          const savedJobs = useSavedJobsStore.getState().savedJobs;
          const templateResume = useTemplateEngineStore.getState().resumeData;

          const savedJobsList = Object.values(savedJobs).slice(0, 3).map((j) => ({
            title: j.title,
            company: j.company,
            status: j.status,
          }));

          const contextPayload = {
            target_role:
              profile?.targetRoles?.[0] || templateResume?.personalInfo?.professionalTitle,
            readiness_score: profile?.careerReadiness,
            ats_score: profile?.atsScore,
            missing_skills: profile?.missingSkills,
            verified_skills: templateResume?.skills?.technical,
            saved_jobs: savedJobsList,
            resume_data: {
              personalInfo: templateResume?.personalInfo,
              summary: templateResume?.summary,
              experience: (templateResume?.experience || []).slice(0, 2).map((e) => ({
                title: e.position,
                company: e.company,
                bullets: (e.achievements || []).slice(0, 2),
              })),
            },
          };

          const response = await chatbotService.sendMessage(text, contextPayload);

          const assistantMsg: HelixMessage = {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: response.reply,
            timestamp: new Date().toISOString(),
            intent: response.intent,
            confidence: response.confidence,
            action_links: response.action_links,
            suggested_followups: response.suggested_followups,
            evidence: response.evidence,
            proposed_change: response.proposed_change,
            applied: false,
          };

          set((state) => ({
            messages: [...state.messages, assistantMsg],
            activeIntent: response.intent,
            isLoading: false,
          }));
        } catch (err: any) {
          console.warn("[HelixStore] Message failed:", err);
          const fallbackMsg: HelixMessage = {
            id: `assistant-fallback-${Date.now()}`,
            role: "assistant",
            content:
              "I encountered a temporary connection issue reaching the AI Gateway. However, I can still assist you with our deterministic career intelligence. What specific challenge would you like to review?",
            timestamp: new Date().toISOString(),
            intent: "general",
            action_links: [
              { label: "Resume Builder", href: "/resume/builder", icon: "file-text" },
              { label: "ATS Scanner", href: "/resume/analyze/pipeline", icon: "target" },
            ],
            suggested_followups: [
              "Review my resume formatting",
              "Check missing skills for target role",
            ],
          };

          set((state) => ({
            messages: [...state.messages, fallbackMsg],
            isLoading: false,
            error: err?.message || "Failed to communicate with Helix AI.",
          }));
        }
      },

      applyProposedChange: (messageId: string) => {
        const msg = get().messages.find((m) => m.id === messageId);
        if (!msg || !msg.proposed_change || msg.applied) return;

        const change = msg.proposed_change;

        try {
          const store = useTemplateEngineStore.getState();

          if (change.type === "bullet_improve" && change.proposedText) {
            const currentExp = [...(store.resumeData.experience || [])];

            let updated = false;
            for (let i = 0; i < currentExp.length; i++) {
              const achievements = [...(currentExp[i].achievements || [])];
              const bulletIndex = achievements.findIndex(
                (b) => change.originalText && b.trim() === change.originalText.trim()
              );

              if (bulletIndex !== -1) {
                achievements[bulletIndex] = change.proposedText;
                currentExp[i] = { ...currentExp[i], achievements };
                updated = true;
                break;
              }
            }

            // Fallback: update first achievement if no exact match
            if (!updated && currentExp.length > 0 && currentExp[0].achievements?.length) {
              const achievements = [...currentExp[0].achievements];
              achievements[0] = change.proposedText;
              currentExp[0] = { ...currentExp[0], achievements };
              updated = true;
            }

            if (updated) {
              store.updateExperience(currentExp);
            }
          } else if (change.type === "summary_update" && change.proposedText) {
            store.updateSummary(change.proposedText);
          } else if (change.type === "skill_add" && change.proposedText) {
            const currentTech = [...(store.resumeData.skills?.technical || [])];
            if (!currentTech.includes(change.proposedText)) {
              currentTech.push(change.proposedText);
              store.updateSkills({ technical: currentTech });
            }
          }

          // Mark message as applied
          set((state) => ({
            messages: state.messages.map((m) =>
              m.id === messageId ? { ...m, applied: true } : m
            ),
          }));
        } catch (err) {
          console.error("Failed to apply proposed change:", err);
        }
      },

      dismissProposedChange: (messageId: string) => {
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === messageId
              ? {
                  ...m,
                  proposed_change: m.proposed_change
                    ? { ...m.proposed_change, dismissed: true }
                    : null,
                }
              : m
          ),
        }));
      },

      clearConversation: () => {
        set({
          messages: [INITIAL_GREETING],
          activeIntent: undefined,
          error: null,
        });
      },
    }),
    {
      name: "hirevix_helix_copilot_store_v5",
      partialize: (state) => ({
        messages: state.messages.slice(-20),
        isExpanded: state.isExpanded,
      }),
    }
  )
);
