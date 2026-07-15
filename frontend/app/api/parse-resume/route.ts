import { NextResponse } from "next/server";

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const MODEL = "gemini-2.0-flash";

export async function POST(request: Request) {
  try {
    const { text, fileName, fileType } = await request.json();

    if (!text) {
      return NextResponse.json({ error: "No resume text provided" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
    }

    const prompt = `
      You are an expert resume parser and career optimization engine.
      Analyze the raw resume text below and extract it into a structured JSON object strictly matching this TypeScript interface:

      interface ResumeData {
        personalInfo?: {
          name?: string;
          email?: string;
          phone?: string;
          location?: string;
          linkedin?: string;
          github?: string;
          portfolio?: string;
          title?: string;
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

      Generate realistic scores (from 60 to 98) based on standard ATS keywords, clarity, achievements quantification.
      Generate deep, personalized, professional aiInsights based on the profile matching it to modern tech standards.
      Populate skillDNA, companyReadiness, careerTimeline, salaryIntelligence, recruiterSim, and learningRoadmap with highly detailed data tailored specifically to the candidate's skills and experience.
      Return ONLY clean, valid, parseable JSON. Do not include markdown code block formatting or backticks around it.

      Raw Resume Text:
      ${text}
    `;

    const url = `${GEMINI_API_URL}/${MODEL}:generateContent?key=${apiKey}`;

    const body = {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        topP: 0.95,
        maxOutputTokens: 4096,
        responseMimeType: "application/json"
      },
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini.");
    }

    const cleanJson = responseText.trim().replace(/^```json/, "").replace(/```$/, "").trim();
    const parsedData = JSON.parse(cleanJson);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error("Gemini Resume Parse API Error:", error);
    return NextResponse.json({ error: error.message || "Failed to process resume analysis" }, { status: 500 });
  }
}
