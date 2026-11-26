import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "re_eh9jV7vi_DFffcz8VXT7UGMnR7Qpettrc";
const supportEmail = process.env.SUPPORT_EMAIL || "hirevix@proton.me";
const resend = new Resend(resendApiKey);

const BACKEND_API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, category, subject, message, attachmentUrl, honeypot, website } = body;

    // 1. Spam shield check
    if (honeypot || website) {
      return NextResponse.json(
        { error: "Spam submission detected. Your request could not be processed." },
        { status: 400 }
      );
    }

    // 2. Client-side field validation
    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Subject, Message)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const validCategories = ["GENERAL", "TECHNICAL", "BILLING", "ENTERPRISE"];
    const normalizedCategory = (category || "GENERAL").toUpperCase();
    if (!validCategories.includes(normalizedCategory)) {
      return NextResponse.json(
        { error: `Invalid category. Must be one of: ${validCategories.join(", ")}.` },
        { status: 400 }
      );
    }

    // 3. Forward to Backend Contact Engine
    let backendData: any = null;
    try {
      const authHeader = req.headers.get("authorization");
      const forwardHeaders: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (authHeader) {
        forwardHeaders["Authorization"] = authHeader;
      }

      const clientIp = req.headers.get("x-forwarded-for") || req.ip || "";
      if (clientIp) {
        forwardHeaders["X-Forwarded-For"] = clientIp;
      }

      const res = await fetch(`${BACKEND_API_URL}/api/v1/contact`, {
        method: "POST",
        headers: forwardHeaders,
        signal: AbortSignal.timeout(3000),
        body: JSON.stringify({
          fullName,
          email,
          category: normalizedCategory,
          subject,
          message,
          attachmentUrl: attachmentUrl || null,
          honeypot: null,
          website: null,
        }),
      });

      if (res.ok) {
        backendData = await res.json();
      } else {
        const errorText = await res.text();
        console.warn("[Backend Forwarding Warning]:", res.status, errorText);
      }
    } catch (backendErr) {
      console.warn("[Backend Contact Service Offline/Unreachable]:", backendErr);
    }

    // 4. Reference ID & Metadata
    const referenceId =
      backendData?.reference_id ||
      `HVX-CT-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random()
        .toString(36)
        .substring(2, 6)
        .toUpperCase()}`;

    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 5. Fire Resend Email Notification (Non-blocking background dispatch)
    try {
      resend.emails.send({
        from: "Hyrevix Support <onboarding@resend.dev>",
        to: [supportEmail],
        subject: `[${normalizedCategory}] ${subject} (${referenceId})`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FAF8FF; padding: 24px;">
            <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E9E2FF; border-radius: 12px; padding: 28px;">
              <div style="font-size: 20px; font-weight: 700; color: #120D2B; margin-bottom: 8px;">New Hyrevix Contact Inquiry</div>
              <div style="font-size: 13px; color: #6941F5; font-weight: 600; margin-bottom: 20px;">Reference ID: ${referenceId}</div>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Category:</strong> ${normalizedCategory}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <div style="background: #FAF8FF; border-left: 3px solid #6941F5; padding: 14px; margin-top: 12px; white-space: pre-wrap;">${message}</div>
            </div>
          </div>
        `,
        replyTo: email,
      }).catch((e) => console.warn("[Resend Support Email Warn]:", e?.message));

      resend.emails.send({
        from: "Hyrevix Support <onboarding@resend.dev>",
        to: [email],
        subject: `Inquiry Received: ${subject} [${referenceId}]`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FAF8FF; padding: 24px;">
            <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E9E2FF; border-radius: 12px; padding: 28px;">
              <h2 style="font-size: 20px; font-weight: 700; color: #120D2B;">We've received your inquiry</h2>
              <p style="font-size: 14px; color: #4B5563;">Hello ${fullName}, thank you for contacting Hyrevix. Our team has received your message regarding "${subject}".</p>
              <div style="background: #FAF8FF; border: 1px solid #E9E2FF; border-radius: 8px; padding: 16px; margin: 16px 0;">
                <div style="font-size: 12px; color: #6B7280;">Reference ID</div>
                <div style="font-family: monospace; font-size: 16px; font-weight: 700; color: #6941F5;">${referenceId}</div>
              </div>
              <p style="font-size: 13px; color: #6B7280;">Support desk: hirevix@proton.me</p>
            </div>
          </div>
        `,
      }).catch((e) => console.warn("[Resend User Confirm Warn]:", e?.message));
    } catch (resendErr) {
      console.warn("[Resend Notice in Next Route]:", resendErr);
    }

    return NextResponse.json({
      success: true,
      reference_id: referenceId,
      message: "Your inquiry has been received. Our team will review your request and get back to you.",
      submittedAt,
      status: "NEW",
      data: {
        reference_id: referenceId,
        full_name: fullName,
        email,
        category: normalizedCategory,
        subject,
      },
    });
  } catch (error: any) {
    console.error("[Contact API Error]:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}
