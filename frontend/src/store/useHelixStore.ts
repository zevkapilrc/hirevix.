"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  chatbotService,
  ActionLink,
  ProposedChange,
  ToolSuggestion,
  HelixUsageInfo,
  HelixConversationSummary,
} from "@/src/lib/services/chatbotService";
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
  tool_suggestion?: ToolSuggestion | null;
  tool_result?: Record<string, any> | null;
  limitations?: string[];
  applied?: boolean;
  isStreaming?: boolean;
}

interface HelixStoreState {
  isOpen: boolean;
  isExpanded: boolean;
  isLoading: boolean;
  input: string;
  messages: HelixMessage[];
  conversationId: string | null;
  conversations: HelixConversationSummary[];
  usage: HelixUsageInfo | null;
  activeIntent?: string;
  error?: string | null;

  openHelix: (initialPrompt?: string) => void;
  closeHelix: () => void;
  toggleHelix: () => void;
  setExpanded: (expanded: boolean) => void;
  setInput: (input: string) => void;
  sendMessage: (textToSend?: string, currentPage?: string) => Promise<void>;
  applyProposedChange: (messageId: string) => void;
  dismissProposedChange: (messageId: string) => void;
  executeToolAction: (messageId: string, tool: ToolSuggestion) => Promise<void>;
  loadConversationsList: () => Promise<void>;
  switchConversation: (conversationId: string) => Promise<void>;
  deleteConversationById: (conversationId: string) => Promise<void>;
  newConversation: () => void;
  clearConversation: () => void;
  refreshUsage: () => Promise<void>;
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
    "Hello! I'm **Helix**, your grounded AI Career Copilot across Hirevix. Ask me to explain your ATS scan, rewrite resume bullets cleanly, match job descriptions, draft cover letters, or launch a 1-on-1 mock interview.",
  timestamp: new Date().toISOString(),
  intent: "general",
  confidence: 1.0,
  action_links: [
    { label: "Resume Builder", href: "/resume/builder", icon: "file-text" },
    { label: "ATS Pipeline", href: "/resume/analyze/pipeline", icon: "target" },
    { label: "Job Matches", href: "/job-matches", icon: "search" },
    { label: "Interview Arena", href: "/interview", icon: "mic" },
  ],
  suggested_followups: [
    "Explain my current ATS score and keyword gaps",
    "Strengthen my latest resume bullet honestly",
    "Prepare me for a 1-on-1 interview for my target role",
  ],
  evidence: {
    facts: [
      "Hirevix Grounded Intelligence Engine connected",
      "Real-time ATS & Interview Studio context synchronized",
    ],
    inferences: ["Ready to analyze profile gaps and execute confirmed edits."],
    recommendations: ["Upload or open a resume for section-level recommendations."],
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
      conversationId: null,
      conversations: [],
      usage: null,
      activeIntent: undefined,
      error: null,

      openHelix: (initialPrompt?: string) => {
        set({ isOpen: true });
        get().refreshUsage();
        get().loadConversationsList();
        if (initialPrompt && initialPrompt.trim()) {
          set({ input: initialPrompt });
          get().sendMessage(initialPrompt);
        }
      },

      closeHelix: () => set({ isOpen: false }),
      toggleHelix: () => {
        const nextOpen = !get().isOpen;
        set({ isOpen: nextOpen });
        if (nextOpen) {
          get().refreshUsage();
          get().loadConversationsList();
        }
      },
      setExpanded: (expanded: boolean) => set({ isExpanded: expanded }),
      setInput: (input: string) => set({ input }),

      refreshUsage: async () => {
        const usage = await chatbotService.getUsage();
        if (usage) set({ usage });
      },

      loadConversationsList: async () => {
        const list = await chatbotService.listConversations();
        if (list.length > 0) set({ conversations: list });
      },

      switchConversation: async (conversationId: string) => {
        set({ isLoading: true, error: null });
        const data = await chatbotService.loadConversation(conversationId);
        if (data) {
          set({
            conversationId: data.id,
            messages: data.messages.length > 0 ? data.messages : [INITIAL_GREETING],
            isLoading: false,
          });
        } else {
          set({ isLoading: false, error: "Could not load conversation." });
        }
      },

      deleteConversationById: async (conversationId: string) => {
        const ok = await chatbotService.deleteConversation(conversationId);
        if (ok) {
          const remaining = get().conversations.filter((c) => c.id !== conversationId);
          set({
            conversations: remaining,
            ...(get().conversationId === conversationId
              ? { conversationId: null, messages: [INITIAL_GREETING] }
              : {}),
          });
        }
      },

      newConversation: () => {
        set({
          conversationId: null,
          messages: [INITIAL_GREETING],
          activeIntent: undefined,
          error: null,
        });
      },

      clearConversation: () => {
        get().newConversation();
      },

      getCareerContextSummary: () => {
        try {
          const profile = useCareerProfileStore.getState().profile;
          const candidate = (profile as any)?.candidateIntelligence;
          const templateResume = useTemplateEngineStore.getState().resumeData;

          const rawRole =
            profile?.targetRoles?.[0] ||
            templateResume?.personalInfo?.professionalTitle ||
            (profile as any)?.academicDomain ||
            "Software Engineer";

          const targetRole =
            rawRole.trim().toLowerCase() === "candidate" ? "Software Engineer" : rawRole;

          let atsScore = profile?.atsScore ?? 84;
          const readiness = profile?.careerReadiness ?? 82;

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
            verifiedSkillsCount: 0,
            missingSkillsCount: 0,
            hasResume: false,
          };
        }
      },

