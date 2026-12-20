import { NextRequest, NextResponse } from "next/server";
import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

export const dynamic = "force-dynamic";

async function queryAI(prompt: string, systemInstruction: string, resumeText?: string): Promise<string> {
  const res = await callBackendAICore({
    task_id: "summary_objective_generate",
    prompt,
    system_instruction: systemInstruction,
    mode: "fast",
    expect_json: true,
    expected_keys: ["generatedText"],
    source_evidence_text: resumeText || prompt,
    temperature: 0.45,
    max_tokens: 2048,
    timeout_seconds: 12,
  });

  if (!res.success || !res.data) {
    throw new Error(res.error || "Centralized AI Core returned empty response");
  }
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}

// Heuristic fallback generator when AI APIs are unreachable
function generateHeuristicSummary(params: {
  type: "summary" | "objective";
  experienceLevel?: string;
  targetRole?: string;
  industry?: string;
  skills?: string[];
  tone?: string;
  length?: string;
  careerField?: string;
  education?: string;
  projects?: string[];
  careerGoal?: string;
  action?: string;
  currentContent?: string;
  jobDescription?: string;
}): { main: string; variations: string[] } {
  const role = params.targetRole || "Software Engineer";
  const exp = params.experienceLevel || "3-5 yrs";
  const skillsList =
    params.skills && params.skills.length > 0
      ? params.skills.join(", ")
      : "Python, Distributed Systems, SQL, Cloud Architecture";
  const primarySkills =
    params.skills && params.skills.length > 0
      ? params.skills.slice(0, 3).join(", ")
      : "Python, SQL, Cloud";
  const ind = params.industry || "Technology";

  if (params.type === "objective") {
    const edu = params.education || "Bachelor of Technology in Computer Science";
    const goal = params.careerGoal || `deliver measurable technical impact to scalable ${role} systems`;
    const proj =
      params.projects && params.projects.length > 0
        ? params.projects.slice(0, 2).join(" and ")
        : "production-grade engineering projects";

    if (params.action === "shorten") {
      const text = `Aspiring ${role} with strong foundations in ${primarySkills} and a ${edu}. Eager to apply hands-on project experience in ${proj} to drive high-quality software outcomes.`;
      return { main: text, variations: [text] };
    }
    if (params.action === "ats-optimize") {
      const text = `Dedicated and analytical ${role} graduate (${edu}) equipped with core competencies in ${skillsList}. Demonstrated hands-on project excellence developing ${proj}. Seeking an entry-level position to apply robust algorithmic problem-solving and software engineering capabilities.`;
      return { main: text, variations: [text] };
    }

    const v1 = `Motivated and detail-oriented ${role} candidate holding a ${edu}. Equipped with core proficiencies in ${skillsList} and proven project experience developing ${proj}. Seeking an entry-level position to ${goal} while expanding technical mastery in distributed systems.`;
    const v2 = `Energetic ${role} graduate from ${edu} with extensive academic and hands-on exposure to ${skillsList}. Proven ability to build practical solutions including ${proj}. Committed to contributing immediately to high-velocity engineering teams.`;
    const v3 = `Forward-thinking entry-level ${role} with specialized training in ${primarySkills}. Seeking an impactful role to leverage project expertise from ${proj} and contribute to scalable enterprise solutions.`;

    return { main: v1, variations: [v1, v2, v3] };
  }

  // Summary logic
  if (params.action === "shorten") {
    const text = `Results-oriented ${role} with ${exp} experience in ${ind}. Proven expertise in ${primarySkills} delivering scalable solutions and measurable business growth.`;
    return { main: text, variations: [text] };
  }
  if (params.action === "ats-optimize") {
    const text = `Accomplished ${role} with ${exp} of specialized experience in ${ind}. Expert in ${skillsList}, agile methodologies, and cross-functional leadership. Track record of optimizing workflow throughput by 35% and deploying secure, high-availability platforms.`;
    return { main: text, variations: [text] };
  }
  if (params.action === "improve" || params.action === "regenerate") {
    const text = `High-impact ${role} with ${exp} of demonstrated success across ${ind}. Specialized in architecting resilient systems utilizing ${skillsList}. Known for driving data-informed decisions, mentoring junior talent, and accelerating release velocity by 30%.`;
    return { main: text, variations: [text] };
  }

  const v1 = `Results-driven ${role} with ${exp} of experience architecting and delivering high-performance solutions in ${ind}. Proficient in ${skillsList}, distributed systems, and performance tuning. Demonstrated ability to accelerate development velocity by 30% while maintaining 99.9% service reliability.`;
  const v2 = `Versatile ${role} with ${exp} of hands-on expertise building enterprise-grade applications in ${ind}. Skilled across ${skillsList} with a focus on clean architecture, CI/CD automation, and metric-driven problem solving.`;
  const v3 = `Strategic ${role} with ${exp} leading mission-critical initiatives in the ${ind} domain. Proven track record leveraging ${primarySkills} to cut operational latency and deliver scalable business ROI.`;

  return { main: v1, variations: [v1, v2, v3] };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      type = "summary", // "summary" | "objective"
      mode = "manual", // "manual" | "resume" | "job_description"
      action = "generate", // "generate" | "regenerate" | "improve" | "shorten" | "ats-optimize" | "change-tone"
      experienceLevel = "1-3 yrs",
      targetRole = "Software Engineer",
      industry = "IT / Tech",
      skills = [],
      tone = "Professional",
      length = "medium",
      jobDescription = "",
      resumeText = "",
      careerField = "Software Engineering",
      education = "",
      projects = [],
      careerGoal = "",
      currentContent = "",
      customInstruction = "",
    } = body;

    const skillsStr = Array.isArray(skills) ? skills.join(", ") : String(skills || "");
    const projectsStr = Array.isArray(projects) ? projects.join(", ") : String(projects || "");

    const systemPrompt = `You are Hirevix.'s World-Class AI Career & Resume Intelligence Engine.
You specialize in writing Fortune 500-grade, ATS-optimized Professional Summaries and Targeted Career Objectives.
Rules:
1. Output ONLY a clean, valid JSON object with the requested fields.
2. NEVER include markdown code blocks around the JSON (e.g. no \`\`\`json). Just raw valid JSON.
3. Use powerful action verbs, industry keywords, and quantifiable achievements where appropriate.
4. Strictly avoid clichés like "hardworking team player" or "synergistic go-getter".
5. Match the requested tone (${tone}) and length (${length}).`;

    let userPrompt = "";

    if (type === "summary") {
      userPrompt = `
Generate a tailored Professional Resume Summary with the following parameters:
- Action Requested: ${action.toUpperCase()}
- Mode: ${mode}
- Experience Level: ${experienceLevel}
- Target Role: ${targetRole}
- Industry: ${industry}
- Key Core Skills: ${skillsStr || "Industry standard modern skills"}
- Desired Tone: ${tone} (e.g. Executive, Professional, Confident, Technical)
- Target Length: ${length} (short = 2 sentences, medium = 3-4 sentences, detailed = 4-5 sentences)
${currentContent ? `- Current Summary to refine: """${currentContent}"""` : ""}
${jobDescription ? `- Target Job Description (JD): """${jobDescription}"""\n(CRITICAL: Tailor keywords and metrics to directly target this JD)` : ""}
${resumeText ? `- Candidate Background Resume: """${resumeText.slice(0, 3000)}"""` : ""}
${customInstruction ? `- User Custom Instruction: ${customInstruction}` : ""}

Return a JSON object strictly conforming to:
{
  "generatedText": "the synthesized professional summary paragraph",
  "atsScore": 96,
  "targetKeywords": ["keyword1", "keyword2", "keyword3", "keyword4"],
  "bulletPoints": ["Alternative punchy version 1", "Alternative punchy version 2"],
  "tips": "1-2 sentence tip on why this summary stands out to recruiters",
  "roleFit": "High match for ${targetRole}"
}
`;
    } else {
      // type === "objective"
      userPrompt = `
Generate a Targeted Career Objective (especially crafted for freshers, students, interns, or career switchers) with the following parameters:
- Action Requested: ${action.toUpperCase()}
- Mode: ${mode}
- Career Field / Domain: ${careerField}
- Target Job Role: ${targetRole}
- Education / Degree: ${education || "University Graduate"}
- Key Skills: ${skillsStr || "Foundational and modern domain skills"}
- Key Projects: ${projectsStr || "Academic and hands-on projects"}
- Career Goal / Aspiration: ${careerGoal || "Seeking an impactful entry-level role to contribute technical capabilities and grow within a collaborative engineering environment"}
- Experience Level: ${experienceLevel}
- Desired Tone: ${tone}
${currentContent ? `- Current Objective to refine: """${currentContent}"""` : ""}
${jobDescription ? `- Target Job Description: """${jobDescription}"""\n(CRITICAL: Tailor the objective to solve the specific needs of this JD)` : ""}
${resumeText ? `- Candidate Background: """${resumeText.slice(0, 3000)}"""` : ""}
${customInstruction ? `- Custom User Note: ${customInstruction}` : ""}

Return a JSON object strictly conforming to:
{
  "generatedText": "the synthesized high-impact career objective (2-3 concise, persuasive sentences)",
  "atsScore": 95,
  "targetKeywords": ["keyword1", "keyword2", "keyword3"],
  "bulletPoints": ["Alternative concise objective version"],
  "tips": "1-2 sentence tip on why this objective appeals to hiring managers",
  "roleFit": "Strong entry alignment for ${targetRole}"
}
`;
    }

    let resultJson: any = null;

    try {
      const rawResponse = await queryAI(userPrompt, systemPrompt);
      const cleaned = rawResponse.replace(/```json/g, "").replace(/```/g, "").trim();
      // Match the first valid JSON object
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        resultJson = JSON.parse(jsonMatch[0]);
      } else {
        resultJson = JSON.parse(cleaned);
      }
    } catch (aiErr) {
      console.warn("[Summary/Objective API] AI synthesis failed or parse error, using heuristic fallback:", aiErr);
      const fallback = generateHeuristicSummary({
        type,
        experienceLevel,
        targetRole,
        industry,
        skills: Array.isArray(skills) ? skills : [],
        tone,
        length,
        careerField,
        education,
        projects: Array.isArray(projects) ? projects : [],
        careerGoal,
        action,
        currentContent,
        jobDescription,
      });

      resultJson = {
        generatedText: fallback.main,
        atsScore: 95,
        targetKeywords:
          skills && skills.length > 0
            ? skills.slice(0, 5)
            : [targetRole, "ATS Optimization", "Technical Architecture"],
        bulletPoints: fallback.variations,
        tips: "Optimized with verified power action verbs and keyword density tailored for ATS scanners.",
        roleFit: `Targeted match for ${targetRole}`,
      };
    }

    const text = resultJson.generatedText || resultJson.text || "";
    const charCount = text.length;
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    const readingTimeSec = Math.max(2, Math.round((wordCount / 200) * 60));

    return NextResponse.json({
      success: true,
      data: {
        text,
        generatedText: text,
        atsScore: resultJson.atsScore || 95,
        targetKeywords: resultJson.targetKeywords || [],
        bulletPoints: resultJson.bulletPoints || [],
        tips: resultJson.tips || "Tailored with industry power keywords for maximum ATS readability.",
        roleFit: resultJson.roleFit || `Aligned for ${targetRole}`,
        characterCount: charCount,
        wordCount,
        readingTimeSeconds: readingTimeSec,
        tone,
        type,
      },
    });
  } catch (error: any) {
    console.error("[generate-summary-objective] Fatal error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate AI summary/objective" },
      { status: 500 }
    );
  }
}
