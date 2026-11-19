# HIREVIX NOTIFICATION SECURITY & PRIVACY REVIEW
## Threat Modeling, Data Isolation & Two-Role RBAC Governance

**Security Standard:** Zero-Trust Ingestion & Masked Push Distribution  
**RBAC Policy:** Strict Separation of SUPER_ADMIN vs. FINANCE_ADMIN  
**Audit Date:** November 2026  

---

## 1. Zero-PII Over Public Web Push

### Threat Vector:
Push notifications travel across third-party browser push relays (Google Firebase Cloud Messaging, Apple Push Notification Service, Mozilla Autopush). If unencrypted or overly descriptive payloads are transmitted, lock screen previews could leak candidate salary negotiations, target companies, or personal interview transcripts to bystanders or intermediate logs.

### Mitigation:
1. **End-to-End Encryption**: Payloads are encrypted via AES-GCM (RFC 8291) using ephemeral Elliptic-curve Diffie–Hellman (ECDH) keys.
2. **Masked Lock Screen Mode**:
   - When candidate preferences specify `privacy_mode = "MASKED"`, the push title and body strip company names and scores:
     *Plaintext:* "Interview evaluation for Stripe ready. Score: 88%."
     *Masked:* "Your mock interview evaluation is ready to view in Hirevix."
3. **No Resumes or Transcripts in Payloads**: Documents and interview audio are never serialized in notification payloads; payloads only contain IDs and deep links to authenticated dashboard views.

---

## 2. Two-Role Administrative Governance (Super Admin vs. Finance Admin)

The notification system strictly enforces the two administrative roles defined in the Hirevix RBAC architecture:

```mermaid
graph TD
    User([Incoming Notification Telemetry / Action]) --> RBAC{Role Check}
    RBAC -->|SUPER_ADMIN| SuperScope[Full Platform Notification Control]
    RBAC -->|FINANCE_ADMIN| FinanceScope[Billing & Cashfree Notifications Only]
    RBAC -->|CANDIDATE| CandidateScope[Own Account Center Only]

    subgraph SuperAdmin_Permissions
        SuperScope --> BroadCast[Broadcast System Announcements]
        SuperScope --> Health[Inspect Provider Delivery Rates & Push Health]
        SuperScope --> Revoke[Revoke Suspended User Subscriptions]
    end

    subgraph FinanceAdmin_Permissions
        FinanceScope --> BillAlert[Inspect Failed Payment Notices]
        FinanceScope --> UTRConfirm[Trigger UTR Manual Verification Alerts]
        FinanceScope -.->|FORBIDDEN| Health
    end
```

### Access Control Rules:
- **`SUPER_ADMIN`**: Can view platform-wide notification success rates, active VAPID endpoints, trigger system maintenance alerts, and inspect delivery latencies.
- **`FINANCE_ADMIN`**: Restricted to financial notification streams (payment confirmations, UTR verifications, plan activation receipts). Attempting to access candidate career alerts or platform push configurations returns `403 Forbidden`.

---

## 3. Rate Limiting & Anti-Spam Safeguards
1. **Deduplication Window**: Any identical event (same user, same type, same target) occurring within 30 minutes is deduplicated silently.
2. **Daily Throttling**: Job match notifications are limited to `maxDailyJobAlerts` (default: 3) to prevent alert fatigue.
3. **Opt-Out Guarantee**: Candidates can instantly revoke any device or toggle off all push notifications with a single click in `/notifications`.
