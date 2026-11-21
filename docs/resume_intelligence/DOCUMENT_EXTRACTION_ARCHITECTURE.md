# HIREVIX — DOCUMENT EXTRACTION & MULTI-PARSER ARCHITECTURE

**Version:** 4.0  
**Module:** Document Ingestion, Multi-Format Extraction & Telemetry  

---

## 1. Multi-Format Extraction Pipeline Overview

The Hirevix extraction engine is designed for zero data loss, multi-column layout preservation, and resilient failover across diverse document formats.

```mermaid
flowchart TD
    A[Uploaded File Buffer] --> B{Extension Detection}
    B -->|.pdf| C[PyMuPDF Fitz Layout-Aware Engine]
    B -->|.docx, .doc| D[python-docx Table & Body XML Extractor]
    B -->|.png, .jpg, .webp| E[High-Res OCR Engine]
    B -->|.txt, .rtf| F[Normalized UTF-8 Text Decoder]

    C --> G{Word Count >= 30?}
    G -->|Yes| H[Layout Normalizer & Spanning Header Detection]
    G -->|No| I[Secondary PDFPlumber + Block Sort Fallback]

    I --> J{Word Count >= 30?}
    J -->|Yes| H
    J -->|No| K[Local PyMuPDF / Gemini Multimodal Vision OCR]
    K --> H

    D --> H
    E --> H
    F --> H

    H --> L[Structured Section & Entity Extraction Agent]
    L --> M[Extraction Self-Check & Confidence Calculation]
    M --> N[Canonical Extraction Output Object]
```

---

## 2. Multi-Column Reading Order Preservation

Traditional PDF parsers read stream objects in z-index or generation order, causing two-column resumes (e.g., modern designs from Canva, Figma, or LaTeX) to interleave left and right columns:
*Incorrect Stream:* `[Job Title Left] [Skill Right] [Company Left] [Skill Right]`

The Hirevix layout-aware extractor (`_extract_page_text_layout_aware`):
1. **Identifies Top Spanning Headers:** Bounding boxes spanning >65% of the page width or positioned at the top `y1 <= ph * 0.18` are preserved as full-width header blocks (e.g., Name, Contact anchors, Summary).
2. **Scans for Vertical Split Gutters:** Sweeps candidate vertical cut lines from 25% to 65% of page width, calculating column crossing blocks.
3. **Segments into Independent Column Flows:** Left column blocks and right column blocks are sorted top-to-bottom independently, eliminating column scrambling.
4. **Bottom Spanning Blocks:** Preserves wide footer entries (e.g., references, declaration) after columns.

---

## 3. DOCX XML Table and Paragraph Ordering

The DOCX parser iterates through the underlying XML `w:body` container children in true document sequence (`doc.element.body`):
- `w:p` elements are extracted as linear paragraphs.
- `w:tbl` elements are parsed into clean pipe-delimited tables (`Col1 | Col2 | Col3`) with adjacent duplicate merge cells removed.
- Header and footer parts (`doc.sections[].header` and `.footer`) are extracted and merged with appropriate contextual tags.

---

## 4. Elimination of Text Truncation

1. **Extraction Stage:** No arbitrary slice limits (`[:2000]` or similar) are permitted on extracted document text. The entire string is captured into `rawText`.
2. **Analysis Stage:** LLM reasoning context windows are expanded to allow comprehensive document evaluation without omitting education, certifications, or early work history.
3. **Telemetry & Verification:** Character count, word count, line count, detected sections, and font consistency metrics are generated and passed to the frontend for transparent inspection.
