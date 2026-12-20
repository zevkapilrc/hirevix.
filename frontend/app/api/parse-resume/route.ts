import { NextResponse } from "next/server";
import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: "No resume text provided" }, { status: 400 });
    }

    const prompt = `
      You are an expert resume parser and career optimization engine.
      Analyze the raw resume text below and extract it into a structured JSON object strictly matching this TypeScript interface:

      interface ResumeData {
        personalInfo?: {
          name?: string; // Exact full person name from header (e.g., "Zev Kapil", "Johnathan Doe"). Never "Resume" or "Candidate".
          email?: string; // Exact email address
          phone?: string; // Exact phone number with country code if present
          location?: string; // City, State, or Country
          linkedin?: string; // LinkedIn URL or username
          github?: string; // GitHub URL or username
          portfolio?: string; // Portfolio or website URL
          title?: string; // Current or target professional title
        };
        summary?: string;
        experience?: Array<{
          company: string;
          role: string;
          duration: string;
          location?: string;
          bullets: string[];
        }>;
        education?: Array<{
          institution: string;
          degree: string;
          year: string;
          gpa?: string;
        }>;
        skills?: {
          technical?: string[];
          soft?: string[];
          languages?: string[];
          tools?: string[];
          frameworks?: string[];
        };
        projects?: Array<{
          name: string;
          description: string;
          technologies: string[];
          url?: string;
        }>;
        certifications?: Array<{
          name: string;
          issuer: string;
          year?: string;
        }>;
        achievements?: string[];
        languages?: string[];
        scores?: {
          ats?: number;
          resume?: number;
          careerReadiness?: number;
          profileCompletion?: number;
          recruiter?: number;
          aiConfidence?: number;
        };
        aiInsights?: {
          summary?: string;
          strengths?: string[];
          weaknesses?: string[];
          opportunities?: string[];
          careerPotential?: string;
          suggestions?: string[];
        };
        skillDNA?: {
          problemSolving: number; // 0 to 100
          leadership: number;
          innovation: number;
          communication: number;
          criticalThinking: number;
          learningAbility: number;
          teamwork: number;
          execution: number;
          ownership: number;
        };
        companyReadiness?: Array<{
          name: string; // "Google", "Microsoft", "Amazon", "Meta", "Apple", "Zoho", "Freshworks", "TCS", "Infosys", "Accenture", "Startups"
          readiness: number; // percentage 0 to 100
          missingSkills: string[];
          salaryEstimate: string; // e.g. "₹18 LPA" or "$140K"
          actionPlan: string;
        }>;
        careerTimeline?: Array<{
          title: string; // target role title
          timeFrame: string; // "Today", "6 Months", "1 Year", "3 Years", "5 Years"
          probability: number; // percentage
          description: string;
          actions: string[];
          alternativePath?: string;
        }>;
        salaryIntelligence?: {
          current: number; // annual value e.g. 800000
          expected: number;
          market: number;
          remote: number;
          regionalMap: Array<{ city: string; avg: number }>;
          skillImpact: Array<{ skill: string; boost: number }>;
        };
        recruiterSim?: {
          shortlistProbability: number; // percentage
          feedback: string; // detailed professional paragraphs mimicking a strict tech recruiter
          strongAreas: string[];
          concerns: string[];
        };
        learningRoadmap?: Array<{
          week: number;
          title: string;
          description: string;
          type: "learn" | "project" | "assessment" | "cert" | "portfolio" | "ready";
          locked: boolean;
          duration: string;
          xp: number;
        }>;
      }

      CRITICAL EXTRACTION GUIDELINES:
      1. Extract the EXACT Candidate Name from the top header of the resume. Do NOT return 'Candidate' or 'Resume'.
      2. Extract all contact information (email, phone, location, LinkedIn, GitHub, portfolio) with complete fidelity.
      3. Generate realistic scores (from 60 to 98) based on standard ATS keywords, clarity, achievements quantification.
      4. Generate deep, personalized, professional aiInsights based on the profile matching it to modern tech standards.
      5. Populate skillDNA, companyReadiness, careerTimeline, salaryIntelligence, recruiterSim, and learningRoadmap with highly detailed data tailored specifically to the candidate's skills and experience.
      6. Return ONLY clean, valid, parseable JSON. Do not include markdown code block formatting or backticks around it.

      Raw Resume Text:
      ${text}
    `;

    const aiRes = await callBackendAICore<Record<string, any>>({
      task_id: "resume_extraction_multimodal",
      prompt,
      system_instruction: "Extract verified structured resume JSON strictly from the provided text without inventing facts.",
      mode: "fallback",
      expect_json: true,
      source_evidence_text: text,
      temperature: 0.15,
      max_tokens: 4096,
      timeout_seconds: 24,
      authorization: request.headers.get("authorization"),
    });

    if (!aiRes.success || !aiRes.data) {
      throw new Error(aiRes.error || "AI Core resume parser temporarily unavailable.");
    }

    const rawData: unknown = aiRes.data;
    const parsedData: Record<string, any> =
      typeof rawData === "string"
        ? JSON.parse(rawData.replace(/^```json/, "").replace(/```$/, "").trim())
        : (rawData as Record<string, any>);

    // Dynamic contact verification & enrichment fallback
    const lines = text.split(/\r?\n/).map((l: string) => l.trim()).filter(Boolean);
    const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/);
    const phoneMatch = text.match(/(?:(?:\+|0{0,2})91[\s\-\.]?)?([6-9]\d{4}[\s\-\.]?\d{5})\b/) ||
                       text.match(/(?:(?:\+?1[\s\-\.]?)?\(?([2-9]\d{2})\)?[\s\-\.]?([2-9]\d{2})[\s\-\.]?(\d{4}))\b/) ||
                       text.match(/(\+\d{1,4}[\s\-\.]?\(?\d{1,4}\)?[\s\-\.]?\d{2,4}[\s\-\.]?\d{2,4}[\s\-\.]?\d{0,4})\b/);
    const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([A-Za-z0-9_-]+)/i) ||
                          text.match(/\b(?:linkedin|in)[\s:]+\/?([A-Za-z0-9_-]{3,50})\b/i);
    const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_-]+)/i) ||
                        text.match(/\bgithub[\s:]+\/?([A-Za-z0-9_-]{3,50})\b/i);
    const locMatch = text.match(/(?:Address|Location|City|Based in)[\s:]+([^|\n•\(\)]+)/i) ||
                     text.match(/\b([A-Z][a-zA-Z\s]+,\s*(?:India|USA|United States|UK|United Kingdom|Canada|Germany|Australia|Singapore|UAE|Dubai|Tamil Nadu|Karnataka|Maharashtra|Delhi|Telangana|Kerala|Gujarat|California|Texas|New York|Washington|Florida|CA|NY|TX|WA|FL))\b/i);

    const STOP_NAME_WORDS = new Set([
      "resume", "curriculum", "vitae", "cv", "biodata", "bio-data", "profile", "portfolio", "summary",
      "experience", "education", "skills", "projects", "contact", "about", "objective", "references",
      "software", "engineer", "developer", "architect", "manager", "designer", "lead", "senior", "junior",
      "intern", "student", "candidate", "fresher", "full", "stack", "frontend", "backend", "data", "scientist",
    ]);

    let fallbackName = "";
    for (const line of lines.slice(0, 10)) {
      const cleanLine = line.replace(/^[•\-\*~\|\:\,\s]+|[•\-\*~\|\:\,\s]+$/, "").trim();
      if (cleanLine.includes("@") || cleanLine.toLowerCase().includes("http") || cleanLine.toLowerCase().includes("www.") || /\d/.test(cleanLine)) {
        continue;
      }
      const parts = cleanLine.split(/[|•·,\t]/).map((p: string) => p.trim()).filter(Boolean);
      for (const part of parts) {
        const words = part.split(/\s+/).filter(Boolean);
        if (words.length >= 1 && words.length <= 4 && words.every((w: string) => /^[A-Za-z\.\'\-]+$/.test(w))) {
          const lowerWords = words.map((w: string) => w.toLowerCase());
          if (!lowerWords.every((w: string) => STOP_NAME_WORDS.has(w)) && !STOP_NAME_WORDS.has(part.toLowerCase())) {
            fallbackName = words.map((w: string) => w.length <= 2 && w === w.toUpperCase() ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
            break;
          }
        }
      }
      if (fallbackName) break;
    }

    if (!parsedData.personalInfo) {
      parsedData.personalInfo = {};
    }

    // Ensure valid name
    if (!parsedData.personalInfo.name || ["candidate", "resume", "curriculum vitae"].includes(parsedData.personalInfo.name.toLowerCase().trim())) {
      parsedData.personalInfo.name = fallbackName || "Candidate";
    }
    // Fill in missing contact fields if AI omitted them
    if (!parsedData.personalInfo.email && emailMatch) {
      parsedData.personalInfo.email = emailMatch[0].toLowerCase();
    }
    if (!parsedData.personalInfo.phone && phoneMatch) {
      parsedData.personalInfo.phone = phoneMatch[0].trim().replace(/[ ,;:-]+$/, '');
    }
    if (!parsedData.personalInfo.linkedin && linkedinMatch) {
      parsedData.personalInfo.linkedin = linkedinMatch[0].startsWith("http") ? linkedinMatch[0] : `https://linkedin.com/in/${linkedinMatch[1]}`;
    }
    if (!parsedData.personalInfo.github && githubMatch) {
      parsedData.personalInfo.github = githubMatch[0].startsWith("http") ? githubMatch[0] : `https://github.com/${githubMatch[1]}`;
    }
    if (!parsedData.personalInfo.location && locMatch) {
      parsedData.personalInfo.location = (locMatch[1] || locMatch[0]).trim().slice(0, 80);
    }

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Resume Parse API Error:", error);
    return NextResponse.json({ error: error.message || "Failed to process resume analysis" }, { status: 500 });
  }
}
