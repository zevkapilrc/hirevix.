import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
const FOUNDER_EMAIL = "zevkapilrc@gmail.com";
const emailFrom =
  process.env.EMAIL_FROM || "Hirevix <onboarding@resend.dev>";

function escapeHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const senderName = String(body?.senderName || "").trim();
    const senderEmail = String(body?.senderEmail || "").trim().toLowerCase();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      return NextResponse.json(
        { error: "Please enter your valid email address." },
        { status: 400 }
      );
    }
    if (subject.length < 3) {
      return NextResponse.json(
        { error: "Please enter a subject (at least 3 characters)." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter your message (at least 10 characters)." },
        { status: 400 }
      );
    }

    if (!resendApiKey) {
      return NextResponse.json(
        { error: "Email delivery is not configured on the server." },
        { status: 503 }
      );
    }

    const resend = new Resend(resendApiKey);
    const displayFrom = senderName
      ? `${senderName} <${senderEmail}>`
      : senderEmail;

    const sendRes = await resend.emails.send({
      from: emailFrom,
      to: [FOUNDER_EMAIL],
      replyTo: senderEmail,
      subject: `[Hirevix Founder Note] ${subject}`,
      text: [
        `Message to Founder (${FOUNDER_EMAIL})`,
        `From: ${displayFrom}`,
        `Subject: ${subject}`,
        ``,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Inter, -apple-system, sans-serif; background: #F7F5F2; padding: 24px 16px;">
          <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E6E1EC; border-radius: 16px; overflow: hidden;">
            <div style="background: #174C3C; padding: 20px 24px; color: #FFFFFF;">
              <div style="font-size: 18px; font-weight: 700;">hirevix<span style="color: #34D399;">.</span> &middot; Note to Founder</div>
            </div>
            <div style="padding: 24px; color: #28252D; font-size: 14px; line-height: 1.6;">
              <p style="margin: 0 0 8px;"><strong>From:</strong> ${escapeHtml(displayFrom)}</p>
              <p style="margin: 0 0 8px;"><strong>To:</strong> ${FOUNDER_EMAIL}</p>
              <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
              <div style="background: #F7F5F2; border-left: 3px solid #174C3C; border-radius: 8px; padding: 14px; white-space: pre-wrap;">${escapeHtml(message)}</div>
            </div>
          </div>
        </div>
      `,
    });

    if (sendRes.error) {
      return NextResponse.json(
        { error: sendRes.error.message || "Failed to send message." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to send message to founder." },
      { status: 500 }
    );
  }
}
