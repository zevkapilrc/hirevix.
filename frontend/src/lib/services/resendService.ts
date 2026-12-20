// ═══════════════════════════════════════════════════════════════
// resendService - Backend-Backed Email Dispatch Client
// Routes transactional emails through Hirevix's centralized FastAPI
// Resend service (/api/v1/email/*) without client-side stubs or secrets.
// ═══════════════════════════════════════════════════════════════

import { auth } from "@/src/lib/firebase";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export type EmailTemplate =
  | "welcome"
  | "resume_delivery"
  | "password_reset_notice";

export interface SendResumeEmailPayload {
  documentType?: string;
  documentTitle?: string;
  resumeId?: string;
  analysisId?: string;
  downloadUrl?: string;
  pdfBase64?: string;
  filename?: string;
}

async function getBearerHeader(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  try {
    const token = await auth.currentUser?.getIdToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    // Unauthenticated requests fail cleanly on protected backend routes
  }
  return headers;
}

export async function sendWelcomeEmail(): Promise<{ success: boolean; status?: string; logId?: string }> {
  try {
    const headers = await getBearerHeader();
    if (!headers.Authorization) return { success: false, status: "UNAUTHENTICATED" };

    const res = await fetch(`${BACKEND_URL}/api/v1/email/auth/welcome`, {
      method: "POST",
      headers,
    });
    const data = await res.json().catch(() => ({}));
    return { success: Boolean(res.ok && data.success), status: data.status, logId: data.log_id };
  } catch (err) {
    console.warn("[resendService] Welcome email error:", err);
    return { success: false, status: "NETWORK_ERROR" };
  }
}

export async function sendResumeDeliveryEmail(
  payload: SendResumeEmailPayload
): Promise<{ success: boolean; status?: string; logId?: string; error?: string }> {
  try {
    const headers = await getBearerHeader();
    if (!headers.Authorization) {
      return { success: false, status: "UNAUTHENTICATED", error: "Please sign in first." };
    }

    const res = await fetch(`${BACKEND_URL}/api/v1/email/send-resume`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        document_type: payload.documentType || "Resume",
        document_title: payload.documentTitle || "Hirevix Resume",
        resume_id: payload.resumeId || null,
        analysis_id: payload.analysisId || null,
        download_url: payload.downloadUrl || null,
        pdf_base64: payload.pdfBase64 || null,
        filename: payload.filename || "Hirevix-Resume.pdf",
      }),
    });
    const data = await res.json().catch(() => ({}));
    return {
      success: Boolean(res.ok && data.success),
      status: data.status,
      logId: data.log_id,
      error: data.detail || data.error,
    };
  } catch (err: any) {
    return { success: false, status: "NETWORK_ERROR", error: err?.message || "Network error" };
  }
}

export const resendService = { sendWelcomeEmail, sendResumeDeliveryEmail };
export default resendService;
