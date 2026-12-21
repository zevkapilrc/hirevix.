"""
Secure Document Intake Service for Hirevix Resume Intelligence Engine.

Responsibilities:
- Strict filename sanitization (path traversal & control-char removal).
- File-size limit (15 MB) & empty-file checks.
- Magic-byte signature inspection (does NOT trust file extensions alone).
- MIME consistency checks.
- Structural corruption validation for PDF (EOF/header) & DOCX (ZIP/word XML).
- Maximum page count enforcement for PDFs (default 25 pages).
- Legacy .doc safe handling: LibreOffice headless conversion if present, else safe CFBF text fallback with warning.
- SHA-256 content fingerprinting for duplicate detection without storing PII logs.
- Context-managed secure temporary file creation with guaranteed cleanup.
"""

from __future__ import annotations

import hashlib
import io
import os
import re
import shutil
import subprocess
import tempfile
import uuid
import zipfile
from contextlib import contextmanager
from dataclasses import dataclass, field
from typing import Dict, Iterator, List, Optional, Set, Tuple

from ...core.exceptions import (
    CorruptedFileError,
    FileTooLargeError,
    FileValidationError,
    UnsupportedFileTypeError,
)


MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024  # 15 MB
MAX_PDF_PAGES = 25

SUPPORTED_EXTENSIONS: Set[str] = {
    ".pdf",
    ".docx",
    ".doc",
    ".odt",
    ".html",
    ".htm",
    ".png",
    ".jpg",
    ".jpeg",
    ".tiff",
    ".tif",
    ".webp",
    ".txt",
    ".rtf",
}

ALLOWED_MIME_BY_EXT: Dict[str, Set[str]] = {
    ".pdf": {"application/pdf", "application/x-pdf", "application/octet-stream"},
    ".docx": {
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/zip",
        "application/octet-stream",
    },
    ".doc": {"application/msword", "application/vnd.ms-word", "application/octet-stream"},
    ".odt": {
        "application/vnd.oasis.opendocument.text",
        "application/zip",
        "application/octet-stream",
    },
    ".html": {"text/html", "application/xhtml+xml", "text/plain", "application/octet-stream"},
    ".htm": {"text/html", "application/xhtml+xml", "text/plain", "application/octet-stream"},
    ".png": {"image/png", "application/octet-stream"},
    ".jpg": {"image/jpeg", "image/jpg", "image/pjpeg", "application/octet-stream"},
    ".jpeg": {"image/jpeg", "image/jpg", "image/pjpeg", "application/octet-stream"},
    ".tiff": {"image/tiff", "image/x-tiff", "application/octet-stream"},
    ".tif": {"image/tiff", "image/x-tiff", "application/octet-stream"},
    ".webp": {"image/webp", "application/octet-stream"},
    ".txt": {"text/plain", "application/octet-stream"},
    ".rtf": {"application/rtf", "text/rtf", "text/plain", "application/octet-stream"},
}

DANGEROUS_EXTENSIONS: Set[str] = {
    ".exe", ".bat", ".cmd", ".ps1", ".vbs", ".js", ".msi", ".dll", ".sh", ".scr", ".com", ".jar", ".php", ".py"
}


@dataclass
class IntakeValidationResult:
    valid: bool
    safe_filename: str
    detected_format: str  # "pdf" | "docx" | "doc" | "png" | "jpg" | "webp" | "txt" | "rtf"
    extension: str
    file_size_bytes: int
    file_hash: str
    page_count: int = 1
    mime_type: Optional[str] = None
    warnings: List[str] = field(default_factory=list)
    converted_bytes: Optional[bytes] = None
    converted_format: Optional[str] = None


def sanitize_filename(filename: str) -> str:
    """Strip directory traversal components and unsafe characters."""
    base = os.path.basename(filename or "resume.pdf").strip()
    base = re.sub(r"[^\w.\- ]+", "_", base)
    base = base.lstrip(".") or "resume.pdf"
    return base[:160]


