import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
import { analyzeResume } from "@/src/lib/gemini";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: "No resume text provided" }, { status: 400 });
    }

    const rawAnalysis = await analyzeResume(text);
    
    // Attempt to parse Gemini's response as JSON
    let analysis;
    try {
      // Clean up markdown block tags if Gemini included them
      const cleanJsonStr = rawAnalysis.replace(/```json|```/g, "").trim();
      analysis = JSON.parse(cleanJsonStr);
    } catch (parseError) {
      console.warn("Gemini didn't return perfect JSON, returning raw text instead", rawAnalysis);
      analysis = { raw: rawAnalysis };
    }

    return NextResponse.json({ analysis });
  } catch (error: any) {
    console.error("API AI Analyze Error:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze resume" }, { status: 500 });
  }
}
