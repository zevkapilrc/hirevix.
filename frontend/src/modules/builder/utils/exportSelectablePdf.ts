"use client";

import {
  fetchAuthoritativeStudioEntitlement,
  HIREVIX_STUDIO_WATERMARK_TEXT,
  computeEffectiveShowWatermark,
} from "../hooks/useStudioEntitlement";
import { getBackgroundMeta } from "@/src/modules/templates/registry/background-library";

const A4_W_PX = 794;
const A4_H_PX = 1123;
const A4_W_MM = 210;
const A4_H_MM = 297;

/**
 * Sanitizes Unicode typography into printable ASCII/Latin-1 for jsPDF's built-in Helvetica font
 * when writing the invisible selectable text layer (3 Tr), preserving all names, metrics, emails & URLs.
 */
export function normalizePdfSelectableText(raw: string): string {
  return raw
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, "-")
    .replace(/[\u2022\u25CF\u25E6\u2023\u00B7]/g, "-")
    .replace(/\u20B9/g, "Rs.")
    .replace(/[^\x20-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface TextRunEntry {
  text: string;
  xPx: number;
  baselineYPx: number;
  fontSizePx: number;
}

interface LinkRectEntry {
  url: string;
  xPx: number;
  yPx: number;
  wPx: number;
  hPx: number;
}

function collectSheetTextAndLinks(host: HTMLElement): {
  runs: TextRunEntry[];
  links: LinkRectEntry[];
  hostWidth: number;
  hostHeight: number;
} {
  const hostRect = host.getBoundingClientRect();
  const hostWidth = hostRect.width || A4_W_PX;
  const hostHeight = hostRect.height || A4_H_PX;

  const runs: TextRunEntry[] = [];
  const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);

  let current = walker.nextNode() as Text | null;
  while (current) {
    const rawText = current.textContent || "";
    const trimmed = normalizePdfSelectableText(rawText);
    const parentEl = current.parentElement;

    if (trimmed && parentEl) {
      const style = window.getComputedStyle(parentEl);
      if (style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || "1") > 0) {
        const fontSizePx = parseFloat(style.fontSize) || 11;
        try {
          const range = document.createRange();
          range.selectNodeContents(current);
          const rects = range.getClientRects();
          if (rects.length === 1) {
            const r = rects[0];
            if (r.width > 0.5 && r.height > 0.5) {
              runs.push({
                text: trimmed,
                xPx: Math.max(0, r.left - hostRect.left),
                baselineYPx: Math.max(fontSizePx * 0.85, r.top - hostRect.top + r.height * 0.82),
                fontSizePx,
              });
            }
          } else if (rects.length > 1) {
            // Split wrapped paragraphs roughly into proportional substrings matching each visual line rect
            const words = trimmed.split(" ");
            const totalW = Array.from(rects).reduce((acc, r) => acc + Math.max(1, r.width), 0);
            let cursor = 0;
            for (let ri = 0; ri < rects.length && cursor < words.length; ri++) {
              const r = rects[ri];
              const isLast = ri === rects.length - 1;
              const share = Math.max(1, Math.round((words.length * Math.max(1, r.width)) / totalW));
              const slice = isLast ? words.slice(cursor) : words.slice(cursor, cursor + share);
              cursor += slice.length;
              const lineStr = slice.join(" ").trim();
              if (lineStr && r.width > 0.5 && r.height > 0.5) {
                runs.push({
                  text: lineStr,
                  xPx: Math.max(0, r.left - hostRect.left),
                  baselineYPx: Math.max(fontSizePx * 0.85, r.top - hostRect.top + r.height * 0.82),
                  fontSizePx,
                });
              }
            }
          }
        } catch {
          // Ignore detached text nodes
        }
      }
    }

    current = walker.nextNode() as Text | null;
  }

  const links: LinkRectEntry[] = [];
  host.querySelectorAll("a[href]").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (!href || (!href.startsWith("http") && !href.startsWith("mailto:"))) return;
    const r = anchor.getBoundingClientRect();
    if (r.width > 1 && r.height > 1) {
      links.push({
        url: href,
        xPx: r.left - hostRect.left,
        yPx: r.top - hostRect.top,
        wPx: r.width,
        hPx: r.height,
      });
    }
  });

  return { runs, links, hostWidth, hostHeight };
}

/**
 * Generates an A4 multi-page PDF combining high-DPI raster fidelity (exact fonts, SVG backgrounds,
 * Tailwind layouts) with a synchronized invisible selectable text layer + clickable hyperlinks.
 */
