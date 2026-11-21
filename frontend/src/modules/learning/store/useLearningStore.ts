import { create } from "zustand";
import { persist } from "zustand/middleware";
import { StudyPlan, ProjectBrief, LearningResource } from "../types";

interface LearningStoreState {
  activePathId: string;
  enrolledPathIds: string[];
  enrolledCourseIds: string[];
  completedModuleIds: string[];
  completedLessonIds: string[];
  completedProjectIds: string[];
  savedResourceIds: string[];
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
  setActivePathId: (pathId: string) => void;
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
      enrolledPathIds: ["ai-engineer"],
      enrolledCourseIds: ["course-py-official", "course-deeplearning-ai-ml-spec"],
      completedModuleIds: ["mod-python"], // realistic starting completion
      completedLessonIds: ["l-py-1", "l-py-2"],
      completedProjectIds: [],
      savedResourceIds: ["course-py-official", "course-cs50p", "course-react-official"],
      studyPlan: null,

      activeSkillModal: null,
      activeProjectModal: null,
      activeResourceModal: null,
      activePlayerCourse: null,
      activeQuizModal: null,
      activeProjectSubmissionModal: null,
      isAIAssistantOpen: false,

      setActivePathId: (pathId: string) =>
        set((state) => ({
          activePathId: pathId,
          enrolledPathIds: state.enrolledPathIds.includes(pathId)
            ? state.enrolledPathIds
            : [...state.enrolledPathIds, pathId],
        })),

      enrollInPath: (pathId: string) =>
        set((state) => ({
          enrolledPathIds: state.enrolledPathIds.includes(pathId)
            ? state.enrolledPathIds
            : [...state.enrolledPathIds, pathId],
          activePathId: pathId,
        })),

      enrollInCourse: (courseId: string) =>
        set((state) => ({
          enrolledCourseIds: state.enrolledCourseIds.includes(courseId)
            ? state.enrolledCourseIds
            : [...state.enrolledCourseIds, courseId],
        })),

      toggleCompleteModule: (moduleId: string) =>
        set((state) => {
          const isDone = state.completedModuleIds.includes(moduleId);
          if (!isDone && typeof window !== "undefined") {
            fetch("/api/notifications", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: "default_user",
                type: "SKILL_GAP_UPDATE",
                title: "Skill Module Completed!",
                message: `You completed learning module "${moduleId}". Your competency readiness improved.`,
                actionUrl: "/learning",
                priority: "NORMAL",
                channels: ["IN_APP", "PUSH"],
              }),
            }).catch(() => {});
          }
          return {
            completedModuleIds: isDone
              ? state.completedModuleIds.filter((id) => id !== moduleId)
              : [...state.completedModuleIds, moduleId],
          };
        }),

      toggleCompleteLesson: (lessonId: string) =>
        set((state) => {
          const isDone = state.completedLessonIds.includes(lessonId);
          return {
            completedLessonIds: isDone
              ? state.completedLessonIds.filter((id) => id !== lessonId)
              : [...state.completedLessonIds, lessonId],
          };
        }),

      toggleCompleteProject: (projectId: string) =>
        set((state) => {
          const isDone = state.completedProjectIds.includes(projectId);
          return {
            completedProjectIds: isDone
              ? state.completedProjectIds.filter((id) => id !== projectId)
              : [...state.completedProjectIds, projectId],
          };
        }),

      toggleSaveResource: (resourceId: string) =>
        set((state) => {
          const isSaved = state.savedResourceIds.includes(resourceId);
          return {
            savedResourceIds: isSaved
              ? state.savedResourceIds.filter((id) => id !== resourceId)
              : [...state.savedResourceIds, resourceId],
          };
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
        enrolledPathIds: state.enrolledPathIds,
        enrolledCourseIds: state.enrolledCourseIds,
        completedModuleIds: state.completedModuleIds,
        completedLessonIds: state.completedLessonIds,
        completedProjectIds: state.completedProjectIds,
        savedResourceIds: state.savedResourceIds,
        studyPlan: state.studyPlan,
      }),
    }
  )
);
