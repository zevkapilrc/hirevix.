/**
 * Gemini AI Service
 * Handles all Google Gemini API interactions for resume analysis,
 * interview generation, career prediction, and coaching.
 */

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const MODEL = "gemini-2.0-flash";

function getApiKey(): string {
  const key = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
  if (!key) {
    console.warn("[Gemini] No API key configured. Set GEMINI_API_KEY in .env.local");
  }
  return key;
}

interface GeminiResponse {
  candidates?: {
    content: {
      parts: { text: string }[];
    };
  }[];
  error?: { message: string };
}

async function callGemini(prompt: string, systemInstruction?: string): Promise<string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }

  const url = `${GEMINI_API_URL}/${MODEL}:generateContent?key=${apiKey}`;

  const body: Record<string, unknown> = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 4096,
    },
  };

  if (systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errorText}`);
  }

  const data: GeminiResponse = await response.json();

  if (data.error) {
    throw new Error(`Gemini API error: ${data.error.message}`);
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Empty response from Gemini.");
  }

  return text;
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
