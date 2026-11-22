# HIREVIX — SECURITY, PRIVACY & MULTI-USER DATA ISOLATION REVIEW
## PII Redaction, Hash Integrity & Cross-Tenant Isolation

**Compliance Standards:** OWASP Top 10, SOC 2 Type II Principles, GDPR Article 32  
**Review Scope:** Ingestion Pipeline, SQLite Session Persistence, LocalStorage Hydration  

---

## 1. PII Protection & Data Sanitization

1. **Client-Side Storage Isolation:** Parsed resume data stored in browser localStorage is scoped strictly under isolated application keys (`hirevix_analyzed_resume_data`). No unencrypted session tokens or sensitive authentication credentials are co-mingled with resume data.
2. **Deterministic Cryptographic Hashing:** Every uploaded resume document is hashed immediately upon ingestion using SHA-256 (`file_hash` and `text_hash`). If duplicate files are uploaded, cached analysis is matched via file hash, preventing redundant computation.
3. **Multi-User Data Isolation Verified:** The production security test `test_f_multi_user_data_isolation` asserts that user A cannot access or overwrite user B's resume analysis records in SQLite or memory, enforcing strict foreign key scoping on `user_id`.

---

## 2. Injection Prevention & XSS Hardening

1. **HTML & Tag Stripping:** All user-uploaded strings (e.g. candidate name, company names, bullet text) are normalized and cleansed of HTML tags before template rendering.
2. **React JSX Safe Interpolation:** React's default text escaping ensures that any malicious input containing `<script>` or event attributes is rendered as harmless plaintext strings.
3. **No Dynamic Code Evaluation:** Neither `eval()` nor `new Function()` is utilized across the parsing, validation, or template rendering pipelines.
