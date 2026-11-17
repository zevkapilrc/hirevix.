import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { predictCareerPath } from "@/src/lib/gemini";

export async function POST(request: Request) {
  try {
    const { currentRole, skills, targetRole } = await request.json();

    if (!currentRole || !skills) {
      return NextResponse.json({ error: "Missing required inputs (currentRole, skills)" }, { status: 400 });
    }

    const rawPrediction = await predictCareerPath(currentRole, skills, targetRole);
    
    let prediction;
    try {
      const cleanJsonStr = rawPrediction.replace(/```json|```/g, "").trim();
      prediction = JSON.parse(cleanJsonStr);
    } catch (parseError) {
      console.warn("Gemini didn't return perfect JSON, returning raw text", rawPrediction);
      prediction = { raw: rawPrediction };
    }

    return NextResponse.json({ prediction });
  } catch (error: any) {
    console.error("API AI Predict Error:", error);
    return NextResponse.json({ error: error.message || "Failed to predict career path" }, { status: 500 });
  }
}
