import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const agentId = body.agent_id || process.env.ELEVENLABS_AGENT_ID;
    const apiKey = process.env.ELEVENLABS_API_KEY;

    const setupGuide = {
      title: "ElevenLabs Conversational AI Setup",
      steps: [
        "1. Create an agent in ElevenLabs Console: https://elevenlabs.io/app/conversational-ai",
        "2. Set ELEVENLABS_AGENT_ID in your server environment or .env.local file.",
        "3. Set ELEVENLABS_API_KEY in your server environment or .env.local file.",
        "4. Restart the development server to activate live voice WebSocket."
      ],
      fallbackNotice: "Interactive voice input and text interview fallback is currently active."
    };

    if (!apiKey) {
      return NextResponse.json(
        {
          status: "setup_required",
          configured: false,
          code: "ELEVENLABS_NOT_CONFIGURED",
          message: "ELEVENLABS_API_KEY is not configured in the server environment.",
          setup_guide: setupGuide,
          fallback_available: true,
        },
        { status: 200 }
      );
    }

    if (!agentId) {
      return NextResponse.json(
        {
          status: "setup_required",
          configured: false,
          code: "AGENT_ID_MISSING",
          message: "ELEVENLABS_AGENT_ID is not configured. Create an agent in ElevenLabs and add the ID.",
          setup_guide: setupGuide,
          fallback_available: true,
        },
        { status: 200 }
      );
    }

    // Call official ElevenLabs API for signed URL
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${agentId}`,
      {
        method: "GET",
        headers: {
          "xi-api-key": apiKey,
          "Accept": "application/json",
        },
      }
    );

    if (response.ok) {
      const data = await response.json();
      return NextResponse.json({
        status: "success",
        configured: true,
        signed_url: data.signed_url,
        agent_id: agentId,
        fallback_available: true,
      });
    }

    if (response.status === 401) {
      return NextResponse.json(
        {
          status: "setup_required",
          configured: false,
          code: "ELEVENLABS_UNAUTHORIZED",
          message: "The configured ELEVENLABS_API_KEY was rejected by ElevenLabs (HTTP 401 Unauthorized).",
          setup_guide: setupGuide,
          fallback_available: true,
        },
        { status: 200 }
      );
    }

    if (response.status === 404) {
      return NextResponse.json(
        {
          status: "setup_required",
          configured: false,
          code: "AGENT_NOT_FOUND",
          message: `ElevenLabs Agent ID '${agentId}' was not found in your account.`,
          setup_guide: setupGuide,
          fallback_available: true,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        status: "error",
        configured: false,
        code: `PROVIDER_HTTP_${response.status}`,
        message: `ElevenLabs returned HTTP ${response.status}`,
        setup_guide: setupGuide,
        fallback_available: true,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        status: "error",
        configured: false,
        code: "INTERNAL_ERROR",
        message: error.message || "Failed to communicate with voice service.",
        fallback_available: true,
      },
      { status: 200 }
    );
  }
}
