import { NextRequest, NextResponse } from "next/server";
import { ReEngagementEngine } from "@/src/lib/notifications/reEngagementEngine";

export async function POST(request: NextRequest) {
  try {
    const result = await ReEngagementEngine.runReEngagementBatch();
    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      ...result,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to execute re-engagement batch" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  return POST(request);
}
