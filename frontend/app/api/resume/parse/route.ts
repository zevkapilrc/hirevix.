import { NextResponse } from "next/server";
import mammoth from "mammoth";
import WordExtractor from "word-extractor";
import crypto from "crypto";

export const dynamic = "force-dynamic";

function normalizeText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function computeTextHash(text: string): string {
  return crypto.createHash("sha256").update(normalizeText(text), "utf8").digest("hex");
}

async function extractPdfText(buffer: Buffer): Promise<string> {
  // Strategy 1: pdf-parse v2 (Class API) or v1 (Function API)
  try {
    const pdfModule = require("pdf-parse");
    if (typeof pdfModule === "function") {
      const result = await pdfModule(buffer);
      if (result && result.text && result.text.trim().length > 20) {
        return result.text;
      }
    } else if (pdfModule && pdfModule.PDFParse) {
      const parser = new pdfModule.PDFParse({ data: new Uint8Array(buffer), verbosity: 0 });
      await parser.load();
      const textRes = await parser.getText();
      const extracted = typeof textRes === "string" ? textRes : (textRes?.text || "");
      if (extracted && extracted.trim().length > 20) {
        return extracted;
      }
    }
  } catch (pdfParseErr) {
    console.warn("[resume/parse] pdf-parse library error, falling back:", pdfParseErr);
  }

  // Strategy 2: Native PDF stream unescape extractor
  return extractTextFromPdfBuffer(buffer);
}

function extractTextFromPdfBuffer(buffer: Buffer): string {
  const raw = buffer.toString("utf-8", 0, Math.min(buffer.length, 3000000));
  const btBlocks = raw.match(/BT[\s\S]*?ET/g) || [];
  let extracted = "";

  for (const block of btBlocks) {
    const stringMatches = block.match(/\((.*?)\)\s*T[jJ]/g) || [];
    for (const sm of stringMatches) {
      const match = sm.match(/\((.*?)\)/);
      if (match && match[1]) {
        const unescaped = match[1]
          .replace(/\\\( /g, "(")
          .replace(/\\\)/g, ")")
          .replace(/\\\\/g, "\\")
          .replace(/\\n/g, "\n")
          .replace(/\\r/g, "\r");
        extracted += unescaped + " ";
      }
    }
  }

  if (extracted.trim().length < 30) {
    const clean = raw
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " ")
      .replace(/\/[\w]+/g, " ")
      .replace(/<<[\s\S]*?>>/g, " ")
      .replace(/endobj|stream|endstream/g, " ")
      .replace(/[^\x20-\x7E\n\r\t]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (clean.length > 30) {
      extracted = clean;
    }
  }

  return extracted.trim();
}

/**
 * Gemini Multimodal Vision Document Extraction for Scanned PDFs and Images
 */
async function extractTextWithGeminiVision(buffer: Buffer, mimeType: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return "";

  const model = process.env.GEMINI_MODEL || "gemini-3.6-flash";
  const base64Data = buffer.toString("base64");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const prompt = `You are a high-precision document OCR and layout extraction engine.
Extract ALL text from this resume image or document verbatim.
Preserve complete section headers, full candidate names, contact details, dates, companies, education credentials, skills, project descriptions, and bullet points.
Never hallucinate or summarize. Return only the verbatim extracted text.`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType.startsWith("image/") ? mimeType : "application/pdf",
                  data: base64Data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.0,
          maxOutputTokens: 8192,
        },
      }),
    });

    if (res.ok) {
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }
  } catch (err) {
    console.warn("[resume/parse] Gemini vision extraction error:", err);
  }

  return "";
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const resumeId = (formData.get("resumeId") as string) || `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const requestId = (formData.get("requestId") as string) || `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const fileName = file.name || "resume.pdf";
    const fileType = file.type || "";
    const ext = fileName.split(".").pop()?.toLowerCase() || "";

    const buffer = Buffer.from(await file.arrayBuffer());
    let text = "";
    let isScanned = false;

    // 1. Plain Text (.txt)
    if (fileType === "text/plain" || ext === "txt") {
      text = buffer.toString("utf-8");
    }
    // 2. Image files (PNG, JPG, JPEG, WEBP)
    else if (fileType.startsWith("image/") || ["png", "jpg", "jpeg", "webp"].includes(ext)) {
      isScanned = true;
      const mime = fileType || (ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");
      text = await extractTextWithGeminiVision(buffer, mime);
    }
    // 3. PDF Document (.pdf)
    else if (fileType === "application/pdf" || ext === "pdf") {
      text = await extractPdfText(buffer);
      // If extracted text is sparse (< 40 words), trigger Multimodal Vision for scanned PDF
      if (!text || text.trim().split(/\s+/).length < 40) {
        console.log("[resume/parse] Sparse text in PDF. Triggering Gemini Multimodal Vision for scanned document...");
        const visionText = await extractTextWithGeminiVision(buffer, "application/pdf");
        if (visionText && visionText.trim().length > text.trim().length) {
          text = visionText;
          isScanned = true;
        }
      }
    }
    // 4. Word Document (.docx)
    else if (
      fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      ext === "docx"
    ) {
      try {
        const result = await mammoth.extractRawText({ buffer });
        text = result.value || "";
      } catch (docxErr) {
        console.warn("[resume/parse] mammoth docx extraction failed:", docxErr);
      }
    }
    // 5. Legacy Word Document (.doc)
    else if (fileType === "application/msword" || ext === "doc") {
      try {
        const extractor = new WordExtractor();
        const extracted = await extractor.extract(buffer);
        text = extracted.getBody() || "";
      } catch (docErr) {
        console.warn("[resume/parse] word-extractor failed, trying mammoth fallback:", docErr);
        try {
          const result = await mammoth.extractRawText({ buffer });
          text = result.value || "";
        } catch {}
      }
    }

    // 6. Generic Fallback
    if (!text || text.trim().length < 20) {
      const asciiClean = buffer.toString("utf-8").replace(/[^\x20-\x7E\n\r\t]/g, " ");
      if (asciiClean.trim().length > 30) {
        text = asciiClean;
      }
    }

    const normalized = normalizeText(text);
    const textHash = computeTextHash(normalized);

    console.log(
      `[TEXT EXTRACTED] resumeId: ${resumeId} | requestId: ${requestId} | textHash: ${textHash.slice(0, 16)} | chars: ${normalized.length} | scanned: ${isScanned}`
    );

    const rawPages = normalized.split(/\f|\n(?=Page \d+|\n\s*---\s*\n)/).map((p, idx) => ({
      pageNumber: idx + 1,
      text: p.trim(),
      lineCount: p.split("\n").filter(Boolean).length,
    }));

    return new NextResponse(
      JSON.stringify({
        text: normalized,
        textHash,
        resumeId,
        requestId,
        fileName,
        fileLength: normalized.length,
        fileType: fileType || ext,
        fileSize: buffer.length,
        isScanned,
        pageCount: Math.max(1, rawPages.length),
        pages: rawPages,
        extractedAt: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  } catch (error: any) {
    console.error("API Resume Parse Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to extract text from uploaded file" },
      { status: 500 }
    );
  }
}
