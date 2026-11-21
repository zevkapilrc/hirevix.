# HIREVIX — RESUME INTELLIGENCE SECURITY & PRIVACY REVIEW

**Version:** 3.0  
**Scope:** PII Protection, File Validation & User Isolation  

---

## 1. File Upload Security Controls

1. **Size Enforcement:** Maximum allowable upload size is strictly capped at 15MB. Files exceeding this size are rejected client-side before transmission and verified server-side with `FileTooLargeError`.
2. **Format Whitelist:** Only valid document extensions (`.pdf`, `.docx`, `.doc`, `.txt`) are accepted. Executables, scripts, and macro-enabled files are rejected.
3. **Magic Byte Verification:** PDF files must begin with valid `%PDF-` header bytes. Corrupted or disguised files trigger `CorruptedFileError`.
4. **Encrypted File Gating:** Password-protected PDFs are rejected gracefully with a clear error prompt asking the candidate to remove the password before scanning.

---

## 2. PII Protection & User Isolation

1. **Strict User Scoping:** Resume documents and analysis records are scoped to `user_id`. Unauthenticated users operate within isolated guest sessions. Cross-user document access is strictly forbidden (`403 Forbidden`).
2. **Zero Public Model Training:** Candidate resume contents are never used to train public foundation models. API calls to Gemini utilize zero-data-retention enterprise enterprise endpoints.
3. **Cryptographic Hashes:** File contents are hashed using SHA-256 for integrity verification and deduplication without exposing raw PII in audit logs.