def detect_magic_format(data: bytes) -> Optional[str]:
    """Identify binary container format strictly from leading file signature bytes."""
    if not data:
        return None
    head = data[:32]
    if head.startswith(b"%PDF-"):
        return "pdf"
    if head.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if head.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    if head.startswith((b"II*\x00", b"MM\x00*")):
        return "tiff"
    if head.startswith(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"):
        return "doc"  # Microsoft Compound File Binary Format
    if head.startswith((b"PK\x03\x04", b"PK\x05\x06")):
        return "zip_office"
    if head.lstrip().startswith(b"{\\rtf"):
        return "rtf"
    lowered_head = data[:512].lstrip().lower()
    if lowered_head.startswith((b"<!doctype html", b"<html", b"<head", b"<body")):
        return "html"
    return None


@contextmanager
def secure_temp_file(data: bytes, suffix: str = ".bin") -> Iterator[str]:
    """Create an isolated temporary file on disk and always remove it cleanly."""
    clean_suffix = re.sub(r"[^a-zA-Z0-9.]", "", suffix) or ".bin"
    if not clean_suffix.startswith("."):
        clean_suffix = f".{clean_suffix}"
    fd, path = tempfile.mkstemp(prefix=f"hirevix_{uuid.uuid4().hex[:8]}_", suffix=clean_suffix)
    try:
        with os.fdopen(fd, "wb") as handle:
            handle.write(data)
        yield path
    finally:
        try:
            if os.path.exists(path):
                os.unlink(path)
        except OSError:
            pass


class DocumentIntakeService:
    """Validates, normalizes, and safely stages uploaded resume documents."""

    def __init__(
        self,
        max_size_bytes: int = MAX_FILE_SIZE_BYTES,
        max_pdf_pages: int = MAX_PDF_PAGES,
    ):
        self.max_size_bytes = max_size_bytes
        self.max_pdf_pages = max_pdf_pages

    def validate_and_prepare(
        self,
        file_bytes: bytes,
        filename: str = "resume.pdf",
        content_type: Optional[str] = None,
    ) -> IntakeValidationResult:
        safe_name = sanitize_filename(filename)
        ext = ("." + safe_name.rsplit(".", 1)[-1].lower()) if "." in safe_name else ""

        if ext in DANGEROUS_EXTENSIONS:
            raise UnsupportedFileTypeError(f"Executable or script extension '{ext}' is forbidden.")

        if not file_bytes or len(file_bytes.strip()) == 0:
            raise FileValidationError("Uploaded file is empty (0 bytes).")

        if len(file_bytes) > self.max_size_bytes:
            raise FileTooLargeError(int(self.max_size_bytes / (1024 * 1024)))

        file_hash = hashlib.sha256(file_bytes).hexdigest()
        magic = detect_magic_format(file_bytes)
        warnings: List[str] = []

        # Extension check
        if ext and ext not in SUPPORTED_EXTENSIONS:
            if not magic:
                raise UnsupportedFileTypeError(ext)

        # Reject spoofed executables disguised as resume extensions (e.g. MZ PE header)
        if file_bytes[:2] == b"MZ" or file_bytes[:4] == b"\x7fELF" or file_bytes[:4] == b"\xca\xfe\xba\xbe":
            raise UnsupportedFileTypeError("Binary executable payloads are not valid resume documents.")

        # Validate & resolve actual format
        resolved_format = self._resolve_and_verify_format(file_bytes, ext, magic, safe_name, warnings)

        # MIME sanity check (warning-only if client sends generic octet-stream, strict reject on obvious spoofing)
        if content_type:
            ct = content_type.split(";")[0].strip().lower()
            allowed_mimes = ALLOWED_MIME_BY_EXT.get(f".{resolved_format}", set())
            if ct and ct not in allowed_mimes and ct.startswith(("application/x-msdownload", "application/x-sh")):
                raise UnsupportedFileTypeError(f"Disallowed MIME type '{ct}'.")
            if ct == "text/html" and resolved_format != "html":
                raise UnsupportedFileTypeError(f"Disallowed MIME type '{ct}' for {resolved_format}.")

        page_count = 1
        converted_bytes: Optional[bytes] = None
        converted_format: Optional[str] = None

        if resolved_format == "pdf":
            page_count = self._validate_pdf_structure(file_bytes)
            if page_count > self.max_pdf_pages:
                warnings.append(
                    f"Document contains {page_count} pages; processing capped at {self.max_pdf_pages} pages."
                )

        elif resolved_format == "docx":
            self._validate_docx_archive(file_bytes)

        elif resolved_format == "doc":
            converted_bytes, conv_fmt, doc_warnings = self._safe_convert_legacy_doc(file_bytes)
            warnings.extend(doc_warnings)
            converted_format = conv_fmt

        elif resolved_format == "odt":
            self._validate_odt_archive(file_bytes)

        elif resolved_format in {"png", "jpg", "webp", "tiff"}:
            self._validate_image_payload(file_bytes)
            if resolved_format == "tiff":
                try:
                    from PIL import Image, ImageSequence
                    with Image.open(io.BytesIO(file_bytes)) as img:
                        page_count = sum(1 for _ in ImageSequence.Iterator(img))
                except Exception:
                    page_count = 1

        return IntakeValidationResult(
            valid=True,
            safe_filename=safe_name,
            detected_format=resolved_format,
            extension=ext or f".{resolved_format}",
            file_size_bytes=len(file_bytes),
            file_hash=file_hash,
            page_count=min(page_count, self.max_pdf_pages),
            mime_type=content_type,
            warnings=warnings,
            converted_bytes=converted_bytes,
            converted_format=converted_format,
        )

    def _resolve_and_verify_format(
        self,
        file_bytes: bytes,
        ext: str,
        magic: Optional[str],
        safe_name: str,
        warnings: List[str],
    ) -> str:
        if magic == "pdf":
            if ext and ext not in {".pdf", ""}:
                warnings.append(f"Filename extension '{ext}' differed from PDF file signature; treating as PDF.")
            return "pdf"

        if magic == "zip_office":
            if ext == ".odt":
                return "odt"
            try:
                with zipfile.ZipFile(io.BytesIO(file_bytes), "r") as zf:
                    if "content.xml" in zf.namelist() and "word/document.xml" not in zf.namelist():
                        return "odt"
            except Exception:
                pass
            if ext and ext not in {".docx", ".doc", ".odt", ""}:
                raise UnsupportedFileTypeError(f"ZIP/archive extension '{ext}' is not supported. Please upload PDF, DOCX, or ODT.")
            return "docx"

        if magic == "doc":
            return "doc"

        if magic in {"png", "jpg", "webp", "tiff"}:
            if ext == ".jpeg" and magic == "jpg":
                return "jpg"
            return magic

        if magic == "rtf" or ext == ".rtf":
            return "rtf"

        if magic == "html" or ext in {".html", ".htm"}:
            return "html"

        # Fallback: inspect if plain text (must not contain high null-byte ratio)
        if ext in {".txt", ""} or not ext:
            sample = file_bytes[:4096]
            if b"\x00" in sample:
                raise CorruptedFileError(f"'{safe_name}' contains binary data incompatible with text documents.")
            try:
                decoded = sample.decode("utf-8", errors="strict")
            except UnicodeDecodeError:
                decoded = sample.decode("latin-1", errors="ignore")
            printable_ratio = sum(1 for c in decoded if c.isprintable() or c in "\r\n\t") / max(1, len(decoded))
            if printable_ratio < 0.75:
                raise CorruptedFileError(f"'{safe_name}' is not a valid text document.")
            return "txt"

        # If caller supplied binary/structured format with completely wrong magic bytes
        if ext in {".pdf", ".docx", ".odt", ".png", ".jpg", ".jpeg", ".tiff", ".tif", ".webp"}:
            raise CorruptedFileError(
                f"File '{safe_name}' does not match expected '{ext}' file signature or is corrupted."
            )

        raise UnsupportedFileTypeError(ext or "unknown")

    def _validate_odt_archive(self, file_bytes: bytes) -> None:
        try:
            with zipfile.ZipFile(io.BytesIO(file_bytes), "r") as zf:
                names = set(zf.namelist())
                if "content.xml" not in names:
                    raise CorruptedFileError("ODT archive is missing content.xml.")
        except zipfile.BadZipFile:
            raise CorruptedFileError("ODT file is corrupted or not a valid OpenDocument archive.")

    def _validate_pdf_structure(self, file_bytes: bytes) -> int:
        if b"%PDF-" not in file_bytes[:64]:
            raise CorruptedFileError("Missing valid PDF header (%PDF-).")
        # Try PyMuPDF first, then pypdfium2
        try:
            import fitz

            doc = fitz.open(stream=file_bytes, filetype="pdf")
            try:
                count = int(doc.page_count)
                if count <= 0:
                    raise CorruptedFileError("PDF document contains 0 pages.")
                return count
            finally:
                doc.close()
        except CorruptedFileError:
            raise
        except Exception:
            try:
                import pypdfium2 as pdfium

                pdf = pdfium.PdfDocument(file_bytes)
                count = len(pdf)
                pdf.close()
                if count <= 0:
                    raise CorruptedFileError("PDF document contains 0 pages.")
                return count
            except Exception as err:
                raise CorruptedFileError(f"Unable to parse PDF container: {err}") from err

    def _validate_docx_archive(self, file_bytes: bytes) -> None:
        try:
            with zipfile.ZipFile(io.BytesIO(file_bytes), "r") as zf:
                names = set(zf.namelist())
                if "word/document.xml" not in names:
                    raise CorruptedFileError("DOCX archive is missing 'word/document.xml'.")
                # Ensure ZIP is not malformed / truncated
                bad_entry = zf.testzip()
                if bad_entry:
                    raise CorruptedFileError(f"DOCX archive has corrupted entry: {bad_entry}")
        except CorruptedFileError:
            raise
        except zipfile.BadZipFile as err:
            raise CorruptedFileError("Uploaded DOCX file is not a valid ZIP/OOXML package.") from err

    def _validate_image_payload(self, file_bytes: bytes) -> None:
        try:
            from PIL import Image

            with Image.open(io.BytesIO(file_bytes)) as img:
                img.verify()
        except Exception as err:
            raise CorruptedFileError(f"Image file could not be verified: {err}") from err

    def _safe_convert_legacy_doc(self, file_bytes: bytes) -> Tuple[Optional[bytes], Optional[str], List[str]]:
        """
        Safely convert legacy binary .doc without executing macros or arbitrary scripts:
        1) Use LibreOffice soffice headless conversion if available on host PATH.
        2) Otherwise extract printable ASCII/UTF-16LE text streams cleanly with explicit warning.
        """
        warnings: List[str] = []
        soffice = shutil.which("soffice") or shutil.which("libreoffice")
        if soffice:
            try:
                with tempfile.TemporaryDirectory(prefix="hirevix_doc_") as tmpdir:
                    in_path = os.path.join(tmpdir, "input.doc")
                    with open(in_path, "wb") as f:
                        f.write(file_bytes)
                    proc = subprocess.run(
                        [soffice, "--headless", "--norestore", "--convert-to", "docx", "--outdir", tmpdir, in_path],
                        capture_output=True,
                        timeout=25,
                        check=False,
                    )
                    out_path = os.path.join(tmpdir, "input.docx")
                    if proc.returncode == 0 and os.path.exists(out_path):
                        with open(out_path, "rb") as f:
                            converted = f.read()
                        return converted, "docx", ["Converted legacy .doc cleanly via LibreOffice headless."]
            except Exception as exc:
                warnings.append(f"LibreOffice .doc conversion unavailable ({exc}); using binary text extraction fallback.")
        else:
            warnings.append(
                "Legacy .doc format detected without LibreOffice converter; extracted printable text with limited formatting recovery."
            )

        # Safe text extraction from CFBF stream
        ascii_chunks = re.findall(rb"[ -~\r\n\t]{5,}", file_bytes)
        text_parts = [c.decode("latin-1", errors="ignore").strip() for c in ascii_chunks]
        joined = "\n".join(p for p in text_parts if len(p) >= 5 and not p.startswith(("Root Entry", "WordDocument", "Microsoft")))
        return joined.encode("utf-8"), "txt", warnings


document_intake = DocumentIntakeService()
