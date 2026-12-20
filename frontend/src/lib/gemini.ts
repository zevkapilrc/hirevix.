/**
 * Gemini AI Service
 * Handles all Google Gemini API interactions for resume analysis,
 * interview generation, career prediction, and coaching.
 */

import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

async function callGemini(prompt: string, systemInstruction?: string, taskId = "career_intelligence", expectJson = true): Promise<string> {
  const res = await callBackendAICore({
    task_id: taskId,
    prompt,
    system_instruction: systemInstruction,
    mode: "fallback",
    expect_json: expectJson,
    temperature: 0.25,
    max_tokens: 4096,
    timeout_seconds: 18,
  });

  if (!res.success || res.data == null) {
    throw new Error(res.error || "Hirevix AI Core service unavailable.");
  }

  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}

// ─── Domain-Specific Service Methods ────────────────────────────

export async function analyzeResume(resumeText: string): Promise<string> {
  const systemInstruction = `You are a senior career consultant and ATS optimization expert.
Analyze the provided resume text and return a JSON object with the following fields:
- atsScore (number 0-100)
- salaryPrediction (number, annual USD)
- skills (string array of detected technical and soft skills)
- strengths (string array of 3-5 key strengths)
- weaknesses (string array of 3-5 areas for improvement)
- keywordGaps (string array of missing ATS keywords)
- rewriteSuggestions (array of objects with "original" and "improved" string fields)
Return ONLY valid JSON. No markdown, no explanation.`;

  return callGemini(
    `Analyze this resume:\n\n${resumeText}`,
    systemInstruction
  );
}

export async function generateInterviewQuestions(
  role: string,
  type: "technical" | "behavioral" | "hr" | "coding",
  resumeContext?: string
): Promise<string> {
  const systemInstruction = `You are a senior tech interviewer at a top-tier company.
Generate 5 interview questions for a ${type} round for the role: ${role}.
${resumeContext ? `The candidate's background: ${resumeContext}` : ""}
Return a JSON array of objects with "question" and "expectedAnswer" fields.
Return ONLY valid JSON.`;

  return callGemini(
    `Generate ${type} interview questions for: ${role}`,
    systemInstruction
  );
}

export async function predictCareerPath(
  currentRole: string,
  skills: string[],
  targetRole?: string
): Promise<string> {
  const systemInstruction = `You are a career strategist and workforce planning expert.
Based on the current role and skills, predict a career growth trajectory.
Return a JSON object with:
- roadmap (array of objects: title, timeframe, description, requiredSkills[])
- targetSalary (number, estimated annual USD at peak)
- marketDemand (string: "High", "Medium", or "Low")
Return ONLY valid JSON.`;

  return callGemini(
    `Current role: ${currentRole}\nSkills: ${skills.join(", ")}\n${targetRole ? `Target: ${targetRole}` : ""}`,
    systemInstruction
  );
}

export async function chatWithCoach(
  message: string,
  conversationHistory: { role: string; text: string }[],
  resumeContext?: string
): Promise<string> {
  const systemInstruction = `You are an elite AI career coach powered by Google Gemini.
You have deep expertise in tech recruiting, salary negotiation, interview strategy, and career planning.
${resumeContext ? `The user's resume context: ${resumeContext}` : ""}
Be concise, strategic, and actionable. Never use more than 3 paragraphs.`;

  const historyText = conversationHistory
    .map((m) => `${m.role === "user" ? "User" : "Coach"}: ${m.text}`)
    .join("\n");

  return callGemini(
    `${historyText}\nUser: ${message}`,
    systemInstruction
  );
}

export async function analyzeSkillGaps(
  currentSkills: string[],
  targetJobDescription: string
): Promise<string> {
  const systemInstruction = `You are a skill gap analysis expert.
Compare the candidate's current skills against the job requirements.
Return a JSON object with:
- gaps (array of objects: name, category, priority ("High"/"Medium"/"Low"), estimatedHoursToLearn)
- recommendations (string array of specific learning actions)
Return ONLY valid JSON.`;

  return callGemini(
    `Current skills: ${currentSkills.join(", ")}\n\nTarget job description:\n${targetJobDescription}`,
    systemInstruction
  );
}

export default {
  analyzeResume,
  generateInterviewQuestions,
  predictCareerPath,
  chatWithCoach,
  analyzeSkillGaps,
};
