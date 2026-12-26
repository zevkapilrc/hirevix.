"""
Advanced PDF/DOCX Resume Parser Engine.
Dual extraction using PyMuPDF + PDFPlumber for maximum accuracy.
Extracts text, layout metadata, font info, structural elements.
"""

import re
import io
import hashlib
from typing import Dict, List, Any, Optional, Tuple

# Conditional imports for robustness
try:
    import fitz  # PyMuPDF
    HAS_PYMUPDF = True
except ImportError:
    HAS_PYMUPDF = False

try:
    import pdfplumber
    HAS_PDFPLUMBER = True
except ImportError:
    HAS_PDFPLUMBER = False

try:
    from docx import Document as DocxDocument
    HAS_DOCX = True
except ImportError:
    HAS_DOCX = False


class ResumeParser:
    """
    Production-grade resume parser with dual-engine PDF extraction,
    DOCX support, and intelligent section detection.
    """

    # Standard section headers used in resumes (universal — all disciplines)
    SECTION_HEADERS = {
        "summary": ["summary", "profile", "about me", "about", "objective", "professional summary", "career summary", "executive summary", "personal statement", "career objective"],
        "experience": [
            "experience", "work experience", "employment", "employment history", "work history",
            "professional experience", "career history", "relevant experience", "industry experience",
            "clinical experience", "clinical practice", "clinical appointments", "legal experience",
            "legal practice", "teaching experience", "field experience", "medical practice", "articleship"
        ],
        "education": ["education", "academic", "academic background", "qualifications", "educational background", "degrees", "academic qualifications", "educational qualifications"],
        "skills": [
            "skills", "technical skills", "core skills", "core competencies", "key competencies",
            "technical proficiencies", "competencies", "expertise", "technologies", "tools", "tech stack",
            "proficiencies", "key skills", "domain skills", "functional skills", "professional skills",
            "areas of expertise", "skills & expertise", "skills and expertise", "clinical skills",
            "medical skills", "legal skills", "agricultural skills", "nursing skills", "laboratory skills"
        ],
        "projects": ["projects", "personal projects", "key projects", "notable projects", "side projects", "open source", "academic projects", "capstone project", "major projects", "mini projects", "selected projects", "recent projects"],
        "certifications": [
            "certifications", "certificates", "licenses", "license", "licensure",
            "professional certifications", "credentials", "professional licenses",
            "licenses & certifications", "licenses and certifications"
        ],
        "achievements": [
            "achievements", "accomplishments", "honors", "awards", "recognitions", "accolades", "distinctions",
            "awards & honors", "honors & awards", "awards and honors", "honors and awards"
        ],
        "publications": ["publications", "papers", "research papers", "articles", "journal publications", "conference papers"],
        "languages": ["languages", "spoken languages", "language proficiency", "language skills"],
        "internships": ["internships", "trainee", "intern experience", "industrial training", "apprenticeship", "internship experience"],
        "volunteer": ["volunteer", "volunteering", "community service", "social work", "volunteer experience", "ngo work"],
        "research": ["research", "research experience", "academic research", "research work", "thesis", "dissertation"],
        "courses": ["courses", "relevant courses", "coursework", "relevant coursework", "professional development"],
        "interests": ["interests", "hobbies", "activities", "personal interests"],
        # ── NEW: Universal sections for non-engineering backgrounds ──
        "leadership": ["leadership", "leadership experience", "leadership roles", "leadership activities", "positions of responsibility", "responsibilities"],
        "extracurricular": ["extracurricular", "extracurricular activities", "extra curricular", "co-curricular", "clubs", "student organizations", "college activities", "campus involvement"],
        "training": ["training", "workshops", "seminars", "conferences", "professional training", "workshops attended", "training programs", "conferences attended", "workshops and seminars"],
        "portfolio": ["portfolio", "creative portfolio", "design portfolio", "work samples", "writing samples", "sample work"],
        "professional_memberships": ["professional memberships", "memberships", "affiliations", "professional affiliations", "associations", "professional associations", "member of"],
        "clinical_training": ["clinical training", "clinical rotations", "hospital training", "medical training", "pharmacy practice"],
        "teaching": ["teaching", "teaching experience", "teaching practice", "tutoring", "mentoring experience", "academic teaching", "guest lectures"],
        "field_work": ["field work", "fieldwork", "site visits", "industrial visits", "on-site experience", "practical training", "lab work", "laboratory experience", "studio work"],
        "case_studies": ["case studies", "case study", "business cases", "client projects", "consulting projects"],
        "competitions": ["competitions", "hackathons", "contests", "olympiads", "quizzes", "debates", "model united nations", "moot court"],
        "references": ["references", "referees", "professional references"],
    }

    def _normalize_text(self, text: str) -> str:
        """Step 3: Normalize extracted text, merge split words, fix linebreaks."""
        if not text:
            return ""
        # Merge hyphenated split words across lines
        text = re.sub(r'(\w+)-\n(\w+)', r'\1\2', text)
        # Normalize multiple horizontal spaces
        text = re.sub(r'[ \t]+', ' ', text)
        # Normalize excessive newlines (> 3 -> 2)
        text = re.sub(r'\n{3,}', '\n\n', text)
        return text.strip()

    def parse(self, file_bytes: bytes, filename: str = "resume.pdf") -> Dict[str, Any]:
        """Main entry point: parse any supported resume file."""
        ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
        file_hash = hashlib.sha256(file_bytes).hexdigest()

        if ext == "pdf":
            result = self._parse_pdf(file_bytes)
            if len(result["text"].strip().split()) < 10:
                txt_fallback = self._parse_text(file_bytes.decode(errors="ignore"))
                if len(txt_fallback["text"].strip().split()) > len(result["text"].strip().split()):
                    result["text"] = txt_fallback["text"]
                    if "metadata" not in result:
                        result["metadata"] = {}
                    result["metadata"]["primary_parser"] = result["metadata"].get("primary_parser", "PDF") + " + Raw Text Fallback"
                    result["metadata"].setdefault("diagnostic_trace", []).append("Primary PDF parser returned sparse text; raw text fallback succeeded.")
        elif ext in ("docx", "doc"):
            result = self._parse_docx(file_bytes)
        elif ext in ("png", "jpg", "jpeg", "webp", "heic"):
            result = self._parse_image(file_bytes, filename)
        else:
            # Fallback for txt, rtf, odt, etc.
            try:
                decoded_text = file_bytes.decode("utf-8", errors="ignore")
            except Exception:
                decoded_text = file_bytes.decode("latin-1", errors="ignore")
            # Strip RTF control tags if RTF
            if ext == "rtf" or decoded_text.startswith("{\\rtf"):
                decoded_text = re.sub(r'[{}\\][a-zA-Z0-9]+ ?', ' ', decoded_text)
            result = self._parse_text(decoded_text)

        result["file_hash"] = file_hash
        result["filename"] = filename
        result["file_size"] = len(file_bytes)
        result["file_type"] = ext

        # Dev-only extraction logging snippet
        clean_extracted = re.sub(r'\s+', ' ', result.get("text", "")).strip()
        result["extraction_snippet"] = clean_extracted[:150]
        result["file_hash_snippet"] = file_hash[:12]

        # Extract contact info
        header_hint = result.get("metadata", {}).get("header_name_hint")
        result["contact"] = self._extract_contact(result["text"], header_name_hint=header_hint)

        # Detect sections
        result["sections"] = self._detect_sections(result["text"])

        # Extract skills
        result["extracted_skills"] = self._extract_skills(result["text"])

        # Accuracy Checkpoint: Did we capture everything self-check
        word_count = len(result["text"].split())
        page_count = result.get("metadata", {}).get("page_count", 1)
        self_check = self._run_extraction_self_check(
            text=result["text"],
            sections=result["sections"],
            contact=result["contact"],
            word_count=word_count,
            page_count=page_count,
        )
        result["self_check"] = self_check
        result["parsability_confidence"] = self_check["parsability_confidence"]
        result["is_incomplete_extraction"] = self_check["is_incomplete"]
        result["incomplete_reasons"] = self_check["warning_reasons"]

        return result

    def _run_extraction_self_check(
        self,
        text: str,
        sections: Dict[str, str],
        contact: Dict[str, Any],
        word_count: int,
        page_count: int,
    ) -> Dict[str, Any]:
        """
        Accuracy checkpoint: self-check after extraction.
        Counts sections found vs standard expected resume sections.
        Flags if extraction looks incomplete rather than silently scoring an incomplete parse.
        """
        core_sections = ["experience", "education", "skills"]
        recommended_sections = ["summary", "projects", "certifications"]

        found_core = [s for s in core_sections if sections.get(s)]
        found_rec = [s for s in recommended_sections if sections.get(s)]

        score = 0.0
        # Word density confidence (max 30 pts)
        if word_count >= 200:
            score += 30.0
        elif word_count >= 120:
            score += 25.0
        elif word_count >= 50:
            score += 15.0

        # Core section coverage (max 40 pts)
        score += (len(found_core) / 3.0) * 40.0

        # Contact info presence (max 15 pts)
        if contact.get("name"): score += 5.0
        if contact.get("email"): score += 5.0
        if contact.get("phone") or contact.get("linkedin"): score += 5.0

        # Additional sections coverage (max 15 pts)
        score += min(15.0, len(found_rec) * 5.0)

        parsability_confidence = round(min(100.0, max(15.0, score)), 1)

        is_incomplete = False
        warning_reasons = []

        if word_count < 45:
            is_incomplete = True
            warning_reasons.append(f"Sparse text extracted ({word_count} words); possible scanned image or unextracted layers.")
        elif len(found_core) <= 1 and word_count >= 100:
            is_incomplete = True
            warning_reasons.append("Missing core resume sections (Experience, Education, or Skills) despite adequate word count.")
        elif page_count >= 2 and word_count < 140:
            is_incomplete = True
            warning_reasons.append(f"Resume has {page_count} pages but only {word_count} words were detected.")

        return {
            "parsability_confidence": parsability_confidence,
            "is_incomplete": is_incomplete,
            "warning_reasons": warning_reasons,
            "sections_detected_count": len(sections),
            "core_sections_found": found_core,
            "missing_core_sections": [s for s in core_sections if s not in found_core],
            "expected_sections_estimate": 4 if word_count > 250 else (3 if word_count > 100 else 2),
        }

    def _extract_page_text_layout_aware(self, page) -> Tuple[str, bool]:
        """
        Extract text from a PyMuPDF page with column-awareness.
        Detects multi-column layouts using block bounding boxes and preserves column reading order
        without interleaving left and right columns (supports both symmetric and asymmetric sidebars).
        Returns (extracted_text, is_multi_column).
        """
        blocks = page.get_text("blocks")
        if not blocks:
            return page.get_text("text") or "", False

        text_blocks = [b for b in blocks if len(b) >= 5 and isinstance(b[4], str) and b[4].strip()]
        if not text_blocks:
            return page.get_text("text") or "", False

        pw = page.rect.width
        ph = page.rect.height

        # 1. Identify true full-width spanning blocks (e.g. Header, Footer, Full-width divider)
        spanning_blocks = []
        column_candidate_blocks = []

        for b in text_blocks:
            x0, y0, x1, y1, btext = b[0], b[1], b[2], b[3], b[4]
            width = x1 - x0
            # A block spans if:
            # - Covers > 65% of page width, OR
            # - Starts on far left and ends on far right, OR
            # - Is located at document top (y1 <= ph * 0.18) with substantial width (width > pw * 0.45 and x0 < pw * 0.30)
            is_top_header = (y1 <= ph * 0.18 and width > pw * 0.45 and x0 < pw * 0.30)
            is_bottom_footer = (y0 >= ph * 0.88 and width > pw * 0.45)
            if width > pw * 0.65 or (x0 < pw * 0.22 and x1 > pw * 0.78) or is_top_header or is_bottom_footer:
                spanning_blocks.append(b)
            else:
                column_candidate_blocks.append(b)

        if not column_candidate_blocks:
            sorted_blocks = sorted(text_blocks, key=lambda b: (b[1], b[0]))
            return "\n".join(b[4].strip() for b in sorted_blocks) + "\n", False

        # 2. Find vertical gutter between columns
        # Scan candidate split lines from 25% to 65% of page width
        best_split_x = None
        min_crossing_blocks = float("inf")
        best_balance = 0

        for split_pct in range(25, 65, 2):
            split_x = pw * (split_pct / 100.0)
            left_words = sum(len(b[4].split()) for b in column_candidate_blocks if b[2] <= split_x + 5)
            right_words = sum(len(b[4].split()) for b in column_candidate_blocks if b[0] >= split_x - 5)
            crossing = [b for b in column_candidate_blocks if b[0] < split_x - 5 and b[2] > split_x + 5]

            # Require both columns to have substantial words
            if left_words >= 15 and right_words >= 15:
                num_crossing = len(crossing)
                if num_crossing < min_crossing_blocks:
                    min_crossing_blocks = num_crossing
                    best_split_x = split_x
                    best_balance = min(left_words, right_words)
                elif num_crossing == min_crossing_blocks and min(left_words, right_words) > best_balance:
                    best_split_x = split_x
                    best_balance = min(left_words, right_words)

        if best_split_x is not None and min_crossing_blocks <= 2:
            left_blocks = []
            right_blocks = []
            for b in column_candidate_blocks:
                center_x = (b[0] + b[2]) / 2.0
                if center_x < best_split_x:
                    left_blocks.append(b)
                else:
                    right_blocks.append(b)

            # Determine top vs bottom spanning blocks based on vertical extent of columns
            all_col_y0 = min([b[1] for b in left_blocks + right_blocks]) if (left_blocks or right_blocks) else 0
            all_col_y1 = max([b[3] for b in left_blocks + right_blocks]) if (left_blocks or right_blocks) else ph

            top_spanning = [b for b in spanning_blocks if b[3] <= all_col_y0 + 15]
            bottom_spanning = [b for b in spanning_blocks if b[1] >= all_col_y1 - 15]
            mid_spanning = [b for b in spanning_blocks if b not in top_spanning and b not in bottom_spanning]

            top_spanning.sort(key=lambda b: b[1])
            left_blocks.sort(key=lambda b: b[1])
            right_blocks.sort(key=lambda b: b[1])
            bottom_spanning.sort(key=lambda b: b[1])

            ordered_parts = []
            for b in top_spanning:
                ordered_parts.append(b[4].strip())
            for b in left_blocks:
                ordered_parts.append(b[4].strip())
            for b in mid_spanning:
                ordered_parts.append(b[4].strip())
            for b in right_blocks:
                ordered_parts.append(b[4].strip())
            for b in bottom_spanning:
                ordered_parts.append(b[4].strip())

            return "\n\n".join(ordered_parts) + "\n", True

        sorted_blocks = sorted(text_blocks, key=lambda b: (b[1], b[0]))
        return "\n".join(b[4].strip() for b in sorted_blocks) + "\n", False

    def _parse_pdf(self, file_bytes: bytes) -> Dict[str, Any]:
        """5-Stage Ultra-Resilient PDF Extraction Pipeline with Diagnostic Tracing."""
        text = ""
        page_count = 1
        font_sizes: List[float] = []
        font_names: List[str] = []
        bullet_count = 0
        tables_count = 0
        images_count = 0
        links: List[str] = []
        diagnostic_trace: List[str] = []
        header_name_hint = ""
        max_header_font_size = 0.0

        primary_parser_status = "Not attempted"
        secondary_parser_status = "Not attempted"
        ocr_status = "Not attempted"
        ocr_used = False

        if not (file_bytes[:5] == b"%PDF-"):
            diagnostic_trace.append("Invalid PDF header signature (file does not start with %PDF-).")

        # Stage 1: Native PyMuPDF Parser with Column Layout Awareness
        is_multi_col_detected = False
        if HAS_PYMUPDF and file_bytes[:5] == b"%PDF-":
            try:
                doc = fitz.open(stream=file_bytes, filetype="pdf")
                page_count = len(doc)

                if doc.is_encrypted:
                    diagnostic_trace.append("PDF is encrypted / password protected.")

                stage1_text = ""
                for page_idx, page in enumerate(doc):
                    page_text, page_is_multicol = self._extract_page_text_layout_aware(page)
                    if page_is_multicol:
                        is_multi_col_detected = True
                    stage1_text += page_text + "\n"

                    # Check for images / blocks
                    blocks = page.get_text("dict", flags=fitz.TEXT_PRESERVE_WHITESPACE).get("blocks", [])
                    for block in blocks:
                        if block.get("type") == 0:
                            for line in block.get("lines", []):
                                for span in line.get("spans", []):
                                    size = round(span.get("size", 10.0), 1)
                                    font_sizes.append(size)
                                    fname = span.get("font", "")
                                    if fname: font_names.append(fname)
                                    # Identify candidate name from top header largest font on page 1
                                    if page_idx == 0:
                                        bbox = span.get("bbox", (0, 0, 0, 0))
                                        stext = span.get("text", "").strip()
                                        if bbox[1] < page.rect.height * 0.35 and stext:
                                            if size > max_header_font_size and len(stext) >= 2 and not any(c in stext for c in "@:/\\#"):
                                                if self._is_valid_name(stext):
                                                    max_header_font_size = size
                                                    header_name_hint = stext
                        elif block.get("type") == 1:
                            images_count += 1

                    for link in page.get_links():
                        uri = link.get("uri", "")
                        if uri: links.append(uri)

                doc.close()
                stage1_words = len(stage1_text.strip().split())
                col_mode = "Multi-Column Layout Aware" if is_multi_col_detected else "Standard Flow"
                primary_parser_status = f"PyMuPDF ({col_mode}) extracted {stage1_words} words ({len(stage1_text)} chars)."
                diagnostic_trace.append(f"Stage 1 (PyMuPDF): {primary_parser_status}")
                text = stage1_text

            except Exception as e:
                primary_parser_status = f"PyMuPDF failed with error: {str(e)}"
                diagnostic_trace.append(f"Stage 1 (PyMuPDF Error): {str(e)}")

        # Stage 2: Secondary PDF Parser (PDFPlumber + PyMuPDF layout blocks)
        if len(text.strip().split()) < 50 and HAS_PYMUPDF and file_bytes[:5] == b"%PDF-":
            try:
                # Retry with PyMuPDF block/sort layout (handles multi-column Canva/Figma exports)
                doc = fitz.open(stream=file_bytes, filetype="pdf")
                layout_text = ""
                for page in doc:
                    # Sort text blocks top-to-bottom, left-to-right
                    blocks = page.get_text("blocks", sort=True)
                    for b in blocks:
                        if len(b) >= 5 and isinstance(b[4], str):
                            layout_text += b[4] + "\n"
                doc.close()

                if len(layout_text.strip().split()) > len(text.strip().split()):
                    text = layout_text
                    secondary_parser_status = f"PyMuPDF Sorted Layout extracted {len(layout_text.split())} words."
                    diagnostic_trace.append(f"Stage 2 (PyMuPDF Layout Sort): {secondary_parser_status}")

            except Exception as e:
                diagnostic_trace.append(f"Stage 2 (Layout Sort Error): {str(e)}")

        if len(text.strip().split()) < 50 and HAS_PDFPLUMBER and file_bytes[:5] == b"%PDF-":
            try:
                plumber_text = ""
                with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                    page_count = len(pdf.pages)
                    for page in pdf.pages:
                        page_text = page.extract_text(layout=True) or page.extract_text() or ""
                        plumber_text += page_text + "\n"
                        tables = page.extract_tables()
                        tables_count += len(tables)
                
                plumber_words = len(plumber_text.strip().split())
                secondary_parser_status = f"PDFPlumber extracted {plumber_words} words."
                diagnostic_trace.append(f"Stage 2 (PDFPlumber): {secondary_parser_status}")
                if plumber_words > len(text.strip().split()):
                    text = plumber_text
            except Exception as e:
                secondary_parser_status = f"PDFPlumber failed: {str(e)}"
                diagnostic_trace.append(f"Stage 2 (PDFPlumber Error): {str(e)}")

        # Stage 3: Gemini Flash Vision OCR for Scanned PDFs or Sparse Text (< 30 words)
        if len(text.strip().split()) < 30 and HAS_PYMUPDF and file_bytes[:5] == b"%PDF-":
            try:
                from ..ai.gemini_client import gemini_client
                if gemini_client.api_key:
                    doc = fitz.open(stream=file_bytes, filetype="pdf")
                    vision_ocr_text = ""
                    import asyncio
                    for pidx in range(min(3, len(doc))):
                        pix = doc[pidx].get_pixmap(dpi=180)
                        img_bytes = pix.tobytes("png")
                        try:
                            try:
                                loop = asyncio.get_event_loop()
                                if loop.is_running():
                                    import concurrent.futures
                                    with concurrent.futures.ThreadPoolExecutor() as executor:
                                        p_ocr = executor.submit(asyncio.run, gemini_client.analyze_image_ocr(img_bytes, "image/png")).result()
                                else:
                                    p_ocr = loop.run_until_complete(gemini_client.analyze_image_ocr(img_bytes, "image/png"))
                            except Exception:
                                p_ocr = asyncio.run(gemini_client.analyze_image_ocr(img_bytes, "image/png"))
                            if p_ocr:
                                vision_ocr_text += p_ocr + "\n\n"
                        except Exception as ocr_err:
                            print(f"[Gemini Vision OCR Scanned PDF Page Error]: {ocr_err}")
                    doc.close()

                    ocr_words = len(vision_ocr_text.strip().split())
                    if ocr_words > 15:
                        text = vision_ocr_text
                        ocr_used = True
                        ocr_status = f"Gemini Flash Vision OCR extracted {ocr_words} words across {page_count} pages."
                        diagnostic_trace.append(f"Stage 3 (Gemini Vision OCR): {ocr_status}")
            except Exception as e:
                diagnostic_trace.append(f"Stage 3 (Gemini Vision OCR Attempt Failed): {str(e)}")

        # Fallback Local PyMuPDF OCR if Gemini Vision was not configured
        if len(text.strip().split()) < 30 and HAS_PYMUPDF and file_bytes[:5] == b"%PDF-":
            try:
                ocr_text = ""
                doc = fitz.open(stream=file_bytes, filetype="pdf")
                for page in doc:
                    try:
                        tp = page.get_textpage_ocr(flags=0, full=True)
                        ocr_text += tp.extractTEXT() + "\n"
                    except Exception:
                        pass
                doc.close()

                ocr_words = len(ocr_text.strip().split())
                if ocr_words > 10:
                    ocr_used = True
                    ocr_status = f"PyMuPDF Local OCR extracted {ocr_words} words."
                    diagnostic_trace.append(f"Stage 3 (PyMuPDF Local OCR): {ocr_status}")
                    if len(ocr_text.strip().split()) > len(text.strip().split()):
                        text = ocr_text
            except Exception as e:
                diagnostic_trace.append(f"Stage 3 (PyMuPDF Local OCR Error): {str(e)}")

        # Stage 5: Normalize Extracted Text
        text = self._normalize_text(text)

        # Count bullets
        lines = text.split("\n")
        for line in lines:
            stripped = line.strip()
            if re.match(r'^[•\-\*\u2022\u2023\u25E6\u2043\u2219]\s', stripped):
                bullet_count += 1
            elif re.match(r'^\d+[\.)\]]\s', stripped):
                bullet_count += 1

        total_chars = len(text)
        spaces = text.count(" ") + text.count("\n") + text.count("\t")
        white_space_pct = round((spaces / max(1, total_chars)) * 100, 1)

        return {
            "text": text,
            "metadata": {
                "page_count": page_count,
                "word_count": len(text.split()),
                "char_count": total_chars,
                "font_sizes": sorted(list(set(font_sizes)))[:15],
                "font_names": list(set(font_names))[:10],
                "font_consistency": len(set(font_names)) <= 3,
                "bullet_count": bullet_count,
                "white_space_percentage": white_space_pct,
                "tables_count": tables_count,
                "images_count": images_count,
                "links": links[:20],
                "has_icons": bool(re.findall(r'[\u2600-\u26FF\u2700-\u27BF]', text)),
                "primary_parser": primary_parser_status,
                "secondary_parser": secondary_parser_status,
                "ocr_status": ocr_status,
                "ocr_used": ocr_used,
                "is_multi_column": is_multi_col_detected,
                "header_name_hint": header_name_hint,
            },
        }

    def _parse_docx(self, file_bytes: bytes) -> Dict[str, Any]:
        """Parse DOCX using python-docx."""
        text = ""
        font_names: List[str] = []
        font_sizes: List[float] = []
        bullet_count = 0
        header_name_hint = ""

        if HAS_DOCX:
            try:
                doc = DocxDocument(io.BytesIO(file_bytes))
                for para in doc.paragraphs:
                    ptext = para.text.strip()
                    if ptext:
                        text += ptext + "\n"
                        if not header_name_hint and len(ptext) < 45 and self._is_valid_name(ptext):
                            header_name_hint = ptext

                    if para.style and para.style.name and "List" in para.style.name:
                        bullet_count += 1
                    elif re.match(r'^[•\-\*\u2022\u2023\u25E6\u2043\u2219]\s', ptext):
                        bullet_count += 1
                    for run in para.runs:
                        if run.font.name:
                            font_names.append(run.font.name)
                        if run.font.size:
                            font_sizes.append(round(run.font.size.pt, 1))
            except Exception as e:
                print(f"[DOCX Parse Error]: {e}")
                text = file_bytes.decode(errors="ignore")
        else:
            text = file_bytes.decode(errors="ignore")

        return {
            "text": text,
            "metadata": {
                "page_count": max(1, len(text) // 3000),
                "word_count": len(text.split()),
                "char_count": len(text),
                "font_sizes": sorted(list(set(font_sizes)))[:15],
                "font_names": list(set(font_names))[:10],
                "font_consistency": len(set(font_names)) <= 3,
                "bullet_count": bullet_count,
                "white_space_percentage": 0,
                "tables_count": 0,
                "images_count": 0,
                "links": [],
                "has_icons": False,
                "header_name_hint": header_name_hint,
            },
        }

    def _parse_image(self, file_bytes: bytes, filename: str) -> Dict[str, Any]:
        """Parse image formats (PNG, JPG, WEBP, HEIC) using Gemini Flash Vision OCR with local fallback."""
        text = ""
        ocr_used = False
        ext = filename.rsplit(".", 1)[-1].lower() if "." in filename else "png"
        mime_type = f"image/{ext}" if ext in ["png", "jpeg", "webp"] else ("image/jpeg" if ext == "jpg" else "image/png")

        # 1. Try Gemini Flash Vision OCR first (Highest accuracy for photos and scans)
        try:
            from ..ai.gemini_client import gemini_client
            if gemini_client.api_key:
                import asyncio
                try:
                    loop = asyncio.get_event_loop()
                    if loop.is_running():
                        import concurrent.futures
                        with concurrent.futures.ThreadPoolExecutor() as executor:
                            text = executor.submit(asyncio.run, gemini_client.analyze_image_ocr(file_bytes, mime_type)).result()
                    else:
                        text = loop.run_until_complete(gemini_client.analyze_image_ocr(file_bytes, mime_type))
                except Exception:
                    text = asyncio.run(gemini_client.analyze_image_ocr(file_bytes, mime_type))
                if text and len(text.split()) > 10:
                    ocr_used = True
        except Exception as e:
            print(f"[Gemini Image OCR Exception]: {e}")

        # 2. Local Fallback: PyMuPDF or Pytesseract
        if not text.strip() and HAS_PYMUPDF and ext in ["png", "jpg", "jpeg", "webp"]:
            try:
                img_doc = fitz.open(stream=file_bytes, filetype=ext)
                page = img_doc[0]
                try:
                    tp = page.get_textpage_ocr(flags=0, full=True)
                    text = tp.extractTEXT()
                    ocr_used = True
                except Exception:
                    text = page.get_text("text") or ""
                img_doc.close()
            except Exception as e:
                print(f"[Image Parse Exception]: {e}")

        if not text.strip():
            try:
                import pytesseract
                from PIL import Image
                image = Image.open(io.BytesIO(file_bytes))
                text = pytesseract.image_to_string(image)
                ocr_used = True
            except Exception as e:
                print(f"[Pytesseract Fallback Exception]: {e}")

        return {
            "text": text,
            "metadata": {
                "page_count": 1,
                "word_count": len(text.split()),
                "char_count": len(text),
                "font_sizes": [],
                "font_names": [],
                "font_consistency": True,
                "bullet_count": len(re.findall(r'[\u2022\-\*\u2192]\s', text)),
                "white_space_percentage": 0,
                "tables_count": 0,
                "images_count": 1,
                "links": [],
                "has_icons": False,
                "ocr_used": ocr_used,
            },
        }

    def _parse_text(self, text: str) -> Dict[str, Any]:
        """Structured plain-text parser extracting accurate bullet counts and page estimates."""
        bullet_count = 0
        for line in text.splitlines():
            stripped = line.strip()
            if re.match(r'^[•\-\*\u2022\u2023\u25E6\u2043\u2219]\s', stripped) or re.match(r'^\d+[\.)\]]\s', stripped):
                bullet_count += 1
        return {
            "text": text,
            "metadata": {
                "page_count": max(1, (len(text) + 3199) // 3200),
                "word_count": len(text.split()),
                "char_count": len(text),
                "font_sizes": [],
                "font_names": [],
                "font_consistency": True,
                "bullet_count": bullet_count,
                "white_space_percentage": 0,
                "tables_count": 0,
                "images_count": 0,
                "links": [],
                "has_icons": False,
            },
        }

    NAME_STOP_WORDS = {
        "resume", "curriculum", "vitae", "cv", "biodata", "bio-data", "profile", "portfolio",
        "summary", "experience", "education", "skills", "projects", "contact", "about", "me",
        "objective", "references", "work", "technical", "personal", "details", "page",
        "phone", "email", "address", "location", "github", "linkedin", "declaration",
        "certifications", "achievements", "developer", "engineer", "architect", "manager",
        "designer", "lead", "senior", "junior", "intern", "student", "candidate", "fresher",
        "full", "stack", "frontend", "backend", "software", "data", "scientist", "analyst",
        "specialist", "consultant", "associate", "specialization", "coursework", "activities",
        "languages", "interests", "hobbies", "training", "university", "institute", "college",
        "school", "hospital", "clinic", "center", "centre", "academy", "corporation", "corp",
        "ltd", "inc", "llc", "pvt", "polytechnic", "vidyapeeth", "foundation", "bank",
        "bachelor", "master", "phd", "btech", "mtech", "b.tech", "m.tech", "b.e", "m.e", "bca", "mca",
        "honors", "awards", "publications", "leadership", "extracurricular",
    }

    def _is_valid_name(self, text: str) -> bool:
        """Verify if candidate text string is a genuine human name."""
        if not text:
            return False
        clean = re.sub(r'^[•\-\*~\|\:\,\s]+|[•\-\*~\|\:\,\s]+$', '', text).strip()
        # Remove common honorific prefixes (Mr, Ms, Mrs, Dr, Prof)
        clean = re.sub(r'^(?:mr|ms|mrs|dr|prof)\.?\s+', '', clean, flags=re.IGNORECASE).strip()
        # Remove post-nominal credentials (MD, PhD, Esq, PMP, CPA, CFA, etc.)
        clean = re.sub(r',?\s*(?:md|phd|esq|pmp|cpa|cfa|llb|llm|mba|ms|bs|be|btech|mtech)\b\.?', '', clean, flags=re.IGNORECASE).strip()
        if not clean or len(clean) < 2 or len(clean) > 45:
            return False
        # Disallow emails, URLs, digits, or programming characters
        if re.search(r'[@\d\/\\<>#$%^*+=_{}\[\];~]', clean):
            return False
        # Must contain only letters, spaces, dots, hyphens, and apostrophes
        if not re.match(r'^[A-Za-z\s\.\'\-]+$', clean):
            return False
        tokens = [t.strip(".,'-") for t in clean.split() if t.strip(".,'-")]
        if not (1 <= len(tokens) <= 5):
            return False
        lower_clean = clean.lower()
        if lower_clean in self.NAME_STOP_WORDS:
            return False
        lower_tokens = [t.lower() for t in tokens]
        if all(t in self.NAME_STOP_WORDS for t in lower_tokens):
            return False
        stop_count = sum(1 for t in lower_tokens if t in self.NAME_STOP_WORDS)
        if stop_count > 0 and stop_count >= len(lower_tokens) / 2:
            return False
        # Must have at least one token with 2+ letters
        if not any(len(t) >= 2 and t.isalpha() for t in tokens):
            return False
        return True

    def _format_name(self, raw_name: str) -> str:
        """Format candidate name nicely preserving Title Case and capital initials."""
        clean = re.sub(r'^[•\-\*~\|\:\,\s]+|[•\-\*~\|\:\,\s]+$', '', raw_name).strip()
        clean = re.sub(r'^(?:mr|ms|mrs|dr|prof)\.?\s+', '', clean, flags=re.IGNORECASE).strip()
        clean = re.sub(r',?\s*(?:md|phd|esq|pmp|cpa|cfa|llb|llm|mba|ms|bs|be|btech|mtech)\b\.?', '', clean, flags=re.IGNORECASE).strip()
        words = clean.split()
        formatted_words = []
        for w in words:
            if len(w) <= 2 and w.isupper():
                formatted_words.append(w)
            elif w.isupper():
                formatted_words.append(w.capitalize())
            elif w.islower():
                formatted_words.append(w.capitalize())
            else:
                formatted_words.append(w)
        return " ".join(formatted_words)

    def _extract_contact(self, text: str, header_name_hint: Optional[str] = None) -> Dict[str, Any]:
        """Extract high-precision candidate contact information using multi-strategy heuristics."""
        lines = [l.strip() for l in text.split("\n") if l.strip()]

        # ── 1. Email Extraction ──
        email = ""
        email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b', text)
        if email_match:
            email = email_match.group(0).lower()
        else:
            # Handle spaced @ from PDF layout extraction (e.g. mohamed . rahman @ domain . com)
            spaced_email = re.search(r'\b([A-Za-z0-9._%+-]+(?:\s*[._-]\s*[A-Za-z0-9._%+-]+)*)\s*@\s*([A-Za-z0-9.-]+(?:\s*\.\s*[A-Za-z0-9.-]+)*)\s*\.\s*([A-Za-z]{2,})\b', text)
            if spaced_email:
                cleaned_user = re.sub(r'\s+', '', spaced_email.group(1))
                cleaned_domain = re.sub(r'\s+', '', spaced_email.group(2))
                email = f"{cleaned_user}@{cleaned_domain}.{spaced_email.group(3)}".lower()

        # ── 2. Name Extraction ──
        name = ""
        # Strategy A: Use header name hint (extracted from PDF/DOCX largest top font)
        if header_name_hint and self._is_valid_name(header_name_hint):
            name = self._format_name(header_name_hint)

        # Strategy B: Scan top 12 lines of resume text
        if not name:
            for line in lines[:12]:
                line_clean = line.strip()
                if "@" in line_clean or "http" in line_clean.lower() or "www." in line_clean.lower() or ".com" in line_clean.lower():
                    continue
                if re.search(r'\d', line_clean):
                    continue
                # Split line by common separators if multiple badges are on one line
                parts = [p.strip() for p in re.split(r'[|•·,\t]', line_clean) if p.strip()]
                for part in parts:
                    if self._is_valid_name(part):
                        name = self._format_name(part)
                        break
                if name:
                    break
        # ── 3. Phone Number Extraction ──
        phone = ""
        indian_match = re.search(r'(?:(?:\+|0{0,2})91[\s\-\.]?)?([6-9]\d{4}[\s\-\.]?\d{5})\b', text)
        us_match = re.search(r'(?:(?:\+?1[\s\-\.]?)?\(?([2-9]\d{2})\)?[\s\-\.]?([2-9]\d{2})[\s\-\.]?(\d{4}))\b', text)
        intl_match = re.search(r'(\+\d{1,4}[\s\-\.]?\(?\d{1,4}\)?[\s\-\.]?\d{2,4}[\s\-\.]?\d{2,4}[\s\-\.]?\d{0,4})\b', text)
        std_match = re.search(r'\b(?:\+?\d{1,3}[\s\-]?)?\(?\d{2,5}\)?[\s\-]?\d{3,4}[\s\-]?\d{3,4}\b', text)

        for candidate_match in [indian_match, us_match, intl_match, std_match]:
            if candidate_match:
                cand = candidate_match.group(0).strip(" ,;:-.")
                digits = re.sub(r'\D', '', cand)
                if 8 <= len(digits) <= 15:
                    phone = cand
                    break

        # ── 4. Professional Title Extraction ──
        title = ""
        title_patterns = [
            r'\b(?:Senior\s+|Junior\s+|Lead\s+|Associate\s+|Principal\s+|Staff\s+)?(?:Full\s*Stack|Frontend|Backend|Software|AI|ML|Data|Cloud|DevOps|System|Mobile|iOS|Android|Web|Product|QA|Cybersecurity|Security|Embedded)\s+(?:Engineer|Developer|Architect|Scientist|Analyst|Specialist|Manager|Consultant|Designer)\b',
            r'\b(?:Machine Learning Engineer|Artificial Intelligence Engineer|Data Scientist|Data Analyst|Product Manager|UX\/UI Designer|DevOps Specialist|Full Stack Developer|Frontend Developer|Backend Developer)\b',
        ]
        for line in lines[1:6]:
            for tp in title_patterns:
                tm = re.search(tp, line, re.IGNORECASE)
                if tm and len(line.strip()) < 65:
                    title = tm.group(0).strip()
                    break
            if title:
                break

        # ── 5. Location / Address Extraction ──
        address = ""
        explicit_loc = re.search(r'(?:Address|Location|City|Based in|Residing in)[\s:]+([^|\n•\(\)]+)', text, re.IGNORECASE)
        if explicit_loc:
            address = explicit_loc.group(1).strip(" ,;:-|")[:80]

        if not address:
            loc_pattern = r'\b([A-Z][a-zA-Z\s]+,\s*(?:[A-Z]{2}\b|India|USA|United States|UK|United Kingdom|Canada|Germany|Australia|Singapore|UAE|Dubai|Tamil Nadu|Karnataka|Maharashtra|Delhi|Telangana|Kerala|Gujarat|California|Texas|New York|Washington|Florida|Massachusetts|Illinois|Pennsylvania))\b'
            for line in lines[:12]:
                loc_m = re.search(loc_pattern, line, re.IGNORECASE)
                if loc_m:
                    address = loc_m.group(1).strip(" ,;:-|")[:80]
                    break

        # ── 6. Developer & Social Links Extraction ──
        linkedin = ""
        linkedin_match = re.search(r'(?:https?://)?(?:www\.)?linkedin\.com/in/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        if linkedin_match:
            linkedin = f"https://linkedin.com/in/{linkedin_match.group(1)}"
        else:
            handle_match = re.search(r'\b(?:linkedin|in)[\s:]+/?([A-Za-z0-9_-]{3,50})\b', text, re.IGNORECASE)
            if handle_match:
                linkedin = f"https://linkedin.com/in/{handle_match.group(1)}"

        github = ""
        github_match = re.search(r'(?:https?://)?(?:www\.)?github\.com/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        if github_match:
            github = f"https://github.com/{github_match.group(1)}"
        else:
            gh_handle = re.search(r'\bgithub[\s:]+/?([A-Za-z0-9_-]{3,50})\b', text, re.IGNORECASE)
            if gh_handle:
                github = f"https://github.com/{gh_handle.group(1)}"

        portfolio = ""
        url_matches = re.findall(r'https?://[^\s<>"]+', text)
        for url in url_matches:
            lower_url = url.lower()
            if not any(k in lower_url for k in ["linkedin", "github", "mailto", "twitter", "x.com", "leetcode", "hackerrank", "kaggle", "medium", "instagram", "facebook"]):
                portfolio = url.strip(".,;:)")
                break

        leetcode_match = re.search(r'(?:https?://)?(?:www\.)?leetcode\.com/(?:u/)?([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        hackerrank_match = re.search(r'(?:https?://)?(?:www\.)?hackerrank\.com/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        codechef_match = re.search(r'(?:https?://)?(?:www\.)?codechef\.com/users/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        codeforces_match = re.search(r'(?:https?://)?(?:www\.)?codeforces\.com/profile/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        kaggle_match = re.search(r'(?:https?://)?(?:www\.)?kaggle\.com/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        behance_match = re.search(r'(?:https?://)?(?:www\.)?behance\.net/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        dribbble_match = re.search(r'(?:https?://)?(?:www\.)?dribbble\.com/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        medium_match = re.search(r'(?:https?://)?(?:www\.)?medium\.com/@?([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        stackoverflow_match = re.search(r'(?:https?://)?(?:www\.)?stackoverflow\.com/users/(\d+)(?:/[A-Za-z0-9_-]+)?', text, re.IGNORECASE)

        return {
            "name": name or None,
            "title": title or None,
            "email": email or None,
            "phone": phone or None,
            "linkedin": linkedin or None,
            "github": github or None,
            "portfolio": portfolio or None,
            "address": address or None,
            "location": address or None,
            "links": {
                "linkedin": linkedin or None,
                "github": github or None,
                "portfolio": portfolio or None,
                "website": portfolio or None,
                "leetcode": f"https://leetcode.com/{leetcode_match.group(1)}" if leetcode_match else None,
                "hackerrank": f"https://hackerrank.com/{hackerrank_match.group(1)}" if hackerrank_match else None,
                "codechef": f"https://codechef.com/users/{codechef_match.group(1)}" if codechef_match else None,
                "codeforces": f"https://codeforces.com/profile/{codeforces_match.group(1)}" if codeforces_match else None,
                "kaggle": f"https://kaggle.com/{kaggle_match.group(1)}" if kaggle_match else None,
                "behance": f"https://behance.net/{behance_match.group(1)}" if behance_match else None,
                "dribbble": f"https://dribbble.com/{dribbble_match.group(1)}" if dribbble_match else None,
                "medium": f"https://medium.com/@{medium_match.group(1)}" if medium_match else None,
                "stackoverflow": f"https://stackoverflow.com/users/{stackoverflow_match.group(1)}" if stackoverflow_match else None,
            }
        }

    def _detect_sections(self, text: str) -> Dict[str, str]:
        """Detect and extract resume sections using intelligent header matching."""
        lines = text.split("\n")
        sections: Dict[str, Dict] = {}
        current_section = "header"
        current_content: List[str] = []
        section_start_line = 0

        for i, line in enumerate(lines):
            raw_line = line.strip()
            if not raw_line:
                current_content.append(line)
                continue

            stripped = raw_line.lower()
            # Normalize numbered/bulleted/decorated headers (e.g. "1. Work Experience", "• Technical Skills:", "=== PROJECTS ===")
            norm_header = re.sub(r'^(?:\d+[\.\)]\s*|[•●■▪▸▹►➤◆\*=_~#|]+\s*)+', '', stripped)
            norm_header = re.sub(r'[\s•●■▪▸▹►➤◆\*=_~#|]+$', '', norm_header).strip()
            clean_stripped = re.sub(r'[:\-–—|]', '', norm_header).strip()

            # Check inline "Header: value" syntax (e.g. "Skills: Python, SQL, React")
            inline_prefix = ""
            inline_remainder = ""
            if ":" in norm_header:
                prefix_part, rest_part = norm_header.split(":", 1)
                inline_prefix = re.sub(r'[\-–—|]', '', prefix_part).strip()
                inline_remainder = raw_line.split(":", 1)[1].strip()

            # Check if this line matches a known section header
            matched_section = None
            matched_inline = False
            for section_key, keywords in self.SECTION_HEADERS.items():
                for keyword in keywords:
                    if clean_stripped == keyword or norm_header == keyword:
                        matched_section = section_key
                        break
                    if inline_prefix and inline_prefix == keyword and inline_remainder:
                        matched_section = section_key
                        matched_inline = True
                        break
                if matched_section:
                    break

            if matched_section:
                # Save previous section (merging rather than overwriting if section appears twice across pages/columns)
                if current_content:
                    prev_text = "\n".join(current_content).strip()
                    if prev_text:
                        if current_section in sections:
                            sections[current_section]["content"] = (
                                sections[current_section]["content"] + "\n" + prev_text
                            ).strip()
                            sections[current_section]["end_line"] = i - 1
                        else:
                            sections[current_section] = {
                                "content": prev_text,
                                "start_line": section_start_line,
                                "end_line": i - 1,
                            }
                current_section = matched_section
                current_content = [inline_remainder] if matched_inline and inline_remainder else []
                section_start_line = i
            else:
                # Check if this looks like a legitimate custom section header.
                # In standard resume formatting, top-level custom headers are ALL-CAPS (e.g. VOLUNTEER WORK, PATENTS)
                # or end with a colon (e.g. Organizations:).
                # Title-case lines without colons (e.g. "Enterprise Engineering Suite", "Full Stack Developer")
                # are job/project titles within sections, NOT new top-level sections!
                is_custom_header = (
                    i > 2
                    and not self._is_valid_name(raw_line)
                    and (raw_line.isupper() or raw_line.endswith(":"))
                    and not any(ch in raw_line for ch in ('•', '-', '*', '►', '➤', '◆', '|', '.', ',', '/', '\\', '@'))
                    and not any(ch.isdigit() for ch in raw_line)
                    and 3 <= len(clean_stripped) <= 35
                    and 1 <= len(clean_stripped.split()) <= 4
                )

                if is_custom_header:
                    # Potential custom section header — preserve it
                    if current_content:
                        sections[current_section] = {
                            "content": "\n".join(current_content).strip(),
                            "start_line": section_start_line,
                            "end_line": i - 1,
                        }
                    # Store as custom section with normalized key
                    custom_key = f"custom_{re.sub(r'[^a-z0-9]+', '_', clean_stripped).strip('_')}"
                    current_section = custom_key
                    current_content = []
                    section_start_line = i
                else:
                    current_content.append(line)

        # Save last section
        if current_content:
            sections[current_section] = {
                "content": "\n".join(current_content).strip(),
                "start_line": section_start_line,
                "end_line": len(lines) - 1,
            }

        # Flatten to just content strings for compatibility
        # Separate known sections from custom sections
        result = {}
        custom_sections = []
        for k, v in sections.items():
            if not v["content"].strip():
                continue
            if k.startswith("custom_"):
                custom_sections.append({
                    "key": k,
                    "label": k.replace("custom_", "").replace("_", " ").title(),
                    "content": v["content"],
                })
            else:
                result[k] = v["content"]
        if custom_sections:
            result["custom_sections"] = custom_sections
        return result

    def _extract_skills(self, text: str) -> Dict[str, List[str]]:
        """Extract and categorize skills from resume text — universal (all disciplines)."""
        text_lower = text.lower()

        programming_languages = [
            "python", "java", "javascript", "typescript", "c++", "c#", "c",
            "ruby", "go", "golang", "rust", "swift", "kotlin", "scala",
            "php", "r", "matlab", "perl", "dart", "lua", "haskell",
            "elixir", "clojure", "julia", "objective-c", "assembly",
        ]

        frameworks = [
            "react", "angular", "vue", "vue.js", "next.js", "nextjs", "nuxt",
            "express", "express.js", "fastapi", "django", "flask", "spring",
            "spring boot", "rails", "ruby on rails", "laravel", "symfony",
            "svelte", "gatsby", "remix", "astro", "nest.js", "nestjs",
            ".net", "asp.net", "blazor", "xamarin", "flutter", "react native",
        ]

        databases = [
            "postgresql", "mysql", "mongodb", "redis", "elasticsearch",
            "sqlite", "oracle", "sql server", "cassandra", "dynamodb",
            "neo4j", "couchdb", "firestore", "firebase", "supabase",
            "cockroachdb", "mariadb", "influxdb", "timescaledb",
        ]

        cloud_devops = [
            "aws", "azure", "gcp", "google cloud", "docker", "kubernetes",
            "terraform", "ansible", "jenkins", "github actions", "gitlab ci",
            "ci/cd", "nginx", "apache", "linux", "bash", "shell",
            "vercel", "netlify", "heroku", "digitalocean", "cloudflare",
        ]

        ai_ml = [
            "machine learning", "deep learning", "tensorflow", "pytorch",
            "keras", "scikit-learn", "sklearn", "pandas", "numpy",
            "opencv", "nlp", "natural language processing", "computer vision",
            "transformers", "hugging face", "langchain", "openai",
            "neural networks", "reinforcement learning", "generative ai",
        ]

        tools = [
            "git", "github", "gitlab", "bitbucket", "jira", "confluence",
            "figma", "sketch", "adobe", "photoshop", "illustrator",
            "postman", "swagger", "graphql", "rest", "api",
            "webpack", "vite", "babel", "eslint", "prettier",
            "tailwindcss", "tailwind", "bootstrap", "sass", "less",
            "storybook", "cypress", "jest", "mocha", "selenium",
        ]

        soft_skills = [
            "leadership", "communication", "teamwork", "problem solving",
            "critical thinking", "project management", "agile", "scrum",
            "time management", "collaboration", "mentoring", "presentation",
            "negotiation", "decision making", "strategic planning",
            "stakeholder management", "cross-functional", "analytical",
        ]

        # ── Universal domain skill categories ──
        finance_accounting = [
            "financial analysis", "financial modeling", "accounting", "bookkeeping",
            "taxation", "gst", "auditing", "budgeting", "cost accounting",
            "management accounting", "financial reporting", "balance sheet",
            "profit and loss", "accounts payable", "accounts receivable",
            "tally", "quickbooks", "sap", "sap fico", "xero", "zoho books",
            "mutual funds", "equity research", "portfolio management",
            "risk management", "banking", "insurance", "investment banking",
            "credit analysis", "treasury", "forex",
        ]

        business_management = [
            "business analysis", "business development", "business strategy",
            "operations management", "supply chain", "logistics", "procurement",
            "inventory management", "lean management", "six sigma", "kaizen",
            "process improvement", "vendor management", "erp", "crm",
            "salesforce", "hubspot", "zoho crm", "business intelligence",
            "market research", "competitive analysis", "swot analysis",
            "feasibility study", "kpi", "okr", "balanced scorecard",
            "consulting", "management consulting", "change management",
        ]

        marketing_communications = [
            "digital marketing", "social media marketing", "content marketing",
            "seo", "sem", "google ads", "facebook ads", "meta ads",
            "instagram marketing", "email marketing", "mailchimp",
            "google analytics", "marketing automation", "copywriting",
            "content writing", "content strategy", "brand management",
            "public relations", "media planning", "advertising",
            "influencer marketing", "affiliate marketing", "lead generation",
            "conversion optimization", "a/b testing", "marketing analytics",
            "event management", "campaign management",
        ]

        design_creative = [
            "ui design", "ux design", "ui/ux", "graphic design", "visual design",
            "product design", "interaction design", "user research",
            "wireframing", "prototyping", "adobe xd", "indesign",
            "after effects", "premiere pro", "canva", "coreldraw",
            "typography", "branding", "logo design", "motion graphics",
            "3d modeling", "blender", "maya", "cinema 4d", "autocad",
            "revit", "sketchup", "rhino", "solidworks", "catia",
            "animation", "video editing", "photography", "color theory",
        ]

        healthcare_pharma = [
            "clinical research", "clinical trials", "pharmacology",
            "pharmaceutical", "drug development", "pharmacovigilance",
            "good manufacturing practices", "gmp", "quality control", "quality assurance",
            "hplc", "chromatography", "spectroscopy", "microbiology",
            "biotechnology", "biomedical", "pathology", "diagnostics",
            "medical devices", "regulatory affairs", "fda", "ich guidelines",
            "patient care", "healthcare management", "public health",
            "epidemiology", "biostatistics", "clinical data management",
        ]

        science_research = [
            "research methodology", "scientific writing", "data collection",
            "laboratory techniques", "statistical analysis", "spss",
            "literature review", "hypothesis testing", "experiment design",
            "microscopy", "pcr", "gel electrophoresis", "cell culture",
            "sample preparation", "calibration", "titration",
            "environmental testing", "material testing", "quality testing",
            "iso standards", "standard operating procedures",
        ]

        legal = [
            "legal research", "contract drafting", "contract review",
            "compliance", "regulatory compliance", "corporate law",
            "intellectual property", "litigation", "arbitration",
            "legal writing", "case analysis", "due diligence",
            "company law", "labor law", "employment law",
            "cyber law", "data privacy", "gdpr", "legal advisory",
        ]

        education_training = [
            "curriculum development", "lesson planning", "pedagogy",
            "classroom management", "e-learning", "instructional design",
            "learning management system", "lms", "moodle", "canvas",
            "student assessment", "tutoring", "coaching",
            "educational technology", "edtech", "special education",
        ]

        media_journalism = [
            "journalism", "reporting", "news writing", "editing",
            "proofreading", "publishing", "media production",
            "broadcast", "documentary", "scriptwriting", "blogging",
            "podcasting", "social media management", "content creation",
            "wordpress", "cms", "press release",
        ]

        hr_operations = [
            "recruitment", "talent acquisition", "onboarding",
            "employee engagement", "performance management", "payroll",
            "compensation and benefits", "training and development",
            "hr management", "organizational development",
            "conflict resolution", "labor relations", "hr analytics",
            "succession planning", "workforce planning",
        ]

        data_analytics = [
            "data analysis", "data visualization", "business analytics",
            "excel", "advanced excel", "vlookup", "pivot tables", "macros", "vba",
            "power bi", "tableau", "qlik", "looker", "google data studio",
            "sql", "data mining", "etl", "data warehousing",
            "snowflake", "bigquery", "redshift", "dbt",
            "statistics", "regression", "forecasting", "predictive analytics",
            "mis reporting", "dashboard", "reporting",
        ]

        def find_matches(skill_list: List[str]) -> List[str]:
            found = []
            for skill in skill_list:
                # Use word boundary for short skills, substring for longer ones
                if len(skill) <= 3:
                    if re.search(r'\b' + re.escape(skill) + r'\b', text_lower):
                        found.append(skill.title() if len(skill) > 2 else skill.upper())
                else:
                    if skill in text_lower:
                        found.append(skill.title())
            return found

        return {
            "programming_languages": find_matches(programming_languages),
            "frameworks": find_matches(frameworks),
            "databases": find_matches(databases),
            "cloud_devops": find_matches(cloud_devops),
            "ai_ml": find_matches(ai_ml),
            "tools": find_matches(tools),
            "soft_skills": find_matches(soft_skills),
            # Universal domain categories
            "finance_accounting": find_matches(finance_accounting),
            "business_management": find_matches(business_management),
            "marketing_communications": find_matches(marketing_communications),
            "design_creative": find_matches(design_creative),
            "healthcare_pharma": find_matches(healthcare_pharma),
            "science_research": find_matches(science_research),
            "legal": find_matches(legal),
            "education_training": find_matches(education_training),
            "media_journalism": find_matches(media_journalism),
            "hr_operations": find_matches(hr_operations),
            "data_analytics": find_matches(data_analytics),
        }


# Singleton instance
resume_parser = ResumeParser()
