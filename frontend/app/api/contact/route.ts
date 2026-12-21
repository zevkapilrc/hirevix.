import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
const supportEmail = "hirevixai@gmail.com"; // Locked internal recipient
const emailFrom =
  process.env.EMAIL_FROM || "Hirevix Support <onboarding@resend.dev>";
const BACKEND_API_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

const TICKET_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateSupportTicketId(): string {
  const bytes = crypto.randomBytes(6);
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += TICKET_CHARS[bytes[i] % TICKET_CHARS.length];
  }
  return `HVX-${code}`;
}

function escapeHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Simple per-IP sliding window rate limiter (5 submissions / 10 min)
const RATE_LIMIT_MAP = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (RATE_LIMIT_MAP.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (prev.length >= RATE_LIMIT_MAX) {
    RATE_LIMIT_MAP.set(ip, prev);
    return true;
  }
  prev.push(now);
  RATE_LIMIT_MAP.set(ip, prev);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Mandatory authentication check (server-side)
    const authHeader = req.headers.get("authorization") || "";
    const sessionCookie = req.cookies.get("hirevix_session")?.value || "";
    const hasBearerToken =
      authHeader.startsWith("Bearer ") && authHeader.slice(7).trim().length > 20;
    const hasSessionCookie =
      sessionCookie.trim().length > 0 && sessionCookie !== "0";

    if (!hasBearerToken && !hasSessionCookie) {
      return NextResponse.json(
        { error: "Please sign in to contact our team." },
        { status: 401 }
      );
    }

    // 2. Rate limiting
    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.ip ||
      "unknown";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      fullName,
      email,
      category,
      subject,
      message,
      attachmentUrl,
      honeypot,
      website,
    } = body;

    // 3. Spam shield
    if (honeypot || website) {
      return NextResponse.json(
        { error: "Spam submission detected. Your request could not be processed." },
        { status: 400 }
      );
    }

    // 4. Input validation
    const cleanName = String(fullName || "").trim();
    const cleanEmail = String(email || "").trim();
    const cleanSubject = String(subject || "").trim().replace(/[\r\n]+/g, " ");
    const cleanMessage = String(message || "").trim();

    if (cleanName.length < 2 || !cleanEmail || cleanSubject.length < 3 || cleanMessage.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please complete Name, Email, Subject (min 3 chars), and Message (min 10 chars).",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const validCategories = ["GENERAL", "TECHNICAL", "BILLING", "ENTERPRISE"];
    const normalizedCategory = String(category || "GENERAL").toUpperCase();
    if (!validCategories.includes(normalizedCategory)) {
      return NextResponse.json(
        { error: `Invalid category. Must be one of: ${validCategories.join(", ")}.` },
        { status: 400 }
      );
    }

    // 5. Generate unique support ticket ID in HVX-XXXXXX format
    const ticketId = generateSupportTicketId();

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 6. Store safely in FastAPI backend (best-effort; do not block email delivery)
    try {
      const forwardHeaders: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (authHeader) forwardHeaders["Authorization"] = authHeader;
      if (clientIp !== "unknown") forwardHeaders["X-Forwarded-For"] = clientIp;

      await fetch(`${BACKEND_API_URL}/api/v1/contact`, {
        method: "POST",
        headers: forwardHeaders,
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          fullName: cleanName,
          email: cleanEmail,
          category: normalizedCategory,
          subject: cleanSubject,
          message: cleanMessage,
          attachmentUrl: attachmentUrl || null,
          honeypot: null,
          website: null,
        }),
      });
    } catch (backendErr) {
      console.warn("[Contact Backend Persist Notice]:", backendErr);
    }

    // 7. Send BOTH branded Hirevix. emails via Resend
    let internalEmailSent = false;
    let userEmailSent = false;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      const safeName = escapeHtml(cleanName);
      const safeEmail = escapeHtml(cleanEmail);
      const safeCat = escapeHtml(normalizedCategory);
      const safeSubject = escapeHtml(cleanSubject);
      const safeMessage = escapeHtml(cleanMessage);
      const safeTicket = escapeHtml(ticketId);
      const safeDate = escapeHtml(submittedAt);
      const safeAttachment = attachmentUrl ? escapeHtml(String(attachmentUrl)) : "";

      // Email 1: Internal notification -> hirevixai@gmail.com
      try {
        const internalRes = await resend.emails.send({
          from: emailFrom,
          to: [supportEmail],
          replyTo: cleanEmail,
          subject: `[${ticketId}] ${normalizedCategory}: ${cleanSubject}`,
          text: [
            `New Hirevix. Support Inquiry`,
            `Ticket ID: ${ticketId}`,
            `Category: ${normalizedCategory}`,
            `Name: ${cleanName}`,
            `Email: ${cleanEmail}`,
            `Subject: ${cleanSubject}`,
            `Submitted: ${submittedAt} IST`,
            attachmentUrl ? `Attachment: ${attachmentUrl}` : "",
            ``,
            `Message:`,
            cleanMessage,
          ]
            .filter(Boolean)
            .join("\n"),
          html: `
            <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F7F5F2; padding: 28px 16px;">
              <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E6E1EC; border-radius: 16px; overflow: hidden;">
                <div style="background: #6D44B8; padding: 22px 28px; color: #FFFFFF;">
                  <div style="font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">hirevix<span style="color: #34D399;">.</span></div>
                  <div style="font-size: 13px; opacity: 0.9; margin-top: 4px;">New Support Inquiry &middot; ${safeTicket}</div>
                </div>
                <div style="padding: 28px; color: #28252D; font-size: 14px; line-height: 1.6;">
                  <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px;">
                    <tr><td style="padding: 6px 0; color: #575163; width: 120px;">Ticket ID</td><td style="padding: 6px 0; font-family: monospace; font-weight: 700; color: #6D44B8;">${safeTicket}</td></tr>
                    <tr><td style="padding: 6px 0; color: #575163;">From</td><td style="padding: 6px 0; font-weight: 600;">${safeName} (&lt;${safeEmail}&gt;)</td></tr>
                    <tr><td style="padding: 6px 0; color: #575163;">Category</td><td style="padding: 6px 0;">${safeCat}</td></tr>
                    <tr><td style="padding: 6px 0; color: #575163;">Subject</td><td style="padding: 6px 0; font-weight: 600;">${safeSubject}</td></tr>
                    <tr><td style="padding: 6px 0; color: #575163;">Submitted</td><td style="padding: 6px 0;">${safeDate} IST</td></tr>
                    ${safeAttachment ? `<tr><td style="padding: 6px 0; color: #575163;">Attachment</td><td style="padding: 6px 0;"><a href="${safeAttachment}" style="color: #6D44B8;">${safeAttachment}</a></td></tr>` : ""}
                  </table>
                  <div style="background: #F7F5F2; border-left: 3px solid #6D44B8; border-radius: 8px; padding: 16px; white-space: pre-wrap; color: #28252D;">${safeMessage}</div>
                </div>
              </div>
            </div>
          `,
        });
        if (!internalRes.error) {
          internalEmailSent = true;
        } else {
          console.warn("[Resend Internal Email Error]:", internalRes.error.message);
        }
      } catch (err) {
        console.warn("[Resend Internal Email Exception]:", err);
      }

      // Email 2: User Confirmation Email
      try {
        const userRes = await resend.emails.send({
          from: emailFrom,
          to: [cleanEmail],
          subject: `We've received your message — Hirevix.`,
          text: [
            `Hi ${cleanName},`,
            ``,
            `We've received your message and our team will review it shortly.`,
            ``,
            `Support Ticket: ${ticketId}`,
            `Subject: ${cleanSubject}`,
            `Submitted: ${submittedAt} IST`,
            ``,
            `Thanks,`,
            `Hirevix Team`,
          ].join("\n"),
          html: `
            <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F7F5F2; padding: 28px 16px;">
              <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E6E1EC; border-radius: 16px; overflow: hidden;">
                <div style="background: #6D44B8; padding: 22px 28px; color: #FFFFFF;">
                  <div style="font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">hirevix<span style="color: #34D399;">.</span></div>
                  <div style="font-size: 13px; opacity: 0.9; margin-top: 4px;">Support Confirmation</div>
                </div>
                <div style="padding: 28px; color: #28252D; font-size: 14px; line-height: 1.65;">
                  <h2 style="font-size: 20px; font-weight: 700; margin: 0 0 12px; color: #28252D;">We've received your message</h2>
                  <p style="margin: 0 0 16px; color: #575163;">Hi ${safeName}, thank you for contacting Hirevix. Your enquiry has been logged and our team will respond to you at this email address.</p>
                  <div style="background: #EEE8FA; border: 1px solid #D4C6EE; border-radius: 12px; padding: 16px 18px; margin: 18px 0;">
                    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #5B34A3; font-weight: 600;">Support Ticket</div>
                    <div style="font-family: monospace; font-size: 20px; font-weight: 700; color: #6D44B8; margin-top: 4px;">${safeTicket}</div>
                  </div>
                  <p style="margin: 0 0 6px; font-size: 13px; color: #575163;"><strong>Subject:</strong> ${safeSubject}</p>
                  <p style="margin: 0 0 20px; font-size: 13px; color: #575163;"><strong>Submitted:</strong> ${safeDate} IST</p>
                  <p style="margin: 0; font-size: 13px; color: #28252D;">Thanks,<br/><strong>Hirevix Team</strong></p>
                </div>
              </div>
            </div>
          `,
        });
        if (!userRes.error) {
          userEmailSent = true;
        } else {
          console.warn("[Resend User Confirm Error]:", userRes.error.message);
        }
      } catch (err) {
        console.warn("[Resend User Confirm Exception]:", err);
      }
    }

    return NextResponse.json({
      success: true,
      ticket_id: ticketId,
      reference_id: ticketId,
      internal_email_sent: internalEmailSent,
      user_email_sent: userEmailSent,
      email_sent: internalEmailSent,
      message: "Your inquiry has been received.",
      submittedAt,
      status: "NEW",
      data: {
        reference_id: ticketId,
        full_name: cleanName,
        email: cleanEmail,
        category: normalizedCategory,
        subject: cleanSubject,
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
