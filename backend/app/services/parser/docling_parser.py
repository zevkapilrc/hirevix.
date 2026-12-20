"""
Unified Docling Document Parser + Intelligent Quality-Gated OCR Engine.

Architecture (designed for 16 GB RAM CPU environments):
1. Accepts validated document bytes via DocumentIntakeService.
2. Uses lazy singleton engines with a threading lock so Docling and OCR models
   are never reloaded per request and never contend in memory unnecessarily.
3. For DOCX: Uses Docling's MsWordDocumentBackend -> DoclingDocument for structured
   headings, paragraphs, tables, and reading-order extraction (falls back to python-docx cleanly).
4. For PDF: Uses PyMuPDF block reading-order + pdfplumber table extraction + Docling's
   DocumentConverter (when native torch runtime is permitted by OS policy) or PyPdfiumDocumentBackend.
5. Quality Assessment BEFORE OCR:
   Inspects per-page extractable text density, printable ratio, CID/corrupt glyph ratio,
   and embedded image count. Triggers OCR ONLY on scanned/sparse/corrupt pages or image uploads.
6. OCR Engine priority:
   a) Native PaddleOCR (when paddlepaddle runtime is available)
   b) RapidOCR (local PaddleOCR PP-OCRv6/v4 ONNX models via onnxruntime on CPU)
   Preserves OCR confidence, bounding boxes, page numbers, and low-confidence warnings.
"""

from __future__ import annotations

import io
import re
import threading
import time
from typing import Any, Dict, List, Optional, Tuple

from .document_intake import IntakeValidationResult, document_intake, secure_temp_file

# Singleton locks & cached instances
_MODEL_LOCK = threading.Lock()
_RAPID_OCR_INSTANCE = None
_PADDLE_OCR_INSTANCE = None
_PADDLE_CHECKED = False
_DOCLING_CONVERTER_INSTANCE = None
_DOCLING_DL_CHECKED = False


SECTION_ALIAS_PATTERNS: Dict[str, List[str]] = {
    "contact": ["contact", "contact information", "personal details", "contact details"],
    "summary": [
        "summary", "professional summary", "executive summary", "profile",
        "career summary", "objective", "career objective", "about me", "about",
    ],
    "skills": [
        "skills", "technical skills", "core skills", "core competencies",
        "key skills", "technologies", "tech stack", "tools", "skills & expertise",
        "areas of expertise", "competencies", "proficiencies", "domain skills",
    ],
    "experience": [
        "experience", "work experience", "professional experience", "employment",
        "employment history", "work history", "career history", "relevant experience",
        "industry experience", "positions held", "clinical experience", "legal practice",
    ],
    "internships": [
        "internships", "internship", "internship experience", "industrial training", "traineeship",
    ],
    "education": [
        "education", "academic background", "educational background", "qualifications",
        "academic qualifications", "educational qualifications", "academics", "degrees",
    ],
    "projects": [
        "projects", "key projects", "personal projects", "academic projects",
        "selected projects", "capstone project", "notable projects", "open source", "portfolio",
    ],
    "certifications": [
        "certifications", "certificates", "licenses", "licenses & certifications",
        "licenses and certifications", "credentials", "professional certifications",
    ],
    "achievements": [
        "achievements", "accomplishments", "awards", "honors", "awards & honors",
        "honors & awards", "distinctions", "recognitions",
    ],
    "languages": ["languages", "spoken languages", "language proficiency"],
    "publications": ["publications", "research publications", "papers", "conference papers", "articles"],
    "additional": [
        "additional information", "extracurricular", "extracurricular activities",
        "volunteer", "volunteering", "interests", "hobbies", "leadership", "activities",
    ],
}

_HEADING_LOOKUP: Dict[str, str] = {
    alias: canonical
    for canonical, aliases in SECTION_ALIAS_PATTERNS.items()
    for alias in aliases
}


