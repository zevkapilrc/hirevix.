# HIREVIX — PHASE 3 SPECIFICATION: OWNER DECISIONS REQUIRED

**Document Reference:** `HRVX-P3-09-OWNER-DECISIONS`  
**Status:** Executive Decision Register & Commercial Sign-Off  
**Date:** October 28, 2026  
**Auditor:** Principal Systems Architect & Commercial Strategy Lead  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Executive Summary

This register catalogs every strategic, commercial, legal, and architectural decision that **cannot be made unilaterally by the engineering team** and requires explicit Product Owner authorization before Phase 4 implementation commences.

---

## 2. Decision Register

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                                   OWNER DECISION REGISTER                                                       │
├────┬──────────────┬─────────────────────────┬─────────────────────────┬──────────────────────────┬──────────────────────────────┤
│ ID │ Category     │ Current Implementation  │ Proposed Redesign Spec  │ Trade-Off / Risk         │ Status / Required Action     │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D1 │ Pricing:     │ Client `plans.ts` sets  │ Retain ₹99/mo & ₹199/yr │ High volume / lower ARPU;│ [PENDING OWNER SIGN-OFF]     │
│    │ Domestic Tiers│ ₹99/mo & ₹199/yr;       │ as canonical domestic   │ massive competitive edge │ Confirm domestic rates.      │
│    │              │ synchronized w/ backend.│ Indian pricing.         │ against US competitors.  │                              │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D2 │ Pricing:     │ Informal references to  │ Lock international rate │ Higher friction if Stripe│ [PENDING OWNER SIGN-OFF]     │
│    │ Global Tiers │ $9/mo or $29/mo in      │ at $9/mo or $49 lifetime│ gateway has high currency│ Confirm global pricing.      │
│    │              │ unimported prototypes.  │ for non-INR users.      │ conversion fees.         │                              │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D3 │ Paywall:     │ Free plan allows 3 PDF  │ Enforce 3 PDF downloads │ Stricter limits boost    │ [PENDING OWNER SIGN-OFF]     │
│    │ Free Limits  │ downloads/mo & basic    │ cap; free unlimited edit│ conversion, but risk     │ Confirm download cap numbers.│
│    │              │ ATS score check.        │ and ATS compliance check│ negative sentiment.      │                              │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D4 │ Payments:    │ Dynamic UPI QR code     │ Retain manual UPI QR +  │ Manual UTR verification  │ [PENDING OWNER SIGN-OFF]     │
│    │ UPI Method   │ with 12-digit UTR input │ UTR flow for launch; plan│ requires admin ops; zero │ Keep manual UTR or automate  │
│    │              │ and admin review.       │ Razorpay webhook auto.  │ payment gateway fees.    │ via Razorpay webhook?        │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D5 │ Visual:      │ 60 files hardcode wine  │ Purge all wine hexes;   │ Eliminates legacy wine   │ [PENDING OWNER SIGN-OFF]     │
│    │ Brand Palette│ hexes (`#30252A`);      │ enforce Deep Navy       │ brand identity completely│ Authorize permanent purge of │
│    │              │ tokens.css has navy.    │ (`#102844`) canonical.  │ in favor of Navy/White.  │ legacy wine tokens.          │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D6 │ Architecture:│ 27 duplicate files      │ Adopt `src/components/  │ Dual-prop bridge needed  │ [PENDING OWNER SIGN-OFF]     │
│    │ Component Dir│ between `components/ui` │ ui/` as sole target;    │ during transition to     │ Approve component            │
│    │              │ and `src/components/ui`.│ alias Dir 1 barrel.     │ prevent broken imports.  │ consolidation strategy.      │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D7 │ Architecture:│ `src/components/        │ Leave untouched in Phase│ Low risk; isolates       │ [PENDING OWNER SIGN-OFF]     │
│    │ Orphaned Lib │ premium/` has 30 files  │ 3; archive in Phase 4   │ experimental prototype   │ Authorize future archival of │
│    │              │ and 0 active imports.   │ post-redesign.          │ from production bundle.  │ `src/components/premium/`.   │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D8 │ Navigation:  │ 6 layout files, no      │ Wrap `app/(app)` in     │ Requires all app pages to│ [PENDING OWNER SIGN-OFF]     │
│    │ Shell Model  │ shared shell in `(app)`.│ `DashboardLayout` with  │ fit within fixed viewport│ Approve 2-shell architecture │
│    │              │ Mobile nav mounts all.  │ collapsible sidebar.    │ container structure.     │ and layout consolidation.    │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D9 │ Typography:  │ Sora + DM Sans + Space  │ Formalize Sora + DM     │ High distinction vs      │ [PENDING OWNER SIGN-OFF]     │
│    │ Font Stack   │ Grotesk loaded in       │ Sans + Space Grotesk    │ generic Inter/Roboto     │ Confirm proposed font stack. │
│    │              │ root layout via Next.   │ hierarchy across app.   │ market competitors.      │                              │
├────┼──────────────┼─────────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ D10│ Legal:       │ Unofficial claims on    │ Display standard legal  │ Prevents liability while │ [PENDING OWNER SIGN-OFF]     │
│    │ ATS Guarantee│ some marketing blocks   │ disclaimer: "Score      │ maintaining credible     │ Approve ATS disclaimer text. │
│    │ Disclaimer   │ about ATS passing.      │ measures format syntax".│ evidence-based posture.  │                              │
└────┴──────────────┴─────────────────────────┴─────────────────────────┴──────────────────────────┴──────────────────────────────┘
```

---

## 3. Detailed Decision Briefs

### Decision D1 & D2: Pricing Architecture & International Parity
- **Context:** `frontend/src/lib/constants/plans.ts` configures:
  - `PRO_99`: ₹99 for 30 days.
  - `PRO_199`: ₹199 for 365 days.
- **Strategic Recommendation:** Maintain these rates. Competitors like Jobscan charge \$49.95/month (~₹4,150/mo) and Enhancv charges \$39/month (~₹3,250/mo). Offering institutional-grade career intelligence at ₹99/mo is a disruptive competitive moat for the Indian engineering student and tech workforce market. For non-INR visitors, recommend displaying \$9/month or \$49/lifetime via geolocation detection.
- **Action Required:** Product Owner confirmation of pricing tier numbers.

### Decision D5: Permanent Eradication of Legacy Wine Tokens
- **Context:** 60 files still contain `#30252A` and `#F1E4E9` inline, conflicting with the canonical Deep Navy (`#102844`) in `tokens.css`.
- **Strategic Recommendation:** Permanently replace all 60 occurrences with semantic Tailwind utility classes mapped to CSS custom properties (`text-navy-900`, `bg-navy-50`, `border-slate-200`). This will eliminate brand schizophrenia and give Hirevix a unified, prestigious visual presence.
- **Action Required:** Product Owner sign-off to retire the legacy wine palette.

### Decision D6 & D7: Component Consolidation & Orphaned Code
- **Context:** 27 duplicate files exist across `components/ui/` and `src/components/ui/`. Additionally, `src/components/premium/` contains 30 unimported prototype files.
- **Strategic Recommendation:**
  1. Expand `src/components/ui/` components to accept dual-prop conventions (e.g. `loading || isLoading`).
  2. Point `components/ui/index.ts` to re-export from `src/components/ui/`.
  3. Leave `src/components/premium/` untouched in Phase 3; archive to `.archive/` in Phase 4.
- **Action Required:** Engineering sign-off on migration sequence.

---
*End of Document 09.*

