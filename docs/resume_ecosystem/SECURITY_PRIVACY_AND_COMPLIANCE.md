# SECURITY, PRIVACY AND COMPLIANCE
## Enterprise Data Governance & Candidate Privacy

---

## 1. Candidate Data Protection

1. **Local State Preference**: User edits in the Resume Studio are cached in local browser storage (`localStorage`) and synchronized to server sessions only when autosave triggers.
2. **Zero PII Exposure**: Extracted resume data (emails, phone numbers, addresses) is never shared with third parties or public endpoints.
3. **No LLM Training on User Resumes**: Candidate resumes are never used for model fine-tuning without explicit, verifiable consent.
4. **Transport Encryption**: All client-server communication occurs over TLS 1.3 / HTTPS with strict CORS isolation.
5. **Session Invalidation**: Logging out purges all cached candidate tokens from local storage.
