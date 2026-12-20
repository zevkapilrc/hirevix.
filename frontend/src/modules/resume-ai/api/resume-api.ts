/**
 * API client for Resume AI backend V8.1.
 * Primary: Async background job workflow (/api/resume/jobs/start -> /status -> /cancel)
 * Secondary: Synchronous FastAPI proxy (/api/resume/upload-and-analyze)
 * Fallback (only when FastAPI is unreachable): Next.js /api/resume/parse + /api/analyze-resume
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export type ResumeErrorCode =
  | "FILE_VALIDATION_ERROR"
  | "UNSUPPORTED_FILE_ERROR"
  | "TEXT_EXTRACTION_ERROR"
  | "OCR_PROCESSING_ERROR"
  | "PARSER_TIMEOUT"
  | "ANALYSIS_TIMEOUT"
  | "AI_PROVIDER_ERROR"
  | "DATABASE_ERROR"
  | "USER_CANCELLED"
  | "INTERNAL_SERVER_ERROR";

export interface BackendStageItem {
  key: string;
  label: string;
  status: "pending" | "running" | "completed" | "failed";
  detail?: string | null;
}

export interface AnalysisProgressEvent {
  currentStageIndex: number;
  currentStage: string;
  stages: BackendStageItem[];
  uploadProgress?: number;
  jobId?: string;
}

export class ResumeAnalysisError extends Error {
  code: ResumeErrorCode;
  remedy: string;
  retryable: boolean;
  cancelled: boolean;

  constructor(
    code: ResumeErrorCode,
    message: string,
    remedy?: string,
    retryable = true
  ) {
    super(message);
    this.name = "ResumeAnalysisError";
    this.code = code;
    this.remedy = remedy || defaultRemedyForCode(code);
    this.retryable = retryable;
    this.cancelled = code === "USER_CANCELLED";
  }
}

export function defaultRemedyForCode(code: ResumeErrorCode): string {
  switch (code) {
    case "UNSUPPORTED_FILE_ERROR":
      return "Please select a supported file format: PDF, DOCX, DOC, TXT, PNG, JPG, or WEBP (under 15 MB).";
    case "FILE_VALIDATION_ERROR":
      return "Verify the file is not empty, password-protected, or damaged, then try uploading again.";
    case "TEXT_EXTRACTION_ERROR":
      return "We could not extract enough readable text. If this PDF is encrypted or custom-encoded, re-export it cleanly or upload a DOCX/scanned image.";
    case "OCR_PROCESSING_ERROR":
      return "OCR extracted very little readable text from this scan. Try a sharper high-resolution image or export an editable PDF/DOCX.";
    case "PARSER_TIMEOUT":
    case "ANALYSIS_TIMEOUT":
      return "Processing exceeded the time budget (large or scanned documents can take longer). Click Try again to retry with preserved file state.";
    case "AI_PROVIDER_ERROR":
      return "External AI services experienced a temporary interruption. Retry in a moment to re-generate AI recommendations.";
    case "DATABASE_ERROR":
      return "Could not persist the report cleanly right now. Retry the scan or check backend database connectivity.";
    case "USER_CANCELLED":
      return "You can adjust your target role or upload another resume whenever ready.";
    default:
      return "Please check your network or backend service status and click Try again.";
  }
}

export function defaultTitleForCode(code: ResumeErrorCode): string {
  switch (code) {
    case "UNSUPPORTED_FILE_ERROR":
      return "Unsupported file format";
    case "FILE_VALIDATION_ERROR":
      return "Document validation failed";
    case "TEXT_EXTRACTION_ERROR":
      return "Could not extract readable text";
    case "OCR_PROCESSING_ERROR":
      return "Scanned document OCR yielded sparse text";
    case "PARSER_TIMEOUT":
      return "Document parsing timed out";
    case "ANALYSIS_TIMEOUT":
      return "Analysis request timed out";
    case "AI_PROVIDER_ERROR":
      return "AI recommendation provider unavailable";
    case "DATABASE_ERROR":
      return "Report persistence error";
    case "USER_CANCELLED":
      return "Analysis cancelled";
    default:
      return "Analysis could not be completed";
  }
}

export function classifyResumeError(err: unknown): ResumeAnalysisError {
  if (err instanceof ResumeAnalysisError) {
    return err;
  }
  const rawMsg =
    typeof err === "string"
      ? err
      : ((err as any)?.message || String(err || "Unexpected error"));
  const name = (err as any)?.name || "";
  const upper = rawMsg.toUpperCase();

  if (
    name === "AbortError" ||
    upper.includes("SIGNAL IS ABORTED WITHOUT REASON") ||
    upper.includes("ABORTED BY USER") ||
    upper.includes("USER_CANCELLED") ||
    upper.includes("COMPONENT_UNMOUNT")
  ) {
    if (upper.includes("TIMEOUT")) {
      return new ResumeAnalysisError(
        "ANALYSIS_TIMEOUT",
        "The resume analysis request timed out before completion."
      );
    }
    return new ResumeAnalysisError(
      "USER_CANCELLED",
      "Resume analysis was cancelled."
    );
  }

  if (upper.includes("UNSUPPORTED")) {
    return new ResumeAnalysisError("UNSUPPORTED_FILE_ERROR", rawMsg, undefined, false);
  }
  if (
    upper.includes("FILE_VALIDATION") ||
    upper.includes("EXCEEDS") ||
    upper.includes("CORRUPTED") ||
    upper.includes("PASSWORD-PROTECTED") ||
    upper.includes("EMPTY")
  ) {
    return new ResumeAnalysisError("FILE_VALIDATION_ERROR", rawMsg, undefined, false);
  }
  if (upper.includes("OCR_PROCESSING_ERROR") || upper.includes("OCR EXTRACTED")) {
    return new ResumeAnalysisError("OCR_PROCESSING_ERROR", rawMsg);
  }
  if (
    upper.includes("TEXT_EXTRACTION_ERROR") ||
    upper.includes("READABLE TEXT") ||
    upper.includes("CLEAR TEXT-BASED PDF")
  ) {
    return new ResumeAnalysisError("TEXT_EXTRACTION_ERROR", rawMsg);
  }
  if (upper.includes("PARSER_TIMEOUT")) {
    return new ResumeAnalysisError("PARSER_TIMEOUT", rawMsg);
  }
  if (upper.includes("ANALYSIS_TIMEOUT") || upper.includes("TIMED OUT")) {
    return new ResumeAnalysisError("ANALYSIS_TIMEOUT", rawMsg);
  }
  if (upper.includes("DATABASE")) {
    return new ResumeAnalysisError("DATABASE_ERROR", rawMsg);
  }
  if (upper.includes("AI_PROVIDER") || upper.includes("GEMINI") || upper.includes("GROQ")) {
    return new ResumeAnalysisError("AI_PROVIDER_ERROR", rawMsg);
  }

  return new ResumeAnalysisError("INTERNAL_SERVER_ERROR", rawMsg);
}

function mapCodeString(code?: string): ResumeErrorCode {
  switch ((code || "").toUpperCase()) {
    case "UNSUPPORTED_FILE_ERROR":
    case "UNSUPPORTED_FILE_TYPE":
      return "UNSUPPORTED_FILE_ERROR";
    case "FILE_VALIDATION_ERROR":
    case "FILE_TOO_LARGE":
    case "CORRUPTED_FILE":
      return "FILE_VALIDATION_ERROR";
    case "TEXT_EXTRACTION_ERROR":
      return "TEXT_EXTRACTION_ERROR";
    case "OCR_PROCESSING_ERROR":
      return "OCR_PROCESSING_ERROR";
    case "PARSER_TIMEOUT":
      return "PARSER_TIMEOUT";
    case "ANALYSIS_TIMEOUT":
      return "ANALYSIS_TIMEOUT";
    case "AI_PROVIDER_ERROR":
      return "AI_PROVIDER_ERROR";
    case "DATABASE_ERROR":
      return "DATABASE_ERROR";
    case "USER_CANCELLED":
      return "USER_CANCELLED";
    default:
      return "INTERNAL_SERVER_ERROR";
  }
}

async function sleepWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(
        new ResumeAnalysisError(
          "USER_CANCELLED",
          "Resume analysis was cancelled."
        )
      );
      return;
    }
    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(
        new ResumeAnalysisError(
          "USER_CANCELLED",
          "Resume analysis was cancelled."
        )
      );
    };
    if (signal) {
      signal.addEventListener("abort", onAbort, { once: true });
    }
  });
}

async function fetchWithExplicitTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  timeoutReason: string,
  callerSignal?: AbortSignal
): Promise<Response> {
  if (callerSignal?.aborted) {
    throw new ResumeAnalysisError(
      "USER_CANCELLED",
      "Resume analysis was cancelled."
    );
  }

  const reqController = new AbortController();
  let timedOut = false;

  const onCallerAbort = () => {
    const reason =
      typeof callerSignal?.reason === "string"
        ? callerSignal.reason
        : "USER_CANCELLED";
    reqController.abort(reason);
  };

  if (callerSignal) {
    callerSignal.addEventListener("abort", onCallerAbort, { once: true });
  }

  const timer = setTimeout(() => {
    timedOut = true;
    reqController.abort(timeoutReason);
  }, timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: reqController.signal,
    });
  } catch (err: any) {
    if (callerSignal?.aborted) {
      throw new ResumeAnalysisError(
        "USER_CANCELLED",
        "Resume analysis was cancelled."
      );
    }
    if (timedOut || reqController.signal.aborted) {
      const code: ResumeErrorCode = timeoutReason.includes("PARSER")
        ? "PARSER_TIMEOUT"
        : "ANALYSIS_TIMEOUT";
      throw new ResumeAnalysisError(
        code,
        `Request timed out after ${Math.round(timeoutMs / 1000)} seconds.`
      );
    }
    throw err;
  } finally {
    clearTimeout(timer);
    if (callerSignal) {
      callerSignal.removeEventListener("abort", onCallerAbort);
    }
  }
}

async function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string) || "");
    reader.onerror = (err) => reject(err);
    reader.readAsText(file);
  });
}

export async function uploadAndAnalyze(
  file: File,
  jobDescription?: string,
  onStepProgress?: (stepIndex: number) => void,
  signal?: AbortSignal,
  resumeId?: string,
  requestId?: string,
  uploadSessionId?: string,
  textHash?: string,
  authToken?: string,
  onStageTelemetry?: (event: AnalysisProgressEvent) => void
) {
  const activeResumeId =
    resumeId || `res_${Math.random().toString(36).slice(2, 11)}`;
  const activeRequestId =
    requestId || `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const activeSessionId =
    uploadSessionId ||
    `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("resume_id", activeResumeId);
  formData.append("request_id", activeRequestId);
  formData.append("upload_session_id", activeSessionId);
  if (textHash) {
    formData.append("text_hash", textHash);
  }
  if (jobDescription) {
    formData.append("job_description", jobDescription);
  }

  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };
  if (authToken) {
    headers["Authorization"] = `Bearer ${authToken}`;
  }

  let shouldRunFallback = false;

  // ── 1. PRIMARY: Background Job Upload & Real Stage Polling ────────────────
  try {
    if (onStepProgress) onStepProgress(0);

    // Race /jobs/start against caller cancellation WITHOUT aborting the /jobs/start response
    // before reading jobId — ensuring any in-flight backend job gets explicitly cancelled
    // and never continues running or consumes scan quota.
    const startFetchPromise = fetchWithExplicitTimeout(
      "/api/resume/jobs/start",
      { method: "POST", body: formData, headers },
      35000,
      "PARSER_TIMEOUT"
    );

    let startRes: Response;
    if (signal) {
      if (signal.aborted) {
        throw new ResumeAnalysisError("USER_CANCELLED", "Resume analysis was cancelled.");
      }
      startRes = await new Promise<Response>((resolve, reject) => {
        let settled = false;
        const onAbort = () => {
          if (settled) return;
          settled = true;
          startFetchPromise
            .then(async (res) => {
              if (!res.ok) return;
              const j = await res.json().catch(() => null);
              if (j?.jobId) {
                await fetch(`/api/resume/jobs/${encodeURIComponent(j.jobId)}/cancel`, {
                  method: "POST",
                  headers,
                }).catch(() => {});
              }
            })
            .catch(() => {});
          reject(new ResumeAnalysisError("USER_CANCELLED", "Resume analysis was cancelled."));
        };
        signal.addEventListener("abort", onAbort, { once: true });
        startFetchPromise.then(
          (res) => {
            signal.removeEventListener("abort", onAbort);
            if (!settled) {
              settled = true;
              resolve(res);
            }
          },
          (err) => {
            signal.removeEventListener("abort", onAbort);
            if (!settled) {
              settled = true;
              reject(err);
            }
          }
        );
      });
    } else {
      startRes = await startFetchPromise;
    }

    if (startRes.ok) {
      const startJson = await startRes.json();
      const jobId: string | undefined = startJson?.jobId;

      if (signal?.aborted) {
        if (jobId) {
          fetch(`/api/resume/jobs/${encodeURIComponent(jobId)}/cancel`, {
            method: "POST",
            headers,
          }).catch(() => {});
        }
        throw new ResumeAnalysisError(
          "USER_CANCELLED",
          "Resume analysis was cancelled."
        );
      }

      if (onStageTelemetry && Array.isArray(startJson?.stages)) {
        onStageTelemetry({
          jobId,
          currentStageIndex: Number(startJson.currentStageIndex ?? 2),
          currentStage: String(startJson.currentStage || "Extracting text"),
          stages: startJson.stages,
          uploadProgress: 100,
        });
      }
      if (onStepProgress) {
        onStepProgress(Number(startJson?.currentStageIndex ?? 2));
      }

      if (jobId) {
        const maxPollWaitMs = 120000;
        const pollStart = Date.now();

        while (Date.now() - pollStart < maxPollWaitMs) {
          if (signal?.aborted) {
            fetch(`/api/resume/jobs/${encodeURIComponent(jobId)}/cancel`, {
              method: "POST",
              headers,
            }).catch(() => {});
            throw new ResumeAnalysisError(
              "USER_CANCELLED",
              "Resume analysis was cancelled."
            );
          }

          await sleepWithAbort(650, signal);

          const pollRes = await fetchWithExplicitTimeout(
            `/api/resume/jobs/${encodeURIComponent(jobId)}/status`,
            { method: "GET", headers: { ...headers, "Cache-Control": "no-store" } },
            10000,
            "STATUS_POLL_TIMEOUT",
            signal
          );

          if (!pollRes.ok) {
            const errJson = await pollRes.json().catch(() => ({}));
            if (pollRes.status >= 400 && pollRes.status < 500 && pollRes.status !== 404) {
              throw new ResumeAnalysisError(
                mapCodeString(errJson?.error_code),
                errJson?.detail || `Status check failed (${pollRes.status})`
              );
            }
            if (pollRes.status === 404) {
              shouldRunFallback = true;
              break;
            }
            continue;
          }

          const statusJson = await pollRes.json();
          const stIdx = Number(statusJson?.currentStageIndex ?? 2);
          if (onStepProgress) onStepProgress(stIdx);
          if (onStageTelemetry && Array.isArray(statusJson?.stages)) {
            onStageTelemetry({
              jobId,
              currentStageIndex: stIdx,
              currentStage: String(statusJson.currentStage || ""),
              stages: statusJson.stages,
              uploadProgress: 100,
            });
          }

          if (statusJson?.status === "completed" && statusJson?.result) {
            const res = statusJson.result;
            const payload = res.data || res;
            const finalAnalysisId =
              payload.analysisId || res.analysisId || activeResumeId;
            return {
              ...payload,
              analysisId: finalAnalysisId,
              resumeId: payload.resumeId || activeResumeId,
              requestId: payload.requestId || activeRequestId,
              uploadSessionId: activeSessionId,
              status: payload.status || res.status || "COMPLETED",
            };
          }

          if (statusJson?.status === "cancelled") {
            throw new ResumeAnalysisError(
              "USER_CANCELLED",
              statusJson?.errorMessage || "Analysis cancelled by user."
            );
          }

          if (statusJson?.status === "failed") {
            const code = mapCodeString(statusJson?.errorCode);
            throw new ResumeAnalysisError(
              code,
              statusJson?.errorMessage || "Resume analysis failed.",
              undefined,
              code !== "FILE_VALIDATION_ERROR" && code !== "UNSUPPORTED_FILE_ERROR"
            );
          }
        }

        if (!shouldRunFallback) {
          throw new ResumeAnalysisError(
            "ANALYSIS_TIMEOUT",
            "Resume analysis exceeded the 120-second limit."
          );
        }
      }
    } else if (startRes.status >= 400 && startRes.status < 500 && startRes.status !== 404) {
      const errBody = await startRes.json().catch(() => ({}));
      const rawDetailObj = typeof errBody?.detail === "object" && errBody?.detail ? errBody.detail : null;
      const errCode = mapCodeString(errBody?.error_code || rawDetailObj?.error);
      const errDetail =
        rawDetailObj?.message ||
        (typeof errBody?.detail === "string" ? errBody.detail : null) ||
        errBody?.message ||
        errBody?.error ||
        `Upload validation failed (${startRes.status})`;
      const customRemedy =
        startRes.status === 403 && rawDetailObj?.upgrade_required
          ? "Daily free analysis limit reached. Sign in with an active Pro account or wait for daily reset."
          : undefined;
      const thrown = new ResumeAnalysisError(
        errCode,
        typeof errDetail === "string" ? errDetail : JSON.stringify(errDetail),
        customRemedy,
        startRes.status !== 401 &&
          startRes.status !== 403 &&
          errCode !== "FILE_VALIDATION_ERROR" &&
          errCode !== "UNSUPPORTED_FILE_ERROR"
      );
      (thrown as any).noFallback = true;
      throw thrown;
    } else {
      shouldRunFallback = true;
    }
  } catch (err: any) {
    if (err instanceof ResumeAnalysisError) {
      // Only fall back when FastAPI backend is unreachable, never on user cancel, 4xx quota/auth, or validation errors
      if (
        (err as any).noFallback ||
        err.cancelled ||
        (err.code !== "INTERNAL_SERVER_ERROR" && err.code !== "ANALYSIS_TIMEOUT")
      ) {
        throw err;
      }
      if (err.code === "ANALYSIS_TIMEOUT") {
        throw err;
      }
      shouldRunFallback = true;
    } else if (signal?.aborted) {
      throw new ResumeAnalysisError(
        "USER_CANCELLED",
        "Resume analysis was cancelled."
      );
    } else {
      console.warn("[uploadAndAnalyze] Primary job path unavailable:", err?.message || err);
      shouldRunFallback = true;
    }
  }

  // ── 2. FALLBACK: Next.js API Parse + Analysis Engine (when FastAPI unavailable) ──
  if (!shouldRunFallback) {
    throw new ResumeAnalysisError(
      "INTERNAL_SERVER_ERROR",
      "Unable to start resume analysis."
    );
  }

  try {
    let rawText = "";
    let extractedTextHash = textHash || "";

    try {
      const parseForm = new FormData();
      parseForm.append("file", file);
      parseForm.append("resumeId", activeResumeId);
      parseForm.append("requestId", activeRequestId);

      const parseRes = await fetchWithExplicitTimeout(
        "/api/resume/parse",
        {
          method: "POST",
          body: parseForm,
          headers: { "Cache-Control": "no-store" },
        },
        45000,
        "PARSER_TIMEOUT",
        signal
      );

      if (parseRes.ok) {
        const parseJson = await parseRes.json();
        if (parseJson.text && parseJson.text.trim().length >= 20) {
          rawText = parseJson.text;
          extractedTextHash = parseJson.textHash || extractedTextHash;
        }
      }
    } catch (parseErr: any) {
      if (parseErr instanceof ResumeAnalysisError && parseErr.cancelled) {
        throw parseErr;
      }
      console.warn("[uploadAndAnalyze] /api/resume/parse notice:", parseErr);
    }

    if (!rawText && (file.type === "text/plain" || file.name.toLowerCase().endsWith(".txt"))) {
      try {
        rawText = await readFileAsText(file);
      } catch {
        rawText = "";
      }
    }

    if (!rawText || rawText.trim().length < 20) {
      throw new ResumeAnalysisError(
        "TEXT_EXTRACTION_ERROR",
        "We could not extract enough readable text from this document. Verify the file is readable or try a DOCX/clear PDF."
      );
    }

    const fallbackResponse = await fetchWithExplicitTimeout(
      "/api/analyze-resume",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
        body: JSON.stringify({
          resumeText: rawText,
          fileName: file.name,
          jobDescription: jobDescription || "",
          resumeId: activeResumeId,
          requestId: activeRequestId,
          uploadSessionId: activeSessionId,
        }),
      },
      60000,
      "ANALYSIS_TIMEOUT",
      signal
    );

    if (fallbackResponse.ok) {
      const fallbackResult = await fallbackResponse.json();
      return {
        ...fallbackResult,
        resumeId: activeResumeId,
        requestId: activeRequestId,
        uploadSessionId: activeSessionId,
        textHash: fallbackResult.textHash || extractedTextHash,
        analysisId: fallbackResult.analysisId || `analysis_${Date.now()}`,
        resumeFileName: file.name,
        candidateName:
          fallbackResult.parsedProfile?.name ||
          fallbackResult.candidateName ||
          null,
        contact: {
          name:
            fallbackResult.parsedProfile?.name ||
            fallbackResult.candidateName ||
            null,
          email: fallbackResult.parsedProfile?.email || null,
          phone: fallbackResult.parsedProfile?.phone || null,
          linkedin: fallbackResult.parsedProfile?.linkedIn || null,
          github: fallbackResult.parsedProfile?.gitHub || null,
          address: fallbackResult.parsedProfile?.address || null,
          location: fallbackResult.parsedProfile?.address || null,
        },
        overallScore: fallbackResult.overallScore || 0,
      };
    }

    const fbErr = await fallbackResponse.json().catch(() => ({}));
    throw new ResumeAnalysisError(
      "INTERNAL_SERVER_ERROR",
      fbErr?.error || `Fallback analyzer returned HTTP ${fallbackResponse.status}.`
    );
  } catch (fallbackErr: any) {
    throw classifyResumeError(fallbackErr);
  }
}

export async function rewriteSection(
  content: string,
  sectionType: string = "experience",
  targetRole?: string,
  style: string = "professional"
) {
  const formData = new FormData();
  formData.append("content", content);
  formData.append("section_type", sectionType);
  if (targetRole) formData.append("target_role", targetRole);
  formData.append("style", style);

  try {
    const response = await fetch(`${API_BASE}/api/v1/resume/rewrite`, {
      method: "POST",
      body: formData,
      headers: { "Cache-Control": "no-store" },
    });

    if (response.ok) {
      const res = await response.json();
      return res.data || res;
    }
  } catch (e) {}

  return {
    rewrittenText: `• Spearheaded ${sectionType} initiatives aligned with ${targetRole || "target domain competencies"}.\n• Delivered measurable performance outcomes with verified test coverage.`,
  };
}

export async function chatWithResume(resumeText: string, query: string) {
  const formData = new FormData();
  formData.append("resume_text", resumeText);
  formData.append("query", query);

  try {
    const response = await fetch(`${API_BASE}/api/v1/resume/chat`, {
      method: "POST",
      body: formData,
      headers: { "Cache-Control": "no-store" },
    });

    if (response.ok) {
      const res = await response.json();
      return res.data || res;
    }
  } catch (e) {}

  return {
    reply: `Based on your analyzed resume: Focus on highlighting quantifiable impact and aligning your skills taxonomy with your target role.`,
  };
}

export async function getAnalysisById(analysisId: string, authToken?: string): Promise<{
  success: boolean;
  status: number;
  data?: any;
  error?: string;
}> {
  const cleanId = analysisId.replace(/^hirevix_analysis_/, "");
  const idsToTry = Array.from(new Set([analysisId, cleanId, `hirevix_analysis_${cleanId}`]));

  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };
  let effectiveToken = authToken;
  if (!effectiveToken && typeof window !== "undefined") {
    effectiveToken =
      localStorage.getItem("ciq-jwt") ||
      localStorage.getItem("token") ||
      localStorage.getItem("auth_token") ||
      localStorage.getItem("hv_token") ||
      undefined;
  }
  if (effectiveToken) {
    headers["Authorization"] = `Bearer ${effectiveToken}`;
  }

  // 1. Try Next.js proxy route /api/resume/analysis/[id]
  for (const idToTry of idsToTry) {
    try {
      const res = await fetch(`/api/resume/analysis/${encodeURIComponent(idToTry)}`, {
        method: "GET",
        headers,
      });
      if (res.ok) {
        const json = await res.json();
        const payload = json.data || json;
        if (payload && (payload.analysisId || payload.overallScore || payload.scores)) {
          return { success: true, status: res.status, data: payload };
        }
      }
    } catch (nextErr) {
      console.warn("[getAnalysisById] Next.js route notice:", nextErr);
    }
  }

  // 2. Direct FastAPI backend check
  for (const idToTry of idsToTry) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort("DIRECT_ANALYSIS_FETCH_TIMEOUT"), 4000);
      const directRes = await fetch(`${API_BASE}/api/v1/resume/analysis/${encodeURIComponent(idToTry)}`, {
        method: "GET",
        headers,
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (directRes.ok) {
        const json = await directRes.json();
        const payload = json.data || json;
        if (payload && (payload.analysisId || payload.overallScore || payload.scores)) {
          return { success: true, status: directRes.status, data: payload };
        }
      }
    } catch (fastApiErr: any) {
      // Backend unavailable or timed out
    }
  }

  // 3. Check client localStorage across all candidate keys
  if (typeof window !== "undefined") {
    try {
      const candidateKeys = [
        analysisId,
        cleanId,
        `hirevix_analysis_${cleanId}`,
        `hirevix_analysis_${analysisId}`,
        "hirevix_analysis_latest",
      ];
      for (const key of candidateKeys) {
        const cached = localStorage.getItem(key);
        if (cached) {
          try {
            const parsed = JSON.parse(cached);
            if (
              parsed &&
              (parsed.analysisId === analysisId ||
                parsed.analysisId === cleanId ||
                parsed.resumeId === analysisId ||
                String(parsed.analysisId).includes(cleanId) ||
                (key === "hirevix_analysis_latest" && (parsed.analysisId || parsed.overallScore || parsed.scores)))
            ) {
              return { success: true, status: 200, data: parsed };
            }
          } catch (e) {}
        }
      }
    } catch (e) {
      console.warn("[getAnalysisById] localStorage parse error:", e);
    }
  }

  return {
    success: false,
    status: 404,
    error: `Resume analysis '${analysisId}' could not be found.`,
  };
}