export async function exportResumeSheetsToSelectablePdf(
  sourceSheets: HTMLElement[],
  filename: string,
  options?: { showWatermark?: boolean }
): Promise<void> {
  const [{ default: html2canvas }, jspdfMod, entitlement] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
    fetchAuthoritativeStudioEntitlement(true).catch(() => ({
      isPro: false,
      planId: "FREE",
      subscriptionState: "FREE",
      watermarkText: HIREVIX_STUDIO_WATERMARK_TEXT,
      fetchedAt: Date.now(),
      tokenSignature: "anon",
    })),
  ]);
  const JsPDFCtor = (jspdfMod as any).jsPDF || (jspdfMod as any).default;
  const mustShowWatermark = computeEffectiveShowWatermark(
    entitlement.isPro,
    options?.showWatermark !== undefined ? options.showWatermark : true
  );
  const watermarkLabel = entitlement.watermarkText || HIREVIX_STUDIO_WATERMARK_TEXT;

  const pdf = new JsPDFCtor({
    unit: "mm",
    format: "a4",
    orientation: "portrait",
    compress: true,
  });

  for (let i = 0; i < sourceSheets.length; i++) {
    const sheetEl = sourceSheets[i];
    const host = document.createElement("div");
    host.style.position = "fixed";
    host.style.left = "-99999px";
    host.style.top = "0";
    host.style.width = `${A4_W_PX}px`;
    host.style.minHeight = `${A4_H_PX}px`;
    host.style.backgroundColor = "#ffffff";
    host.style.zIndex = "-9999";
    host.style.pointerEvents = "none";

    const clone = sheetEl.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[data-html2pdf-ignore="true"], .print\\:hidden').forEach((el) => el.remove());

    // Tamper-proof Pro background entitlement guard on export
    if (!entitlement.isPro) {
      const bgLayer = clone.querySelector('[data-testid="resume-background-layer"]') as HTMLElement | null;
      const bgId = bgLayer?.getAttribute("data-bg-id");
      if (bgLayer && bgId && getBackgroundMeta(bgId).isPro) {
        bgLayer.setAttribute("data-bg-id", "plain");
        bgLayer.innerHTML = '<div style="width:100%;height:100%;background-color:#FFFFFF;"></div>';
      }
    }

    // Tamper-proof server-verified watermark enforcement inside PDF export clone
    const printPageEl = (clone.querySelector(".resume-print-page") || clone) as HTMLElement;
    const existingFooter = printPageEl.querySelector('[data-testid="resume-watermark-footer"]');
    if (mustShowWatermark) {
      if (!existingFooter) {
        const footerEl = document.createElement("footer");
        footerEl.setAttribute("data-testid", "resume-watermark-footer");
        footerEl.style.cssText =
          "position:relative;z-index:10;margin-top:16px;padding-top:8px;border-top:1px solid rgba(229,231,235,0.85);display:flex;align-items:center;justify-content:space-between;font-size:9.5px;letter-spacing:0.06em;color:#64748B;";
        const pageSpan = document.createElement("span");
        pageSpan.textContent = sourceSheets.length > 1 ? `Page ${i + 1} of ${sourceSheets.length}` : "";
        const brandSpan = document.createElement("span");
        brandSpan.style.cssText = "font-weight:600;color:#475569;";
        brandSpan.textContent = watermarkLabel;
        footerEl.appendChild(pageSpan);
        footerEl.appendChild(brandSpan);
        printPageEl.appendChild(footerEl);
      } else {
        const wmTextNode = existingFooter.querySelector('[data-testid="resume-watermark-text"]');
        if (wmTextNode) {
          wmTextNode.textContent = watermarkLabel;
        }
      }
    } else if (existingFooter) {
      existingFooter.querySelector('[data-testid="resume-watermark-text"]')?.remove();
    }
    clone.style.transform = "none";
    clone.style.margin = "0";
    clone.style.width = `${A4_W_PX}px`;
    clone.style.maxWidth = `${A4_W_PX}px`;
    clone.style.minHeight = `${A4_H_PX}px`;
    clone.style.boxShadow = "none";
    clone.style.border = "none";
    clone.style.backgroundColor = "#ffffff";

    host.appendChild(clone);
    document.body.appendChild(host);

    try {
      const { runs, links, hostWidth } = collectSheetTextAndLinks(host);
      const canvas = await html2canvas(host, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        width: A4_W_PX,
        windowWidth: A4_W_PX,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.98);
      const naturalMmH = (canvas.height / canvas.width) * A4_W_MM;
      const fitScale = naturalMmH > A4_H_MM ? A4_H_MM / naturalMmH : 1;
      const drawW = A4_W_MM * fitScale;
      const drawH = naturalMmH * fitScale;
      const offsetX = (A4_W_MM - drawW) / 2;

      if (i > 0) {
        pdf.addPage("a4", "portrait");
      }
      pdf.setFillColor(255, 255, 255);
      pdf.rect(0, 0, A4_W_MM, A4_H_MM, "F");
      pdf.addImage(imgData, "JPEG", offsetX, 0, drawW, drawH, undefined, "FAST");

      // Synchronized invisible selectable text layer (PDF 3 Tr) + real links
      const pxToMm = drawW / hostWidth;
      pdf.setFont("helvetica", "normal");

      for (const run of runs) {
        const pt = Math.max(5.5, Math.min(34, run.fontSizePx * pxToMm * 2.834645));
        const xMm = offsetX + run.xPx * pxToMm;
        const yMm = run.baselineYPx * pxToMm;
        if (yMm <= A4_H_MM && xMm >= 0 && xMm <= A4_W_MM) {
          pdf.setFontSize(pt);
          pdf.text(run.text, xMm, yMm, { renderingMode: "invisible", baseline: "alphabetic" });
        }
      }

      for (const lnk of links) {
        const xMm = offsetX + lnk.xPx * pxToMm;
        const yMm = lnk.yPx * pxToMm;
        const wMm = lnk.wPx * pxToMm;
        const hMm = lnk.hPx * pxToMm;
        if (yMm >= 0 && yMm <= A4_H_MM && wMm > 0.5 && hMm > 0.5) {
          pdf.link(xMm, yMm, wMm, hMm, { url: lnk.url });
        }
      }
    } finally {
      host.remove();
    }
  }

  pdf.save(filename);
}
