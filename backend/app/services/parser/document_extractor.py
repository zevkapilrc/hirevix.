"""
Hirevix Universal Document Extraction Engine V4.0.
Provides multi-format document ingestion:
- PyMuPDF for native PDF text, layout blocks, lines, spans, and hyperlinks.
- python-docx for DOCX paragraphs, structured tables, headers, and footers.
- Local OCR (PaddleOCR architecture with PyMuPDF OCR / Vision OCR fallback)
  for JPG, JPEG, PNG, and scanned PDF pages.
- Scanned PDF detection: Triggers OCR only when meaningful text is absent.
- Strict session isolation: Operates directly on bytes or isolated temp paths.
"""

import os
import io
import re
import time
import uuid
import hashlib
from typing import Dict, Any, List, Optional, Tuple

try:
    import fitz  # PyMuPDF
    HAS_PYMUPDF = True
except ImportError:
    HAS_PYMUPDF = False

try:
    import docx
    HAS_DOCX = True
except ImportError:
    HAS_DOCX = False

try:
    from PIL import Image
    HAS_PIL = True
except ImportError:
    HAS_PIL = False

# Attempt to load local PaddleOCR lazily if installed in the environment
HAS_PADDLEOCR = False
_paddle_ocr_instance = None
try:
    import importlib.util
    if importlib.util.find_spec("paddleocr") is not None:
        HAS_PADDLEOCR = True
except Exception:
    HAS_PADDLEOCR = False