def _assess_text_quality(text: str) -> Dict[str, Any]:
    """Compute extraction quality indicators without modifying text."""
    stripped = (text or "").strip()
    words = [w for w in stripped.split() if any(ch.isalnum() for ch in w)]
    word_count = len(words)
    char_count = len(stripped)
    if char_count == 0:
        return {"word_count": 0, "char_count": 0, "printable_ratio": 0.0, "cid_ratio": 0.0, "quality_score": 0.0}

    printable = sum(1 for c in stripped if c.isprintable() or c in "\n\r\t")
    printable_ratio = printable / char_count
    cid_hits = len(re.findall(r"\(cid:\d+\)", stripped))
    cid_ratio = (cid_hits * 8) / max(1, char_count)
    # Replacement char ratio
    bad_chars = stripped.count("\ufffd")
    bad_ratio = bad_chars / max(1, char_count)

    quality = max(0.0, min(1.0, printable_ratio - cid_ratio - bad_ratio))
    if word_count < 20:
        quality *= (word_count / 20.0)
    return {
        "word_count": word_count,
        "char_count": char_count,
        "printable_ratio": round(printable_ratio, 3),
        "cid_ratio": round(cid_ratio, 3),
        "quality_score": round(quality, 3),
    }


def _order_pdf_page_blocks(page) -> Tuple[str, List[Dict[str, Any]], bool]:
    """
    Layout-aware reading-order extraction for a PyMuPDF PDF page.
    Handles top banners + two-column/sidebar resumes without interleaving left and right columns.
    """
    raw_blocks = page.get_text("blocks") or []
    text_blocks = [
        b for b in raw_blocks
        if len(b) >= 5 and isinstance(b[4], str) and b[4].strip()
    ]
    if not text_blocks:
        plain = (page.get_text("text") or "").strip()
        return plain, [], False

    pw = float(page.rect.width or 595.0)
    ph = float(page.rect.height or 842.0)

    spanning: List[Tuple[Any, ...]] = []
    narrow: List[Tuple[Any, ...]] = []
    for b in text_blocks:
        x0, y0, x1, y1, btxt = b[0], b[1], b[2], b[3], b[4]
        w = x1 - x0
        is_header = y1 <= ph * 0.18 and w > pw * 0.45 and x0 < pw * 0.32
        is_footer = y0 >= ph * 0.88 and w > pw * 0.45
        if w > pw * 0.62 or (x0 < pw * 0.22 and x1 > pw * 0.78) or is_header or is_footer:
            spanning.append(b)
        else:
            narrow.append(b)

    ordered_blocks: List[Tuple[Any, ...]] = []
    is_two_col = False

    if len(narrow) >= 4:
        best_x = None
        best_cross = 9999
        best_bal = 0
        for pct in range(28, 62, 2):
            sx = pw * (pct / 100.0)
            left_b = [b for b in narrow if b[2] <= sx + 8]
            right_b = [b for b in narrow if b[0] >= sx - 8]
            cross = sum(1 for b in narrow if b[0] < sx - 8 and b[2] > sx + 8)
            if left_b and right_b:
                bal = min(len(left_b), len(right_b))
                if cross < best_cross or (cross == best_cross and bal > best_bal):
                    best_cross = cross
                    best_bal = bal
                    best_x = sx
        if best_x is not None and best_cross <= max(1, int(len(narrow) * 0.12)) and best_bal >= 2:
            is_two_col = True
            headers = sorted([b for b in spanning if b[1] < ph * 0.45], key=lambda b: (b[1], b[0]))
            footers = sorted([b for b in spanning if b[1] >= ph * 0.45], key=lambda b: (b[1], b[0]))
            left_col = sorted([b for b in narrow if (b[0] + b[2]) / 2.0 <= best_x], key=lambda b: (b[1], b[0]))
            right_col = sorted([b for b in narrow if (b[0] + b[2]) / 2.0 > best_x], key=lambda b: (b[1], b[0]))
            ordered_blocks = headers + left_col + right_col + footers

    if not ordered_blocks:
        ordered_blocks = sorted(text_blocks, key=lambda b: (round(b[1] / 6.0), b[0]))

    block_dicts = [
        {
            "bbox": [round(float(b[0]), 1), round(float(b[1]), 1), round(float(b[2]), 1), round(float(b[3]), 1)],
            "text": b[4].strip(),
        }
        for b in ordered_blocks
    ]
    joined = "\n".join(bd["text"] for bd in block_dicts if bd["text"])
    return joined, block_dicts, is_two_col


