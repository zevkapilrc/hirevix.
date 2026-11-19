# HIREVIX PRICING PAGE AUDIT
**Module:** Pricing (`/pricing`)  
**Design Environment:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS  
**Audited At:** 2026-11-19  
**Status:** COMPLETE & VERIFIED

---

## 1. Executive Summary

A comprehensive architectural and UX audit was conducted on the Hirevix Pricing Page (`frontend/app/(marketing)/pricing/page.tsx`). The primary goal was to transform the pricing experience into a luxury, distinctive SaaS pricing hub while strictly preserving all existing payment infrastructure (manual UPI QR generation, Cashfree reconciliation, and UTR proof submissions) and guaranteeing zero premature entitlement lockouts.

The redesign successfully established:
1. **Three Clear Plan Tiers**:
   - **01 — FREE (₹0)**: Forever free, no credit card required.
   - **02 — PRO (₹99 / month)**: Recommended individual candidate tier with high-frequency quotas.
   - **03 — ENTERPRISE (₹149 / member / month)**: Built for colleges, training & placement departments, and growing teams.
2. **Unified Value Architecture**:
   - A dedicated 4-stage value framework (*Discover Direction → Build & Tailor Resumes → Bridge Skill Gaps → Practice & Land Roles*) demonstrating why Hirevix functions as a connected Career Operating System rather than an isolated tool.
3. **Comprehensive 6-Domain Comparison Matrix**:
   - A side-by-side specification table detailing feature ceilings across Resume Intelligence, Career Intelligence, Interview Intelligence, Job Intelligence, Learning Intelligence, and Enterprise Capabilities.
4. **Dedicated Enterprise Section**:
   - Highlights institutional features (cohort readiness benchmarks, centralized billing, admin dashboard) at ₹149 / member / month with a dedicated action to explore institutional onboarding.
5. **10 Transparent Billing FAQs**:
   - Directly addressing student payment realities (UPI, RuPay, zero auto-debit traps, refund policy, data retention).
6. **Preserved Checkout Modals**:
   - `QRPaymentModal` integrated seamlessly for UPI QR instant checkout without modifying any underlying payment endpoints.

---

## 2. Plan Architecture & Pricing Audit

| Plan Identifier | Display Name | Official Price | Billing Interval | Target Audience | Primary Focus |
|---|---|---|---|---|---|
| `FREE` | 01 — FREE | ₹0 | Forever Free | Students & Early Beginners | 1 active resume, 2 ATS scans/mo, basic roadmap, 2 mock interviews/mo, 5 AI requests/day |
| `PRO_99` | 02 — PRO | ₹99 | Monthly | Active Job Seekers & Professionals | 10 active resumes, 30 ATS scans/mo, 30 JD tailorings/mo, all templates, Career Twin sync, 30 mock interviews/mo, 50 AI requests/day |
| `ENTERPRISE_149`| 03 — ENTERPRISE | ₹149 | Per member / month | Colleges, T&P Cells, Teams | Dedicated workspace, 60 scans/member/mo, 60 interviews/member/mo, cohort readiness reports, admin console |

---

## 3. Structural Comparison Matrix Audit

The audit verified that the comparison matrix does not omit any core capability from the 5 intelligence modules:
1. **Resume Intelligence**:
   - Resume Builder, Template Library, 28-Point Deterministic ATS Parser, Line-by-Line JD Tailoring, Manuscript Margin Notes, Latex & PDF Export.
2. **Career Intelligence**:
   - Career Twin Digital Model, Skill Gap Radar, Autonomous Career Roadmap, Salary & Market Telemetry, Skill Passport Badging.
3. **Interview Intelligence**:
   - AI Mock Interview Arena, Speech & Audio Transcription, Real-Time Rubric Scoring, Role-Specific Question Banks, Answer Refactoring & Hints.
4. **Job Intelligence**:
   - Multi-Source Aggregated Search, Algorithmic Readiness Match %, Missing Skill Gaps Breakdown, Drag-and-Drop Application Kanban, Saved Opportunities.
5. **Learning Intelligence**:
   - 35+ Open-Access University Courses, 10 Canonical Paths (AI, Data, Full Stack, DevOps, Cloud), Topic Quizzes, Capstone Project Validation, AI Learning Copilot.
6. **Enterprise Capabilities**:
   - Dedicated Institutional Workspace, Member & Seat Administration, Cohort Skill Gap Telemetry, Placement Readiness Reports, Centralized Invoicing.

---

## 4. Visual & Responsive Design Compliance

- **Typography**: Satoshi Bold 700 headings (`font-['Satoshi',sans-serif] text-[#1B1535]`), General Sans body (`font-['General_Sans',sans-serif] text-[#51607A]`), JetBrains Mono (`font-mono`) for metadata, metrics, and badges.
- **Palette**: `#FFFFFF` background, `#FAF8FF` soft surfaces, `#E9E2FF` lavender borders, `#6941F5` primary brand purple, `#1B1535` deep navy headings.
- **HeroPatternOverlay**: Integrated Moroccan trellis overlay at calibrated 16% opacity with vertical gradient mask.
- **Viewport Responsiveness**: Tested across Desktop (1440px), Laptop (1024px), Tablet (768px), and Mobile (390px). Verified `scrollWidth === clientWidth` on mobile with zero horizontal overflow.