class DocumentExtractor:
    """Enterprise multi-format resume extractor with layout detection and local OCR."""

    def __init__(self):
        self.min_text_word_count = 30

    def _get_paddleocr_engine(self):
        """Lazy initializer for local PaddleOCR."""
        global _paddle_ocr_instance
        if not HAS_PADDLEOCR:
            return None
        if _paddle_ocr_instance is None:
            try:
                from paddleocr import PaddleOCR
                # Local inference without network requirement
                _paddle_ocr_instance = PaddleOCR(
                    use_angle_cls=True,
                    lang="en",
                    show_log=False,
                )
            except Exception as e:
                print(f"[DocumentExtractor] PaddleOCR initialization failed: {e}")
                _paddle_ocr_instance = None
        return _paddle_ocr_instance

    def extract_document(
        self,
        file_bytes: bytes,
        filename: str = "resume.pdf",
        analysis_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Main extraction entry point.
        Identifies format and executes appropriate pipeline with zero cross-contamination.
        """
        analysis_id = analysis_id or f"analysis_{uuid.uuid4().hex}"
        ext = ("." + filename.rsplit(".", 1)[-1].lower()) if "." in filename else ".pdf"
        if ext == ".pdf":
            return self._extract_pdf(file_bytes, filename, analysis_id)
        elif ext in [".docx", ".doc"]:
            return self._extract_docx(file_bytes, filename, analysis_id)
        elif ext == ".odt":
            return self._extract_odt(file_bytes, filename, analysis_id)
        elif ext in [".html", ".htm"]:
            return self._extract_html(file_bytes, filename, analysis_id)
        elif ext == ".rtf":
            return self._extract_rtf(file_bytes, filename, analysis_id)
        elif ext in [".png", ".jpg", ".jpeg", ".webp", ".tiff", ".tif"]:
            return self._extract_image(file_bytes, filename, ext, analysis_id)
        else:
            # Plain text fallback
            try:
                text = file_bytes.decode("utf-8")
            except UnicodeDecodeError:
                text = file_bytes.decode("latin-1", errors="ignore")
            return self._build_extraction_payload(
                text=text,
                page_texts={"page_1": text},
                page_count=1,
                file_type="txt",
                filename=filename,
                ocr_used=False,
                analysis_id=analysis_id,
            )

    extract = extract_document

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

        spanning_blocks = []
        column_candidate_blocks = []

        for b in text_blocks:
            x0, y0, x1, y1, btext = b[0], b[1], b[2], b[3], b[4]
            width = x1 - x0
            is_top_header = (y1 <= ph * 0.18 and width > pw * 0.45 and x0 < pw * 0.30)
            is_bottom_footer = (y0 >= ph * 0.88 and width > pw * 0.45)
            if width > pw * 0.65 or (x0 < pw * 0.22 and x1 > pw * 0.78) or is_top_header or is_bottom_footer:
                spanning_blocks.append(b)
            else:
                column_candidate_blocks.append(b)

        if not column_candidate_blocks:
            sorted_blocks = sorted(text_blocks, key=lambda b: (b[1], b[0]))
            return "\n".join(b[4].strip() for b in sorted_blocks) + "\n", False

        best_split_x = None
        min_crossing_blocks = float("inf")
        best_balance = 0

        for split_pct in range(25, 65, 2):
            split_x = pw * (split_pct / 100.0)
            left_words = sum(len(b[4].split()) for b in column_candidate_blocks if b[2] <= split_x + 5)
            right_words = sum(len(b[4].split()) for b in column_candidate_blocks if b[0] >= split_x - 5)
            crossing = [b for b in column_candidate_blocks if b[0] < split_x - 5 and b[2] > split_x + 5]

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

    def _extract_pdf(
        self,
        file_bytes: bytes,
        filename: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """PyMuPDF extraction with intelligent scanned PDF detection and OCR failover."""
        if not HAS_PYMUPDF:
            raise RuntimeError("PyMuPDF (fitz) is required for PDF extraction.")

        try:
            doc = fitz.open(stream=file_bytes, filetype="pdf")
        except Exception as e:
            from ...core.exceptions import CorruptedFileError
            raise CorruptedFileError(f"Corrupted or unreadable PDF: {str(e)}")

        if doc.is_encrypted:
            if doc.needs_pass or not doc.authenticate(""):
                doc.close()
                from ...core.exceptions import FileValidationError
                raise FileValidationError("Password-protected PDFs are not supported. Please remove the password and re-upload.")

        page_count = len(doc)
        if page_count == 0:
            doc.close()
            from ...core.exceptions import FileValidationError
            raise FileValidationError("PDF document appears empty (0 pages).")

        page_texts: Dict[str, str] = {}
        all_blocks: List[Dict[str, Any]] = []
        all_links: List[str] = []
        total_extracted_words = 0

        for page_idx in range(page_count):
            page_key = f"page_{page_idx + 1}"
            page = doc[page_idx]

            # 1. Native layout-aware text extraction
            text, _ = self._extract_page_text_layout_aware(page)
            page_texts[page_key] = text
            words = text.split()
            total_extracted_words += len(words)

            # 2. Extract layout blocks & font spans
            try:
                blocks = page.get_text("blocks")
                for b in blocks:
                    if len(b) >= 5 and isinstance(b[4], str) and b[4].strip():
                        all_blocks.append({
                            "page": page_idx + 1,
                            "bbox": [round(coord, 2) for coord in b[:4]],
                            "text": b[4].strip(),
                        })
            except Exception:
                pass

            # 3. Extract embedded URIs / hyperlinks
            try:
                for link in page.get_links():
                    uri = link.get("uri")
                    if uri and uri.startswith(("http://", "https://", "mailto:")):
                        all_links.append(uri)
            except Exception:
                pass

        combined_text = "\n\n".join(page_texts.values()).strip()

        # Scanned PDF Detection
        # If words per page is low (< 25 words avg) or total words < 30, it is likely scanned or image-based
        is_scanned = (total_extracted_words < self.min_text_word_count) or (
            page_count > 0 and (total_extracted_words / page_count) < 20
        )

        ocr_used = False
        ocr_confidence = 1.0
        ocr_engine_name = None

        if is_scanned:
            # Trigger OCR Pipeline on PDF pages
            ocr_text, ocr_conf, ocr_engine_name, ocr_pages = self._ocr_pdf_pages(doc, page_count)
            if len(ocr_text.split()) > total_extracted_words:
                combined_text = ocr_text
                ocr_used = True
                ocr_confidence = ocr_conf
                if ocr_pages:
                    page_texts = ocr_pages
                else:
                    page_texts = {"page_1": ocr_text}

        doc.close()

        payload = self._build_extraction_payload(
            text=combined_text,
            page_texts=page_texts,
            page_count=page_count,
            file_type="pdf",
            filename=filename,
            ocr_used=ocr_used,
            ocr_engine=ocr_engine_name,
            ocr_confidence=ocr_confidence,
            analysis_id=analysis_id,
            links=list(set(all_links)),
            blocks=all_blocks,
        )
        return payload

    def _extract_docx(
        self,
        file_bytes: bytes,
        filename: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """python-docx extraction extracting paragraphs, headings, tables, headers, and footers in document reading order."""
        if not HAS_DOCX:
            raise RuntimeError("python-docx is required for DOCX extraction.")

        # Check for legacy binary .doc format masquerading as .docx
        if file_bytes[:8] == b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
            from ...core.exceptions import UnsupportedFileTypeError
            raise UnsupportedFileTypeError("Legacy Word 97-2003 binary format (.doc) is not supported. Please save or re-export as .docx or .pdf.")

        doc_stream = io.BytesIO(file_bytes)
        try:
            doc = docx.Document(doc_stream)
        except Exception as e:
            from ...core.exceptions import CorruptedFileError
            raise CorruptedFileError(f"Corrupted or invalid DOCX document: {str(e)}")

        body_elements_text: List[str] = []
        links: List[str] = []
        tables_count = len(doc.tables)

        # Extract embedded hyperlink relationships
        try:
            for rel in doc.part.rels.values():
                if hasattr(rel, "target_ref") and rel.target_ref:
                    target = str(rel.target_ref)
                    if target.startswith(("http://", "https://", "mailto:")):
                        links.append(target)
        except Exception:
            pass

        # Extract headers
        header_text: List[str] = []
        footer_text: List[str] = []
        for s in doc.sections:
            try:
                for hp in s.header.paragraphs:
                    if hp.text.strip():
                        header_text.append(hp.text.strip())
            except Exception:
                pass
            try:
                for fp in s.footer.paragraphs:
                    if fp.text.strip():
                        footer_text.append(fp.text.strip())
            except Exception:
                pass

        # Extract body elements in true XML document order
        try:
            for child in doc.element.body:
                tag = child.tag.split("}")[-1] if "}" in child.tag else child.tag
                if tag == "p":
                    p = docx.text.paragraph.Paragraph(child, doc)
                    pt = p.text.strip()
                    if pt:
                        body_elements_text.append(pt)
                elif tag == "tbl":
                    tbl = docx.table.Table(child, doc)
                    rows_text = []
                    for row in tbl.rows:
                        row_cells = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                        if row_cells:
                            unique_cells = []
                            for c in row_cells:
                                if not unique_cells or c != unique_cells[-1]:
                                    unique_cells.append(c)
                            rows_text.append(" | ".join(unique_cells))
                    if rows_text:
                        body_elements_text.append("\n".join(rows_text))
        except Exception:
            for p in doc.paragraphs:
                if p.text.strip():
                    body_elements_text.append(p.text.strip())
            for tbl in doc.tables:
                rows_text = [" | ".join(cell.text.strip() for cell in row.cells if cell.text.strip()) for row in tbl.rows]
                if rows_text:
                    body_elements_text.append("\n".join(rows_text))

        all_parts = []
        if header_text:
            all_parts.append("\n".join(header_text))
        if body_elements_text:
            all_parts.append("\n".join(body_elements_text))
        if footer_text:
            all_parts.append("\n".join(footer_text))

        combined_text = "\n\n".join(all_parts).strip()

        # Find URLs via regex
        found_urls = re.findall(r'https?://[^\s<>"]+|www\.[^\s<>"]+', combined_text)
        links.extend(found_urls)

        return self._build_extraction_payload(
            text=combined_text,
            page_texts={"page_1": combined_text},
            page_count=1,
            file_type="docx",
            filename=filename,
            ocr_used=False,
            analysis_id=analysis_id,
            links=list(set(links)),
            tables_count=tables_count,
        )

    def _extract_image(
        self,
        file_bytes: bytes,
        filename: str,
        ext: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """OCR pipeline for image resumes (JPG, JPEG, PNG, WEBP)."""
        ocr_text, confidence, engine_name = self._ocr_image_bytes(file_bytes)

        return self._build_extraction_payload(
            text=ocr_text,
            page_texts={"page_1": ocr_text},
            page_count=1,
            file_type=ext.replace(".", ""),
            filename=filename,
            ocr_used=True,
            ocr_engine=engine_name,
            ocr_confidence=confidence,
            analysis_id=analysis_id,
        )

    def _ocr_image_bytes(self, image_bytes: bytes) -> Tuple[str, float, str]:
        """Local OCR runner with PaddleOCR -> PyMuPDF OCR -> Fallback."""
        # Option 1: Local PaddleOCR
        paddle_engine = self._get_paddleocr_engine()
        if paddle_engine is not None:
            try:
                # PaddleOCR accepts numpy array or raw bytes/path
                import numpy as np
                image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
                img_np = np.array(image)
                results = paddle_engine.ocr(img_np, cls=True)

                extracted_lines = []
                confidences = []
                if results and len(results) > 0 and results[0]:
                    for line in results[0]:
                        text_box = line[1]  # (text, confidence)
                        extracted_lines.append(text_box[0])
                        confidences.append(float(text_box[1]))

                if extracted_lines:
                    avg_conf = sum(confidences) / max(1, len(confidences))
                    return "\n".join(extracted_lines), round(avg_conf, 2), "PaddleOCR Local"
            except Exception as e:
                print(f"[DocumentExtractor] Local PaddleOCR inference error: {e}")

        # Option 2: PyMuPDF OCR Engine (via page pixmap)
        if HAS_PYMUPDF:
            try:
                # Render image to PDF page and execute fitz get_textpage_ocr
                temp_doc = fitz.open()
                img = fitz.Pixmap(image_bytes)
                rect = fitz.Rect(0, 0, img.width, img.height)
                page = temp_doc.new_page(width=img.width, height=img.height)
                page.insert_image(rect, pixmap=img)

                if hasattr(page, "get_textpage_ocr"):
                    ocr_page = page.get_textpage_ocr(language="eng", dpi=300)
                    ocr_text = ocr_page.extractText()
                    temp_doc.close()
                    if ocr_text and len(ocr_text.split()) > 15:
                        return ocr_text.strip(), 0.90, "PyMuPDF OCR"
                temp_doc.close()
            except Exception as e:
                print(f"[DocumentExtractor] PyMuPDF OCR error: {e}")

        # Option 3: Centralized AI Core Multimodal Vision OCR Fallback
        try:
            vision_text = self._gemini_vision_ocr(image_bytes)
            if vision_text and len(vision_text.split()) > 15:
                return vision_text, 0.95, "AI Core Gemini Vision OCR"
        except Exception as e:
            print(f"[DocumentExtractor] AI Core Vision OCR fallback error: {e}")

        return "", 0.0, "None"

    def _ocr_pdf_pages(self, doc, page_count: int) -> Tuple[str, float, str, Dict[str, str]]:
        """Renders scanned PDF pages to pixmaps and applies OCR."""
        page_results = []
        page_map: Dict[str, str] = {}
        confidences = []
        engine_used = "Local OCR"

        for page_idx in range(min(page_count, 5)):  # Cap at 5 pages for scan performance
            page = doc[page_idx]
            try:
                # Render page to high-res image (2.0 zoom)
                pix = page.get_pixmap(matrix=fitz.Matrix(2.0, 2.0))
                img_bytes = pix.tobytes("png")
                text, conf, eng = self._ocr_image_bytes(img_bytes)
                if text.strip():
                    page_key = f"page_{page_idx + 1}"
                    page_results.append(f"[Page {page_idx + 1}]\n{text.strip()}")
                    page_map[page_key] = text.strip()
                    confidences.append(conf)
                    engine_used = eng
            except Exception as ex:
                print(f"[DocumentExtractor] Scanned page {page_idx + 1} OCR error: {ex}")

        if page_results:
            avg_conf = sum(confidences) / max(1, len(confidences))
            return "\n\n".join(page_results), round(avg_conf, 2), engine_used, page_map
        return "", 0.0, "None", {}

    def _gemini_vision_ocr(self, image_bytes: bytes) -> str:
        """High-precision multimodal document extraction routed cleanly through AI Core 2.0."""
        import asyncio
        import concurrent.futures
        from ..ai_core import ai_core_gateway
        from ..ai_core.types import AIRequest

        if not image_bytes:
            return ""

        prompt = (
            "Extract ALL resume text verbatim from this document. Maintain exact layout, headings, "
            "bullet points, companies, and dates. Do not summarize or invent missing text."
        )
        req = AIRequest(
            task_id="resume_parsing_ocr",
            prompt=prompt,
            expect_json=False,
            multimodal_bytes=image_bytes,
            multimodal_mime="image/png",
            timeout_seconds=24.0,
        )

        async def _run():
            res = await ai_core_gateway.execute(req)
            return str(res.data).strip() if res.success and res.data else ""

        try:
            loop = asyncio.get_running_loop()
            if loop.is_running():
                with concurrent.futures.ThreadPoolExecutor(max_workers=1) as ex:
                    return ex.submit(asyncio.run, _run()).result(timeout=26.0)
        except RuntimeError:
            pass

        try:
            return asyncio.run(_run())
        except Exception as e:
            print(f"[DocumentExtractor] AI Core Vision OCR error: {e}")
            return ""

    def _extract_odt(
        self,
        file_bytes: bytes,
        filename: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """Native ODT (OpenDocument Text) parser reading content.xml paragraphs, headings, tables, and links."""
        import zipfile
        import xml.etree.ElementTree as ET

        lines: List[str] = []
        links: List[str] = []
        tables_count = 0
        try:
            with zipfile.ZipFile(io.BytesIO(file_bytes), "r") as zf:
                xml_bytes = zf.read("content.xml")
            root = ET.fromstring(xml_bytes)
            for elem in root.iter():
                tag = elem.tag.split("}")[-1].lower()
                if tag == "table":
                    tables_count += 1
                elif tag in {"h", "p"}:
                    text = "".join(elem.itertext()).strip()
                    if text:
                        lines.append(text)
                elif tag == "a":
                    for k, v in elem.attrib.items():
                        if k.endswith("href") and v:
                            links.append(v.strip())
        except Exception as e:
            print(f"[DocumentExtractor] ODT parse error: {e}")

        full_text = "\n".join(lines)
        blocks = [
            {"text": ln, "page": 1, "block_index": idx, "method": "odt_native"}
            for idx, ln in enumerate(lines)
        ]
        return self._build_extraction_payload(
            text=full_text,
            page_texts={"page_1": full_text},
            page_count=1,
            file_type="odt",
            filename=filename,
            ocr_used=False,
            analysis_id=analysis_id,
            links=list(dict.fromkeys(links)),
            blocks=blocks,
            tables_count=tables_count,
        )

    def _extract_html(
        self,
        file_bytes: bytes,
        filename: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """Native HTML resume parser preserving reading order, headings, lists, tables, and hyperlinks."""
        from html.parser import HTMLParser

        try:
            raw_html = file_bytes.decode("utf-8")
        except UnicodeDecodeError:
            raw_html = file_bytes.decode("latin-1", errors="ignore")

        class _ResumeHTMLParser(HTMLParser):
            def __init__(self):
                super().__init__()
                self.skip_depth = 0
                self.blocks: List[str] = []
                self.current: List[str] = []
                self.links: List[str] = []

            def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]):
                t = tag.lower()
                if t in {"script", "style", "noscript"}:
                    self.skip_depth += 1
                    return
                if t == "a":
                    for k, v in attrs:
                        if k.lower() == "href" and v and not v.startswith("#"):
                            self.links.append(v.strip())
                if t in {"p", "div", "li", "tr", "h1", "h2", "h3", "h4", "h5", "h6", "br", "section"}:
                    self._flush()
                    if t == "li":
                        self.current.append("- ")

            def handle_endtag(self, tag: str):
                t = tag.lower()
                if t in {"script", "style", "noscript"}:
                    self.skip_depth = max(0, self.skip_depth - 1)
                    return
                if t in {"p", "div", "li", "tr", "h1", "h2", "h3", "h4", "h5", "h6", "section"}:
                    self._flush()

            def handle_data(self, data: str):
                if self.skip_depth == 0:
                    cleaned = re.sub(r"\s+", " ", data)
                    if cleaned.strip():
                        self.current.append(cleaned)

            def _flush(self):
                joined = "".join(self.current).strip()
                if joined and joined != "-":
                    self.blocks.append(joined)
                self.current = []

        parser = _ResumeHTMLParser()
        parser.feed(raw_html)
        parser._flush()

        full_text = "\n".join(parser.blocks)
        blocks = [
            {"text": ln, "page": 1, "block_index": idx, "method": "html_native"}
            for idx, ln in enumerate(parser.blocks)
        ]
        return self._build_extraction_payload(
            text=full_text,
            page_texts={"page_1": full_text},
            page_count=1,
            file_type="html",
            filename=filename,
            ocr_used=False,
            analysis_id=analysis_id,
            links=list(dict.fromkeys(parser.links)),
            blocks=blocks,
        )

    def _extract_rtf(
        self,
        file_bytes: bytes,
        filename: str,
        analysis_id: str,
    ) -> Dict[str, Any]:
        """Native RTF parser stripping control groups and decoding Unicode escapes."""
        raw = file_bytes.decode("latin-1", errors="ignore")
        # Drop non-content destination groups (fonttbl, colortbl, stylesheet, info, pict, object)
        raw = re.sub(r"\{\\\*?[^{}]*\}", " ", raw)
        # Decode \uN? Unicode escapes
        def _decode_u(m: re.Match) -> str:
            code = int(m.group(1))
            if code < 0:
                code += 65536
            return chr(code)

        raw = re.sub(r"\\u(-?\d+)\??", _decode_u, raw)
        raw = re.sub(r"\\par\b|\\line\b", "\n", raw)
        raw = re.sub(r"\\tab\b", " ", raw)
        raw = re.sub(r"\\[a-zA-Z]+-?\d*\s?", "", raw)
        raw = raw.replace("{", "").replace("}", "")
        lines = [ln.strip() for ln in raw.splitlines() if ln.strip()]
        full_text = "\n".join(lines)
        blocks = [
            {"text": ln, "page": 1, "block_index": idx, "method": "rtf_native"}
            for idx, ln in enumerate(lines)
        ]
        return self._build_extraction_payload(
            text=full_text,
            page_texts={"page_1": full_text},
            page_count=1,
            file_type="rtf",
            filename=filename,
            ocr_used=False,
            analysis_id=analysis_id,
            blocks=blocks,
        )

    @staticmethod
    def detect_document_language(text: str) -> str:
        """Detect primary script/language (supports English, Tamil, Devanagari, and Unicode)."""
        if not text:
            return "unknown"
        tamil_chars = sum(1 for ch in text if "\u0B80" <= ch <= "\u0BFF")
        devanagari_chars = sum(1 for ch in text if "\u0900" <= ch <= "\u097F")
        latin_chars = sum(1 for ch in text if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))
        if tamil_chars >= 15:
            return "ta+en" if latin_chars >= 30 else "ta"
        if devanagari_chars >= 15:
            return "hi+en" if latin_chars >= 30 else "hi"
        return "en"

    def _build_extraction_payload(
        self,
        text: str,
        page_texts: Dict[str, str],
        page_count: int,
        file_type: str,
        filename: str,
        ocr_used: bool,
        analysis_id: str,
        ocr_engine: Optional[str] = None,
        ocr_confidence: float = 1.0,
        links: Optional[List[str]] = None,
        blocks: Optional[List[Dict[str, Any]]] = None,
        tables_count: int = 0,
    ) -> Dict[str, Any]:
        """Constructs standardized extraction report with confidence metrics."""
        cleaned_text = re.sub(r'[ \t]+', ' ', text)
        words = cleaned_text.split()
        word_count = len(words)
        char_count = len(cleaned_text)

        # Baseline extraction confidence calculation
        if word_count >= 100:
            confidence = 98.0
        elif word_count >= 50:
            confidence = 88.0
        elif word_count >= 20:
            confidence = 72.0
        else:
            confidence = 45.0

        if ocr_used:
            confidence = min(confidence, round(ocr_confidence * 100.0, 1))

        # Basic contact discovery for initial hints
        emails = re.findall(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+', cleaned_text)
        phones = re.findall(r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', cleaned_text)

        return {
            "analysis_id": analysis_id,
            "filename": filename,
            "file_type": file_type,
            "text": cleaned_text,
            "page_texts": page_texts,
            "page_count": page_count,
            "word_count": word_count,
            "char_count": char_count,
            "ocr_used": ocr_used,
            "ocr_engine": ocr_engine,
            "ocr_confidence": ocr_confidence,
            "extraction_confidence": confidence,
            "detected_links": links or [],
            "blocks": blocks or [],
            "tables_count": tables_count,
            "detected_language": self.detect_document_language(cleaned_text),
            "contact_hints": {
                "email": emails[0] if emails else None,
                "phone": phones[0] if phones else None,
            }
        }


# Singleton document extractor instance
document_extractor = DocumentExtractor()