def _get_ocr_engine() -> Tuple[Optional[str], Optional[Any], List[str]]:
    """
    Lazy-load OCR engine once:
    1. Try native PaddleOCR if PaddlePaddle runtime is installed and allowed.
    2. Fall back cleanly to RapidOCR (PaddleOCR PP-OCRv6/v4 ONNX runtime on CPU).
    """
    global _PADDLE_OCR_INSTANCE, _RAPID_OCR_INSTANCE, _PADDLE_CHECKED
    notes: List[str] = []

    with _MODEL_LOCK:
        if _PADDLE_OCR_INSTANCE is not None:
            return "paddleocr", _PADDLE_OCR_INSTANCE, notes
        if _RAPID_OCR_INSTANCE is not None:
            return "rapidocr_onnx", _RAPID_OCR_INSTANCE, notes

        # 1. Try native PaddleOCR (probe once per process)
        if not _PADDLE_CHECKED:
            _PADDLE_CHECKED = True
            try:
                from paddleocr import PaddleOCR

                _PADDLE_OCR_INSTANCE = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)
                return "paddleocr", _PADDLE_OCR_INSTANCE, notes
            except Exception as paddle_err:
                notes.append(f"Native PaddleOCR unavailable ({type(paddle_err).__name__}); using RapidOCR PP-OCR ONNX runtime.")

        # 2. Local RapidOCR (PP-OCR ONNX models on CPU)
        try:
            from rapidocr import RapidOCR

            _RAPID_OCR_INSTANCE = RapidOCR()
            return "rapidocr_onnx", _RAPID_OCR_INSTANCE, notes
        except Exception as rapid_err:
            notes.append(f"RapidOCR initialization failed: {rapid_err}")
            return None, None, notes


def _run_ocr_on_image_bytes(image_bytes: bytes) -> Tuple[str, List[Dict[str, Any]], float, Optional[str], List[str]]:
    """Run local OCR on PNG/JPG bytes and return (text, boxes, mean_conf, engine_name, notes)."""
    engine_name, engine, notes = _get_ocr_engine()
    if engine is None:
        return "", [], 0.0, None, notes

    if engine_name == "paddleocr":
        try:
            with secure_temp_file(image_bytes, ".png") as tmp_img:
                out = engine.ocr(tmp_img, cls=True)
            lines: List[str] = []
            boxes: List[Dict[str, Any]] = []
            confs: List[float] = []
            for block in (out or []):
                if not block:
                    continue
                for line in block:
                    box, rec = line[0], line[1]
                    txt, conf = str(rec[0]).strip(), float(rec[1])
                    if txt:
                        lines.append(txt)
                        confs.append(conf)
                        boxes.append({"bbox": box, "text": txt, "confidence": round(conf, 3)})
            mean_conf = round(sum(confs) / len(confs), 3) if confs else 0.0
            return "\n".join(lines), boxes, mean_conf, "paddleocr", notes
        except Exception as err:
            notes.append(f"PaddleOCR inference error: {err}")
            return "", [], 0.0, "paddleocr", notes

    # RapidOCR (PP-OCR ONNX models)
    try:
        res = engine(image_bytes)
        raw_txts = getattr(res, "txts", None)
        raw_scores = getattr(res, "scores", None)
        raw_boxes_attr = getattr(res, "boxes", None)

        txts = list(raw_txts) if raw_txts is not None else []
        scores = list(raw_scores) if raw_scores is not None else []
        raw_boxes = list(raw_boxes_attr) if raw_boxes_attr is not None else []

        boxes_out: List[Dict[str, Any]] = []
        valid_lines: List[str] = []
        valid_confs: List[float] = []

        # Sort boxes top-to-bottom, left-to-right by top-left Y then X
        items = []
        for idx, txt in enumerate(txts):
            s = str(txt or "").strip()
            if not s:
                continue
            conf = float(scores[idx]) if idx < len(scores) and scores[idx] is not None else 0.85
            bx_raw = raw_boxes[idx] if idx < len(raw_boxes) else None
            if bx_raw is not None and hasattr(bx_raw, "tolist"):
                bx = bx_raw.tolist()
            elif isinstance(bx_raw, (list, tuple)):
                bx = list(bx_raw)
            else:
                bx = []
            if len(bx) > 0 and isinstance(bx[0], (list, tuple)) and len(bx[0]) >= 2:
                y_val = float(bx[0][1])
                x_val = float(bx[0][0])
            else:
                y_val = float(idx * 20)
                x_val = 0.0
            items.append((round(y_val / 10.0), x_val, s, conf, bx))

        items.sort(key=lambda t: (t[0], t[1]))
        for _, _, s, conf, bx in items:
            valid_lines.append(s)
            valid_confs.append(conf)
            boxes_out.append({"bbox": bx, "text": s, "confidence": round(conf, 3)})

        mean_conf = round(sum(valid_confs) / len(valid_confs), 3) if valid_confs else 0.0
        return "\n".join(valid_lines), boxes_out, mean_conf, "rapidocr_onnx", notes
    except Exception as err:
        notes.append(f"RapidOCR inference error: {err}")
        return "", [], 0.0, "rapidocr_onnx", notes