      sendMessage: async (textToSend?: string, currentPage?: string) => {
        const text = (textToSend || get().input).trim();
        if (!text || get().isLoading) return;

        const assistantMsgId = `assistant-${Date.now()}`;
        const userMsg: HelixMessage = {
          id: `user-${Date.now()}`,
          role: "user",
          content: text,
          timestamp: new Date().toISOString(),
        };
        const streamingPlaceholder: HelixMessage = {
          id: assistantMsgId,
          role: "assistant",
          content: "",
          timestamp: new Date().toISOString(),
          isStreaming: true,
        };

        const priorHistory = get()
          .messages.slice(-6)
          .map((m) => ({ role: m.role, content: m.content }));

        set((state) => ({
          input: "",
          isLoading: true,
          error: null,
          messages: [...state.messages, userMsg, streamingPlaceholder],
        }));

        try {
          const profile = useCareerProfileStore.getState().profile;
          const savedJobs = useSavedJobsStore.getState().savedJobs;
          const templateResume = useTemplateEngineStore.getState().resumeData;

          let atsReport: any = undefined;
          let analyzedScore = profile?.atsScore;
          if (typeof window !== "undefined") {
            try {
              const raw = localStorage.getItem("hirevix_analyzed_resume_data");
              if (raw) {
                const parsed = JSON.parse(raw);
                atsReport = parsed;
                if (parsed.overallScore) analyzedScore = parsed.overallScore;
              }
            } catch {}
          }

          const savedJobsList = Object.values(savedJobs)
            .slice(0, 3)
            .map((j) => ({
              title: j.title,
              company: j.company,
              status: j.status,
            }));

          const contextPayload = {
            current_page:
              currentPage || (typeof window !== "undefined" ? window.location.pathname : "/"),
            target_role:
              profile?.targetRoles?.[0] || templateResume?.personalInfo?.professionalTitle,
            readiness_score: profile?.careerReadiness,
            ats_score: analyzedScore,
            missing_skills: profile?.missingSkills,
            verified_skills: templateResume?.skills?.technical,
            saved_jobs: savedJobsList,
            ats_report: atsReport
              ? { overallScore: atsReport.overallScore, checksCount: atsReport.checks28?.length }
              : undefined,
            resume_data: {
              personalInfo: templateResume?.personalInfo,
              summary: templateResume?.summary,
              skills: templateResume?.skills,
              experience: (templateResume?.experience || []).slice(0, 3).map((e) => ({
                title: e.position,
                company: e.company,
                bullets: (e.achievements || []).slice(0, 3),
              })),
            },
          };

          const response = await chatbotService.streamMessage(
            text,
            contextPayload,
            get().conversationId,
            priorHistory,
            (partialText) => {
              set((state) => ({
                messages: state.messages.map((m) =>
                  m.id === assistantMsgId ? { ...m, content: partialText } : m
                ),
              }));
            }
          );

          set((state) => ({
            messages: state.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: response.reply,
                    intent: response.intent,
                    confidence: response.confidence,
                    action_links: response.action_links,
                    suggested_followups: response.suggested_followups,
                    evidence: response.evidence,
                    proposed_change: response.proposed_change,
                    tool_suggestion: response.tool_suggestion,
                    limitations: response.limitations,
                    applied: false,
                    isStreaming: false,
                  }
                : m
            ),
            activeIntent: response.intent,
            conversationId: response.conversation_id ?? state.conversationId,
            usage: response.usage ?? state.usage,
            isLoading: false,
          }));
          get().loadConversationsList();
        } catch (err: any) {
          set((state) => ({
            messages: state.messages.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content:
                      "I encountered an issue reaching the AI provider gateway. Please retry shortly or review your verified profile context directly in the workspace.",
                    isStreaming: false,
                  }
                : m
            ),
            isLoading: false,
            error: err?.message || "Failed to communicate with Helix AI.",
          }));
        }
      },

      executeToolAction: async (messageId: string, tool: ToolSuggestion) => {
        try {
          const res = await chatbotService.executeTool({
            tool_name: tool.tool_name,
            arguments: tool.arguments || {},
            confirmed: true,
            conversation_id: get().conversationId,
          });
          set((state) => ({
            messages: state.messages.map((m) =>
              m.id === messageId ? { ...m, tool_result: res, applied: true } : m
            ),
          }));
        } catch (err: any) {
          set({ error: err?.message || "Tool execution failed." });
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
            if (!updated && currentExp.length > 0 && currentExp[0].achievements?.length) {
              const achievements = [...currentExp[0].achievements];
              achievements[0] = change.proposedText;
              currentExp[0] = { ...currentExp[0], achievements };
              updated = true;
            }
            if (updated) store.updateExperience(currentExp);
          } else if (change.type === "summary_update" && change.proposedText) {
            store.updateSummary(change.proposedText);
          } else if (change.type === "skill_add" && change.proposedText) {
            const currentTech = [...(store.resumeData.skills?.technical || [])];
            if (!currentTech.includes(change.proposedText)) {
              currentTech.push(change.proposedText);
              store.updateSkills({ technical: currentTech });
            }
          }

          chatbotService
            .executeTool({
              tool_name:
                change.type === "summary_update"
                  ? "update_resume_summary"
                  : change.type === "skill_add"
                  ? "add_resume_skill"
                  : "apply_resume_bullet",
              arguments:
                change.type === "summary_update"
                  ? { proposed_summary: change.proposedText || "" }
                  : change.type === "skill_add"
                  ? { skill_name: change.proposedText || "" }
                  : {
                      original_text: change.originalText || "",
                      proposed_text: change.proposedText || "",
                    },
              confirmed: true,
              conversation_id: get().conversationId,
            })
            .catch(() => {});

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
    }),
    {
      name: "hirevix_helix_copilot_store_v6",
      partialize: (state) => ({
        messages: state.messages.slice(-20),
        conversationId: state.conversationId,
        isExpanded: state.isExpanded,
      }),
    }
  )
);
