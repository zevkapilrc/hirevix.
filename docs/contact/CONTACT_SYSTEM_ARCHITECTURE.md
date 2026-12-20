# HIREVIX CONTACT US SYSTEM â€” ARCHITECTURE SPECIFICATION
## End-to-End Ingestion, Database Persistence, Security & Administrative RBAC

**Author:** Antigravity Autonomous Systems Engineer  
**Date:** November 19, 2026  
**Status:** SPECIFICATION COMPLETE  

---

## 1. System Topology & Data Flow

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ USER CONTACT EXPERIENCE (/contact)                                                     â”‚
â”‚ - Category Selection: General, Technical, Billing, Enterprise                          â”‚
â”‚ - Prefill from Auth Profile (if logged in) or Visitor mode                             â”‚
â”‚ - Honeypot Spam Shield + Client Validation                                             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                            â”‚ POST payload
                                            â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ FASTAPI INGESTION ENGINE (POST /api/v1/contact)                                        â”‚
â”‚ 1. IP & Email Rate Limiter (Max 5 req/10 min sliding window)                           â”‚
â”‚ 2. Honeypot Verification (Immediate drop if bot field present)                         â”‚
â”‚ 3. Pydantic Payload Validation (Length, format, category)                              â”‚
â”‚ 4. Unique Reference Generator (HVX-CT-YYYYMMDD-HEX4)                                   â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                      â”‚                                             â”‚
                      â–¼ Database Persistence                        â–¼ Async Email Dispatch
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ SQLITE DATABASE: contact_requests            â”‚  â”‚ RESEND / SMTP EMAIL DISPATCH        â”‚
â”‚ - id, reference_id, user_id (nullable)       â”‚  â”‚ - Alert to: hirevixai@gmail.com       â”‚
â”‚ - full_name, email, category, subject        â”‚  â”‚ - Confirmation to: candidate        â”‚
â”‚ - message, attachment_url, status='NEW'      â”‚  â”‚ - Safe fallback on network failure   â”‚
â”‚ - priority='NORMAL', ip_address, timestamps  â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                      â”‚
                      â–¼ Super Admin Review & Management
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ SUPER ADMIN CONTROL DESK (GET / PATCH /api/v1/admin/contact-requests)                  â”‚
â”‚ - RBAC Gate: SUPER_ADMIN ONLY (FINANCE_ADMIN blocked with 403 Forbidden)               â”‚
â”‚ - Search by reference_id, email, subject, sender name                                  â”‚
â”‚ - Filter by category & status (NEW, OPEN, IN_PROGRESS, RESOLVED, CLOSED)               â”‚
â”‚ - Update status & record immutable AdminAuditLog                                       â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

## 2. Security & Anti-Abuse Measures

1. **Honeypot Trap:**
   A hidden field `website` (invisible to humans via CSS `position: absolute; left: -9999px; opacity: 0; pointer-events: none;`). Automated bots filling all fields will populate this field, causing instant, silent rejection.
2. **Sliding-Window Rate Limiting:**
   Limits submissions to a maximum of 5 requests per 10-minute window per IP address and email. Exceeding requests receive HTTP 429 Too Many Requests.
3. **Payload Sanitization & Character Bounds:**
   - Name: 2 to 150 characters.
   - Email: Valid RFC 5322 format.
   - Subject: 3 to 255 characters.
   - Message: 10 to 4,000 characters.
   - Attachment: Only verified HTTPS URLs (e.g. cloud drive links). No raw binary file execution.
4. **Administrative RBAC Segregation:**
   - Exactly two roles exist: `SUPER_ADMIN` and `FINANCE_ADMIN`.
   - Contact requests contain sensitive candidate questions and communication that must never be accessible to financial auditors.
   - FastAPI dependency `require_admin_role([AdminRole.SUPER_ADMIN])` strictly blocks `FINANCE_ADMIN` at the controller layer.

---

## 3. Database Schema Specification

Table: `contact_requests`

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Internal primary key |
| `reference_id` | VARCHAR(32) | UNIQUE NOT NULL, INDEX | Human-readable tracking ID (`HVX-CT-...`) |
| `user_id` | INTEGER | NULLABLE, INDEX | Associated candidate account ID if authenticated |
| `full_name` | VARCHAR(150) | NOT NULL | Sender full name |
| `email` | VARCHAR(255) | NOT NULL, INDEX | Sender contact email |
| `category` | VARCHAR(64) | NOT NULL, INDEX | `GENERAL`, `TECHNICAL`, `BILLING`, `ENTERPRISE` |
| `subject` | VARCHAR(255) | NOT NULL | Inquiry subject line |
| `message` | TEXT | NOT NULL | Complete message body |
| `attachment_url` | VARCHAR(500) | NULLABLE | Safe hosted URL attachment link |
| `status` | VARCHAR(32) | NOT NULL, DEFAULT 'NEW', INDEX | `NEW`, `OPEN`, `IN_PROGRESS`, `WAITING_FOR_USER`, `RESOLVED`, `CLOSED` |
| `priority` | VARCHAR(32) | NOT NULL, DEFAULT 'NORMAL' | `LOW`, `NORMAL`, `HIGH`, `URGENT` |
| `assigned_admin_id` | VARCHAR(64) | NULLABLE | ID of assigned Super Admin operator |
| `internal_notes` | TEXT | NULLABLE | Internal staff notes (never exposed to user) |
| `ip_address` | VARCHAR(64) | NULLABLE | Client IP for telemetry & audit |
| `user_agent` | VARCHAR(255) | NULLABLE | Client user agent string |
| `created_at` | DATETIME | NOT NULL, DEFAULT utcnow | Submission timestamp |
| `updated_at` | DATETIME | NOT NULL, DEFAULT utcnow | Last modification timestamp |
| `resolved_at` | DATETIME | NULLABLE | Timestamp when ticket was marked RESOLVED/CLOSED |
