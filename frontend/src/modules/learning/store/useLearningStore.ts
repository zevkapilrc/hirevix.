import { create } from "zustand";
import { persist } from "zustand/middleware";
import { StudyPlan, ProjectBrief, LearningResource } from "../types";
import { careerOsClient, type CareerOSLearningState } from "@/src/lib/services/careerOsClient";

function syncLearningStateToBackend(state: {
  activePathId: string;
  roadmapStatus: "active" | "paused" | "completed";
  enrolledPathIds: string[];
  enrolledCourseIds: string[];
  completedModuleIds: string[];
  completedLessonIds: string[];
  completedProjectIds: string[];
  savedResourceIds: string[];
  customGoals: Array<{ id: string; title: string; skill?: string; target_date?: string; completed: boolean }>;
  weeklyHoursTarget: number;
  loggedHours: number;
}) {
  if (typeof window === "undefined") return;
  careerOsClient
    .updateLearningState({
      active_path_id: state.activePathId,
      status: state.roadmapStatus,
      enrolled_path_ids: state.enrolledPathIds,
      enrolled_course_ids: state.enrolledCourseIds,
      completed_module_ids: state.completedModuleIds,
      completed_lesson_ids: state.completedLessonIds,
      completed_project_ids: state.completedProjectIds,
      saved_resource_ids: state.savedResourceIds,
      custom_goals: state.customGoals,
      weekly_hours_target: state.weeklyHoursTarget,
      logged_hours: state.loggedHours,
    })
    .catch(() => {});
}

interface LearningStoreState {
  activePathId: string;
  roadmapStatus: "active" | "paused" | "completed";
  enrolledPathIds: string[];
  enrolledCourseIds: string[];
  completedModuleIds: string[];
  completedLessonIds: string[];
  completedProjectIds: string[];
  savedResourceIds: string[];
  customGoals: Array<{ id: string; title: string; skill?: string; target_date?: string; completed: boolean }>;
  weeklyHoursTarget: number;
  loggedHours: number;
  studyPlan: StudyPlan | null;

  // Active Modals & Player
  activeSkillModal: string | null;
  activeProjectModal: ProjectBrief | null;
  activeResourceModal: LearningResource | null;
  activePlayerCourse: LearningResource | null;
  activeQuizModal: any | null;
  activeProjectSubmissionModal: any | null;
  isAIAssistantOpen: boolean;

  // Actions
  hydrateFromBackend: (remote?: CareerOSLearningState | null) => void;
  setActivePathId: (pathId: string) => void;
  setRoadmapStatus: (status: "active" | "paused" | "completed") => void;
  logLearningHours: (deltaHours: number) => void;
  addCustomGoal: (title: string, skill?: string) => void;
  toggleCustomGoal: (goalId: string) => void;
  enrollInPath: (pathId: string) => void;
  enrollInCourse: (courseId: string) => void;
  toggleCompleteModule: (moduleId: string) => void;
  toggleCompleteLesson: (lessonId: string) => void;
  toggleCompleteProject: (projectId: string) => void;
  toggleSaveResource: (resourceId: string) => void;
  isResourceSaved: (resourceId: string) => boolean;
  saveStudyPlan: (plan: StudyPlan) => void;

  openSkillModal: (skill: string) => void;
  closeSkillModal: () => void;
  openProjectModal: (project: ProjectBrief) => void;
  closeProjectModal: () => void;
  openResourceModal: (resource: LearningResource) => void;
  closeResourceModal: () => void;
  openPlayer: (course: LearningResource) => void;
  closePlayer: () => void;
  openQuizModal: (quiz: any) => void;
  closeQuizModal: () => void;
  openProjectSubmissionModal: (project: any) => void;
  closeProjectSubmissionModal: () => void;
  setAIAssistantOpen: (isOpen: boolean) => void;
}