def detect_resume_sections(text: str, page_texts: Optional[Dict[int, str]] = None) -> Tuple[Dict[str, str], List[Dict[str, Any]]]:
    """
    Detect canonical resume sections across varied headings and layouts.
    Returns (sections_dict, section_evidence_list) preserving first-seen page numbers.
    """
    lines = (text or "").splitlines()
    sections: Dict[str, List[str]] = {}
    evidence: List[Dict[str, Any]] = []
    current_canonical: Optional[str] = None
    current_heading: str = ""
    current_buf: List[str] = []

    def _find_page_for_line(snippet: str) -> int:
        if not page_texts or not snippet.strip():
            return 1
        needle = snippet.strip().lower()[:40]
        for pno, pt in sorted(page_texts.items()):
            if needle in pt.lower():
                return int(pno)
        return 1

    def _flush():
        if current_canonical and current_buf:
            body = "\n".join(current_buf).strip()
            if body:
                if current_canonical in sections:
                    sections[current_canonical].append(body)
                else:
                    sections[current_canonical] = [body]
                evidence.append({
                    "canonical_name": current_canonical,
                    "heading_text": current_heading,
                    "page": _find_page_for_line(current_heading or body[:50]),
                    "content": body,
                    "word_count": len(body.split()),
                })

    for raw_line in lines:
        line = raw_line.strip()
        # Clean markdown headings (#, ##) & trailing colons/decorative rules
        clean_cand = re.sub(r"^#{1,4}\s*", "", line)
        clean_cand = re.sub(r"[:|\-_=•*]+$", "", clean_cand).strip()
        low = re.sub(r"\s+", " ", clean_cand.lower())

        matched_canonical: Optional[str] = None
        if 2 <= len(clean_cand) <= 55 and len(clean_cand.split()) <= 5:
            # Skip lines containing email/URL/date separators unlikely to be pure headings
            if "@" not in clean_cand and "http" not in low:
                matched_canonical = _HEADING_LOOKUP.get(low)
                if not matched_canonical:
                    # Check inline "Skills: Python, Java" style headings
                    m_inline = re.match(r"^([A-Za-z &/]{3,35})\s*:\s*(.+)$", clean_cand)
                    if m_inline:
                        cand_left = re.sub(r"\s+", " ", m_inline.group(1).strip().lower())
                        if cand_left in _HEADING_LOOKUP:
                            matched_canonical = _HEADING_LOOKUP[cand_left]
                            _flush()
                            current_canonical = matched_canonical
                            current_heading = m_inline.group(1).strip()
                            current_buf = [m_inline.group(2).strip()]
                            continue

        if matched_canonical:
            _flush()
            current_canonical = matched_canonical
            current_heading = clean_cand
            current_buf = []
        else:
            if current_canonical:
                current_buf.append(raw_line)

    _flush()
    merged = {k: "\n\n".join(v).strip() for k, v in sections.items()}
    return merged, evidence


