# HIREVIX — MULTI-ENGINE DOCUMENT EXTRACTION ARCHITECTURE
## Robust Ingestion for Complex Layouts, Tables, Columns & Scans

**Engine Architecture:** 3-Tier Multi-Engine Ingestion  
**Supported Formats:** PDF, DOCX, DOC, RTF, TXT, PNG, JPG, WEBP  

---

## 1. Architectural Diagram

```
                 Uploaded Resume (PDF/DOCX/Images)
                                │
             ┌──────────────────┴──────────────────┐
             ▼                                     ▼
      PDF Document                           DOCX / Word
             │                                     │
    ┌────────┴────────┐                       python-docx
    ▼                 ▼                            │
Stage 1:           Stage 2:                        │
PyMuPDF Multi-Col  PDFPlumber Table/Block          │
Layout Engine      Extraction Engine               │
    │                 │                            │
    └────────┬────────┘                            │
             ▼                                     │
   Word Count < 30 Words?                          │
       ┌─────┴─────┐                               │
       │ YES       │ NO                            │
       ▼           │                               │
Stage 3:           │                               │
Gemini Flash       │                               │
Vision OCR Engine  │                               │
       │           │                               │
       └─────┬─────┘                               │
             │                                     │
             ▼                                     ▼
        Unified Raw Document Text Stream (Zero-Loss UTF-8)
```

---

## 2. Multi-Engine Parsing Stages

### Stage 1: PyMuPDF Layout-Aware Stream
- **Purpose:** Primary high-speed extraction engine (<40ms per page).
- **Multi-Column Detection:** Analyzes horizontal bounding boxes (`bbox`) and column gutters. When a multi-column layout is detected (e.g. Canva or Figma 2-column resumes), lines are grouped into left and right columns before concatenation, completely eliminating interleaved text contamination.
- **Font & Hierarchy Hinting:** Extracts font size distributions across page spans. The largest font span in the top 35% of page 1 is extracted as the candidate name hint.

### Stage 2: PDFPlumber Table-Aware Fallback
- **Purpose:** Secondary parser activated when PyMuPDF yields sparse text or table grids.
- **Table Extraction:** Extracts tabular cells (common in European and Indian academic CVs) and serializes them into structured row sequences.
- **Layout Sorting:** Retains vertical line coordinates (`top`) and horizontal margins (`x0`).

### Stage 3: Gemini Flash Vision OCR (Scanned / Image PDFs)
- **Purpose:** Tertiary fallback for scanned resumes, low-DPI photos, or non-searchable PDFs.
- **Vision Model:** Uses high-resolution image analysis to transcribe documents directly from page image renders, bypassing rasterization hurdles.

---

## 3. Pre-Processing & Text Normalization

Before passing extracted document text to the section parser:
1. **Hyphenated Word Rejoining:** Merges split words across line breaks (e.g. `distri-\nbuted` → `distributed`).
2. **Whitespace Normalization:** Normalizes tabs, non-breaking spaces, and excessive linebreaks (`\n{3,}` → `\n\n`).
3. **Bullet Cleansing:** Identifies and standardizes bullet symbols (`•`, `*`, `-`, `→`, `►`, `▸`, `▹`) while retaining hierarchy.