export const useLearningStore = create<LearningStoreState>()(
  persist(
    (set, get) => ({
      activePathId: "ai-engineer",
      roadmapStatus: "active",
      enrolledPathIds: [],
      enrolledCourseIds: [],
      completedModuleIds: [],
      completedLessonIds: [],
      completedProjectIds: [],
      savedResourceIds: [],
      customGoals: [],
      weeklyHoursTarget: 8,
      loggedHours: 0,
      studyPlan: null,

      activeSkillModal: null,
      activeProjectModal: null,
      activeResourceModal: null,
      activePlayerCourse: null,
      activeQuizModal: null,
      activeProjectSubmissionModal: null,
      isAIAssistantOpen: false,

      hydrateFromBackend: (remote) => {
        if (!remote) return;
        set({
          activePathId: remote.active_path_id || get().activePathId,
          roadmapStatus: remote.status || "active",
          enrolledPathIds: remote.enrolled_path_ids || [],
          enrolledCourseIds: remote.enrolled_course_ids || [],
          completedModuleIds: remote.completed_module_ids || [],
          completedLessonIds: remote.completed_lesson_ids || [],
          completedProjectIds: remote.completed_project_ids || [],
          savedResourceIds: remote.saved_resource_ids || [],
          customGoals: remote.custom_goals || [],
          weeklyHoursTarget: remote.weekly_hours_target || 8,
          loggedHours: Number(remote.logged_hours || 0),
        });
      },

      setActivePathId: (pathId: string) =>
        set((state) => {
          const next = {
            ...state,
            activePathId: pathId,
            roadmapStatus: "active" as const,
            enrolledPathIds: state.enrolledPathIds.includes(pathId)
              ? state.enrolledPathIds
              : [...state.enrolledPathIds, pathId],
          };
          syncLearningStateToBackend(next);
          return next;
        }),

      setRoadmapStatus: (status) =>
        set((state) => {
          const next = { ...state, roadmapStatus: status };
          syncLearningStateToBackend(next);
          return { roadmapStatus: status };
        }),

      logLearningHours: (deltaHours: number) =>
        set((state) => {
          const nextHours = Math.max(0, Number((state.loggedHours + deltaHours).toFixed(1)));
          const next = { ...state, loggedHours: nextHours };
          syncLearningStateToBackend(next);
          return { loggedHours: nextHours };
        }),

      addCustomGoal: (title: string, skill?: string) =>
        set((state) => {
          const clean = title.trim();
          if (!clean) return state;
          const nextGoals = [
            { id: `lg-${Date.now()}`, title: clean, skill, completed: false },
            ...state.customGoals,
          ];
          const next = { ...state, customGoals: nextGoals };
          syncLearningStateToBackend(next);
          return { customGoals: nextGoals };
        }),

      toggleCustomGoal: (goalId: string) =>
        set((state) => {
          const nextGoals = state.customGoals.map((g) =>
            g.id === goalId ? { ...g, completed: !g.completed } : g
          );
          const next = { ...state, customGoals: nextGoals };
          syncLearningStateToBackend(next);
          return { customGoals: nextGoals };
        }),

      enrollInPath: (pathId: string) =>
        set((state) => {
          const enrolledPathIds = state.enrolledPathIds.includes(pathId)
            ? state.enrolledPathIds
            : [...state.enrolledPathIds, pathId];
          const next = { ...state, enrolledPathIds, activePathId: pathId, roadmapStatus: "active" as const };
          syncLearningStateToBackend(next);
          return { enrolledPathIds, activePathId: pathId, roadmapStatus: "active" };
        }),

      enrollInCourse: (courseId: string) =>
        set((state) => {
          const enrolledCourseIds = state.enrolledCourseIds.includes(courseId)
            ? state.enrolledCourseIds
            : [...state.enrolledCourseIds, courseId];
          const next = { ...state, enrolledCourseIds };
          syncLearningStateToBackend(next);
          return { enrolledCourseIds };
        }),

      toggleCompleteModule: (moduleId: string) =>
        set((state) => {
          const isDone = state.completedModuleIds.includes(moduleId);
          const completedModuleIds = isDone
            ? state.completedModuleIds.filter((id) => id !== moduleId)
            : [...state.completedModuleIds, moduleId];
          const next = { ...state, completedModuleIds };
          syncLearningStateToBackend(next);
          return { completedModuleIds };
        }),

      toggleCompleteLesson: (lessonId: string) =>
        set((state) => {
          const isDone = state.completedLessonIds.includes(lessonId);
          const completedLessonIds = isDone
            ? state.completedLessonIds.filter((id) => id !== lessonId)
            : [...state.completedLessonIds, lessonId];
          const next = { ...state, completedLessonIds };
          syncLearningStateToBackend(next);
          return { completedLessonIds };
        }),

      toggleCompleteProject: (projectId: string) =>
        set((state) => {
          const isDone = state.completedProjectIds.includes(projectId);
          const completedProjectIds = isDone
            ? state.completedProjectIds.filter((id) => id !== projectId)
            : [...state.completedProjectIds, projectId];
          const next = { ...state, completedProjectIds };
          syncLearningStateToBackend(next);
          return { completedProjectIds };
        }),

      toggleSaveResource: (resourceId: string) =>
        set((state) => {
          const isSaved = state.savedResourceIds.includes(resourceId);
          const savedResourceIds = isSaved
            ? state.savedResourceIds.filter((id) => id !== resourceId)
            : [...state.savedResourceIds, resourceId];
          const next = { ...state, savedResourceIds };
          syncLearningStateToBackend(next);
          return { savedResourceIds };
        }),

      isResourceSaved: (resourceId: string) => {
        return get().savedResourceIds.includes(resourceId);
      },

      saveStudyPlan: (plan: StudyPlan) => set({ studyPlan: plan }),

      openSkillModal: (skill: string) => set({ activeSkillModal: skill }),
      closeSkillModal: () => set({ activeSkillModal: null }),
      openProjectModal: (project: ProjectBrief) => set({ activeProjectModal: project }),
      closeProjectModal: () => set({ activeProjectModal: null }),
      openResourceModal: (resource: LearningResource) => set({ activeResourceModal: resource }),
      closeResourceModal: () => set({ activeResourceModal: null }),
      openPlayer: (course: LearningResource) => set({ activePlayerCourse: course }),
      closePlayer: () => set({ activePlayerCourse: null }),
      openQuizModal: (quiz: any) => set({ activeQuizModal: quiz }),
      closeQuizModal: () => set({ activeQuizModal: null }),
      openProjectSubmissionModal: (project: any) => set({ activeProjectSubmissionModal: project }),
      closeProjectSubmissionModal: () => set({ activeProjectSubmissionModal: null }),
      setAIAssistantOpen: (isOpen: boolean) => set({ isAIAssistantOpen: isOpen }),
    }),
    {
      name: "hirevix_learning_store",
      partialize: (state) => ({
        activePathId: state.activePathId,
        roadmapStatus: state.roadmapStatus,
        enrolledPathIds: state.enrolledPathIds,
        enrolledCourseIds: state.enrolledCourseIds,
        completedModuleIds: state.completedModuleIds,
        completedLessonIds: state.completedLessonIds,
        completedProjectIds: state.completedProjectIds,
        savedResourceIds: state.savedResourceIds,
        customGoals: state.customGoals,
        weeklyHoursTarget: state.weeklyHoursTarget,
        loggedHours: state.loggedHours,
        studyPlan: state.studyPlan,
      }),
    }
  )
);