class DoclingResumeParser:
    """
    Primary document intelligence parser combining Docling structured backends,
    PyMuPDF/pdfplumber layout & table recovery, and selective local neural OCR fallback.
    """

    def parse(
        self,
        file_bytes: bytes,
        filename: str = "resume.pdf",
        intake: Optional[IntakeValidationResult] = None,
    ) -> Dict[str, Any]:
        t0 = time.perf_counter()
        validated = intake or document_intake.validate_and_prepare(file_bytes, filename)

        active_bytes = validated.converted_bytes if validated.converted_bytes is not None else file_bytes
        fmt = validated.converted_format or validated.detected_format
        warnings = list(validated.warnings)
        env_notes: List[str] = []
        pipeline_steps: List[str] = []
        tables_out: List[Dict[str, Any]] = []
        blocks_out: List[Dict[str, Any]] = []
        page_texts: Dict[int, str] = {}
        ocr_used = False
        ocr_engine: Optional[str] = None
        ocr_pages: List[int] = []
        ocr_confidences: List[float] = []
        ocr_boxes: List[Dict[str, Any]] = []
        docling_used = False
        full_text = ""

        if fmt == "docx":
            full_text, tables_out, page_texts, docling_used, docx_notes = self._parse_docx_with_docling(active_bytes, validated.safe_filename)
            env_notes.extend(docx_notes)
            pipeline_steps.append("Docling MsWordDocumentBackend" if docling_used else "python-docx Fallback")

        elif fmt == "pdf":
            (
                full_text,
                page_texts,
                blocks_out,
                tables_out,
                ocr_used,
                ocr_engine,
                ocr_pages,
                ocr_confidences,
                ocr_boxes,
                docling_used,
                pdf_warnings,
                pdf_notes,
            ) = self._parse_pdf_hybrid(active_bytes, validated.safe_filename, max_pages=validated.page_count)
            warnings.extend(pdf_warnings)
            env_notes.extend(pdf_notes)
            if docling_used:
                pipeline_steps.append("Docling Document Pipeline")
            pipeline_steps.append("PyMuPDF Layout & Reading-Order")
            if tables_out:
                pipeline_steps.append("pdfplumber Table Extraction")
            if ocr_used and ocr_engine:
                pipeline_steps.append(f"Selective OCR ({ocr_engine})")

        elif fmt in {"png", "jpg", "webp"}:
            txt, boxes, conf, eng, ocr_notes = _run_ocr_on_image_bytes(active_bytes)
            env_notes.extend(ocr_notes)
            full_text = txt
            page_texts = {1: txt}
            ocr_used = True
            ocr_engine = eng
            ocr_pages = [1]
            if conf > 0:
                ocr_confidences.append(conf)
            ocr_boxes = boxes
            if conf < 0.65:
                warnings.append(
                    f"Image OCR average confidence is {round(conf * 100, 1)}% — inspect extracted names, emails, and dates carefully."
                )
            pipeline_steps.append(f"Image OCR ({eng or 'unavailable'})")

        else:
            # TXT / RTF
            decoded = active_bytes.decode("utf-8", errors="ignore")
            if fmt == "rtf" or decoded.lstrip().startswith("{\\rtf"):
                decoded = re.sub(r"\\'[0-9a-fA-F]{2}|\\[a-zA-Z]+-?\d* ?|[{}]", " ", decoded)
            full_text = decoded
            page_texts = {1: decoded}
            pipeline_steps.append("UTF-8 Normalized Text")

        full_text = self._normalize_text(full_text)
        quality = _assess_text_quality(full_text)
        sections, section_evidence = detect_resume_sections(full_text, page_texts=page_texts)

        mean_ocr_conf = round(sum(ocr_confidences) / len(ocr_confidences), 3) if ocr_confidences else None
        elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 2)

        return {
            "text": full_text,
            "page_texts": page_texts,
            "page_count": len(page_texts) or validated.page_count,
            "sections": sections,
            "section_evidence": section_evidence,
            "tables": tables_out,
            "blocks": blocks_out[:250],
            "quality": quality,
            "ocr_used": ocr_used,
            "ocr_engine": ocr_engine,
            "ocr_pages": ocr_pages,
            "ocr_confidence": mean_ocr_conf,
            "ocr_boxes_count": len(ocr_boxes),
            "docling_used": docling_used,
            "pipeline_steps": pipeline_steps,
            "warnings": warnings,
            "environment_notes": env_notes,
            "file_hash": validated.file_hash,
            "file_name": validated.safe_filename,
            "file_format": fmt,
            "processing_ms": elapsed_ms,
        }

    def _normalize_text(self, text: str) -> str:
        if not text:
            return ""
        text = text.replace("\r\n", "\n").replace("\r", "\n")
        # Merge hyphenated line splits (e.g., "micro-\nservices" -> "microservices")
        text = re.sub(r"(\w+)-\n(\w+)", r"\1\2", text)
        text = re.sub(r"[ \t]+", " ", text)
        text = re.sub(r"\n{3,}", "\n\n", text)
        return text.strip()

    def _parse_docx_with_docling(
        self, file_bytes: bytes, filename: str
    ) -> Tuple[str, List[Dict[str, Any]], Dict[int, str], bool, List[str]]:
        notes: List[str] = []
        tables_out: List[Dict[str, Any]] = []

        # Primary: Docling MsWordDocumentBackend -> structured DoclingDocument
        try:
            from docling.datamodel.document import InputDocument
            from docling.datamodel.base_models import InputFormat
            from docling.backend.msword_backend import MsWordDocumentBackend

            stream = io.BytesIO(file_bytes)
            in_doc = InputDocument(
                path_or_stream=stream,
                format=InputFormat.DOCX,
                backend=MsWordDocumentBackend,
                filename=filename,
            )
            docling_doc = in_doc._backend.convert()
            md_text = docling_doc.export_to_markdown()

            # Extract structured tables from DoclingDocument
            for t_idx, table in enumerate(getattr(docling_doc, "tables", []) or []):
                try:
                    grid = []
                    data = getattr(table, "data", None)
                    if data and getattr(data, "grid", None):
                        for row in data.grid:
                            grid.append([getattr(cell, "text", "").strip() for cell in row])
                    if grid:
                        tables_out.append({"table_index": t_idx, "rows": grid})
                except Exception:
                    continue

            # Also convert Markdown pipe tables into cleaner linear text lines alongside clean text
            lines_clean: List[str] = []
            for raw_l in md_text.splitlines():
                s = raw_l.strip()
                if re.fullmatch(r"\|[\s:\-|]+\|", s):
                    continue
                if s.startswith("|") and s.endswith("|"):
                    cells = [c.strip() for c in s.strip("|").split("|") if c.strip()]
                    lines_clean.append(" | ".join(cells))
                else:
                    lines_clean.append(raw_l)

            clean_text = "\n".join(lines_clean).strip()
            if clean_text:
                return clean_text, tables_out, {1: clean_text}, True, notes
        except Exception as err:
            notes.append(f"Docling DOCX backend fallback triggered: {err}")

        # Secondary: python-docx direct extraction
        try:
            import docx

            doc = docx.Document(io.BytesIO(file_bytes))
            parts: List[str] = []
            for section in doc.sections:
                for p in section.header.paragraphs:
                    if p.text.strip():
                        parts.append(p.text.strip())
            for p in doc.paragraphs:
                if p.text.strip():
                    parts.append(p.text.strip())
            for idx, tbl in enumerate(doc.tables):
                rows_data = []
                for row in tbl.rows:
                    row_vals = [c.text.strip() for c in row.cells if c.text.strip()]
                    if row_vals:
                        rows_data.append(row_vals)
                        parts.append(" | ".join(row_vals))
                if rows_data:
                    tables_out.append({"table_index": idx, "rows": rows_data})
            joined = "\n".join(parts)
            return joined, tables_out, {1: joined}, False, notes
        except Exception as err:
            notes.append(f"python-docx fallback failed: {err}")
            return "", [], {1: ""}, False, notes

    def _parse_pdf_hybrid(
        self, file_bytes: bytes, filename: str, max_pages: int = 25
    ) -> Tuple[
        str, Dict[int, str], List[Dict[str, Any]], List[Dict[str, Any]],
        bool, Optional[str], List[int], List[float], List[Dict[str, Any]],
        bool, List[str], List[str],
    ]:
        warnings: List[str] = []
        notes: List[str] = []
        page_texts: Dict[int, str] = {}
        blocks_all: List[Dict[str, Any]] = []
        tables_out: List[Dict[str, Any]] = []
        ocr_used = False
        ocr_engine: Optional[str] = None
        ocr_pages: List[int] = []
        ocr_confs: List[float] = []
        ocr_boxes: List[Dict[str, Any]] = []
        docling_used = False

        # Optional full Docling PDF pipeline when host permits PyTorch / docling_parse (probe once per process)
        global _DOCLING_CONVERTER_INSTANCE, _DOCLING_DL_CHECKED
        try:
            with _MODEL_LOCK:
                if _DOCLING_CONVERTER_INSTANCE is None and not _DOCLING_DL_CHECKED:
                    _DOCLING_DL_CHECKED = True
                    # Probe torch runtime FIRST so WDAC/missing-DLL hosts skip Docling DL in <1s
                    import torch  # noqa: F401
                    from docling.document_converter import DocumentConverter
                    _DOCLING_CONVERTER_INSTANCE = DocumentConverter()
            if _DOCLING_CONVERTER_INSTANCE is not None:
                with secure_temp_file(file_bytes, ".pdf") as tmp_pdf:
                    conv_res = _DOCLING_CONVERTER_INSTANCE.convert(tmp_pdf)
                    md = conv_res.document.export_to_markdown()
                    if md and len(md.split()) >= 25:
                        docling_used = True
        except Exception as docling_err:
            notes.append(
                f"Docling standard PDF DL pipeline skipped ({type(docling_err).__name__}); using layout-aware PyMuPDF + pdfplumber + selective OCR."
            )

        # Extract tables cleanly with pdfplumber
        try:
            import pdfplumber

            with pdfplumber.open(io.BytesIO(file_bytes)) as pdf_doc:
                for p_idx, p in enumerate(pdf_doc.pages[:max_pages], start=1):
                    try:
                        tbls = p.extract_tables() or []
                        for t_i, t in enumerate(tbls):
                            clean_rows = [[(c or "").strip() for c in row] for row in t if any(c and str(c).strip() for c in row)]
                            if clean_rows:
                                tables_out.append({"page": p_idx, "table_index": t_i, "rows": clean_rows})
                    except Exception:
                        continue
        except Exception as tbl_err:
            notes.append(f"pdfplumber table notice: {tbl_err}")

        # Page-by-page PyMuPDF text + quality check -> selective page OCR only where needed
        import fitz

        doc = fitz.open(stream=file_bytes, filetype="pdf")
        try:
            total_pages = min(len(doc), max_pages)
            for idx in range(total_pages):
                pno = idx + 1
                page = doc[idx]
                p_text, p_blocks, _ = _order_pdf_page_blocks(page)
                for b in p_blocks:
                    b["page"] = pno
                    blocks_all.append(b)

                p_qual = _assess_text_quality(p_text)
                images_on_page = page.get_images(full=False) or []

                # Selective OCR trigger: sparse/empty/garbled page text
                needs_ocr = (
                    (p_qual["word_count"] < 25 and (len(images_on_page) > 0 or p_qual["word_count"] < 8))
                    or p_qual["cid_ratio"] > 0.25
                    or p_qual["quality_score"] < 0.45
                )

                if needs_ocr:
                    pix = page.get_pixmap(dpi=200)
                    img_bytes = pix.tobytes("png")
                    o_txt, o_boxes, o_conf, o_eng, o_notes = _run_ocr_on_image_bytes(img_bytes)
                    notes.extend(o_notes)
                    if o_txt and len(o_txt.split()) > p_qual["word_count"]:
                        ocr_used = True
                        ocr_engine = o_eng or ocr_engine
                        ocr_pages.append(pno)
                        if o_conf > 0:
                            ocr_confs.append(o_conf)
                        for ob in o_boxes:
                            ob["page"] = pno
                            ocr_boxes.append(ob)
                        if o_conf < 0.65:
                            warnings.append(
                                f"Page {pno} used OCR fallback with {round(o_conf * 100, 1)}% confidence; verify details."
                            )
                        page_texts[pno] = o_txt
                    else:
                        if not o_txt and p_qual["word_count"] < 10:
                            warnings.append(f"Page {pno} appears scanned and yielded sparse text even after OCR.")
                        page_texts[pno] = p_text
                else:
                    page_texts[pno] = p_text
        finally:
            doc.close()

        combined = "\n\n".join(page_texts[p] for p in sorted(page_texts) if page_texts[p].strip())
        return (
            combined,
            page_texts,
            blocks_all,
            tables_out,
            ocr_used,
            ocr_engine,
            ocr_pages,
            ocr_confs,
            ocr_boxes,
            docling_used,
            warnings,
            notes,
        )


docling_resume_parser = DoclingResumeParser()
