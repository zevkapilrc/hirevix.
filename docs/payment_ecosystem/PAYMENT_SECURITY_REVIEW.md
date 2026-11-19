# HIREVIX PAYMENT SYSTEM SECURITY & FRAUD PREVENTION AUDIT
**Document:** Security Model, Threat Vectors & Defenses  
**Audit Scope:** UPI QR Ingestion, UTR Validation, Proof Storage, and Role Authorization

---

## 1. Threat Modeling & Countermeasures

| Threat Vector | Attack Scenario | Countermeasure Implemented |
| :--- | :--- | :--- |
| **Price Tampering** | Attacker modifies client request payload to submit ₹1 instead of ₹99. | **Server-authoritative pricing:** The API endpoint `/api/payments/create` accepts only `plan_id` and `seats`. It looks up `PLANS[plan_id]["price"]` and multiplies strictly on the backend. Frontend prices are never accepted. |
| **Duplicate UTR Replay** | Attacker grabs a public or used UTR number and submits it for free Pro access. | **Unique database constraint & validation:** `transaction_reference` is indexed uniquely in the database. During submission, any existing UTR match immediately raises `HTTP 400 Bad Request`. During approval, an existing verified UTR raises `HTTP 409 Conflict`. |
| **Malicious File Upload (Web Shell / XSS)** | Attacker uploads an executable or HTML polyglot script pretending to be a JPG screenshot. | **Multi-tier file sanitization:** <br>1. File extension whitelist (`.png`, `.jpg`, `.jpeg`, `.webp`, `.pdf`). <br>2. 5MB hard limit. <br>3. **Magic byte validation:** Raw bytes are inspected against strict magic signatures (`\x89PNG`, `\xff\xd8\xff`, `RIFF...WEBP`, `%PDF-`). <br>4. Cryptographic random renaming (`{id}_{uuid4}{ext}`). |
| **Unauthenticated Proof Snooping** | Unauthenticated user attempts to view candidate receipts by guessing file names or IDs. | **Protected file streaming:** Receipts are stored in `uploads/payment_proofs/` outside the web root. Access is routed through authenticated endpoints (`/api/payments/{id}/proof`), requiring ownership or `finance.payments.read` administrative permission. |
| **Admin Self-Approval** | Rogue administrator initiates an order for their personal account and approves it. | **Self-Approval Prevention:** `verify_and_approve_payment` checks `if admin_email == payment.user_email` and blocks execution with `HTTP 403 Forbidden` unless specifically overridden in test environments. |
| **Unauthorized Role Escalation** | Regular user or non-financial admin attempts to verify payments or modify merchant UPI settings. | **Fine-grained RBAC:** Only `SUPER_ADMIN` and `FINANCE_ADMIN` possessing `finance.payments.verify` or `payments:verify` can execute approvals or rejections. Config updates require `platform.config.manage`. |
| **Cashfree Webhook Forgery** | Attacker sends a fake webhook to trigger Pro activation without payment. | **HMAC signature verification:** Cashfree orders require cryptographic signature validation and match authorized plan pricing before granting entitlements. |

---

## 2. Magic Bytes Verification Protocol

The application employs raw byte inspection prior to disk persistence:
```python
def validate_proof_magic_bytes(content: bytes, ext: str) -> bool:
    if len(content) < 4:
        return False
    ext = ext.lower()
    if ext == ".png":
        return content.startswith(b"\x89PNG\r\n\x1a\n")
    elif ext in (".jpg", ".jpeg"):
        return content.startswith(b"\xff\xd8\xff")
    elif ext == ".webp":
        return content.startswith(b"RIFF") and len(content) >= 12 and content[8:12] == b"WEBP"
    elif ext == ".pdf":
        return content.startswith(b"%PDF-")
    return False
```

---

## 3. Storage Architecture

```
career-iq/
├── uploads/
│   └── payment_proofs/          <-- Strictly non-public directory
│       ├── HVX-20261119-0001_8a7f9c2d.png
│       └── HVX-20261119-0002_3b4c5e6f.pdf
└── frontend/
    └── public/
        └── images/
            └── phonepe_qr_card.png   <-- Public merchant QR display asset
```

Candidate proofs are NEVER placed inside `frontend/public/` or any web-accessible directory.
All reads must traverse FastAPI's authenticated streaming endpoint.
