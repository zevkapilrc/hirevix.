// ═══════════════════════════════════════════════════════════════
// mongoService - MongoDB Data Access Layer
// Manages users, resume versions, single shared resumeAnalysis record,
// interview sessions, and job application tracker.
// ═══════════════════════════════════════════════════════════════

import type { ResumeAnalysisResult, JobPosting } from "./types";

export interface UserRecord {
  uid: string;
  email: string;
  displayName?: string;
  plan: "free" | "pro_monthly" | "pro_annual" | "executive";
  createdAt: string;
  lastLoginAt: string;
}

export interface InterviewSessionRecord {
  sessionId: string;
  userId: string;
  role: string;
  score: number;
  completedAt: string;
  transcript: Array<{ sender: "ai" | "user"; text: string; score?: number }>;
}

export async function getSharedResumeAnalysis(userId: string): Promise<ResumeAnalysisResult | null> {
  try {
    const res = await fetch(`/api/user/resume-analysis?userId=${userId}`);
    if (res.ok) {
      const data = await res.json();
      return data.analysis;
    }
  } catch (err) {
    console.warn("[mongoService] Failed to fetch shared resume analysis:", err);
  }
  return null;
}

export async function saveSharedResumeAnalysis(userId: string, analysis: ResumeAnalysisResult): Promise<boolean> {
  try {
    const res = await fetch("/api/user/resume-analysis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, analysis }),
    });
    return res.ok;
  } catch (err) {
    console.warn("[mongoService] Failed to save shared resume analysis:", err);
    return false;
  }
}

export async function getUserProfile(userId: string): Promise<UserRecord | null> {
  try {
    const res = await fetch(`/api/user/profile?userId=${userId}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn("[mongoService] User profile fetch failed:", err);
  }
  return null;
}

export async function updateUserPlan(userId: string, plan: UserRecord["plan"]): Promise<boolean> {
  try {
    const res = await fetch("/api/user/update-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, plan }),
    });
    return res.ok;
  } catch (err) {
    console.warn("[mongoService] Plan update failed:", err);
    return false;
  }
}

export const mongoService = {
  getSharedResumeAnalysis,
  saveSharedResumeAnalysis,
  getUserProfile,
  updateUserPlan,
};

export default mongoService;
