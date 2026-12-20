import { NextRequest, NextResponse } from "next/server";
import { evaluateBuilderATSReport } from "@/src/modules/builder/atsEvaluation";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function POST(req: NextRequest) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const auth = req.headers.get("authorization");
    if (auth) headers["Authorization"] = auth;

    const upstream = await fetch(`${BACKEND_URL}/api/v1/resume/builder/ats-audit`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(12000),
    });

    if (upstream.ok) {
      const data = await upstream.json();
      return NextResponse.json(data, { status: 200 });
    }
  } catch {
    // Preserve full deterministic ATS evaluation even when FastAPI or AI providers are unreachable
  }

  const localReport = evaluateBuilderATSReport(body.resume_data || {}, {
    ...(body.template_meta || {}),
    jobDescription: body.job_description,
    targetRole: body.target_role,
    previousReport: body.previous_report,
  });
  return NextResponse.json(localReport, { status: 200 });
}
