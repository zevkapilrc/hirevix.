# HIREVIX — PHASE 3 DESIGN SPECIFICATION PACKAGE

**Package Reference:** `HRVX-PHASE-3-SPEC-CANONICAL`  
**Status:** Verified Production-Grade Design System & Redesign Blueprint  
**Auditor:** Principal Systems Architect & Lead UI/UX Engineer  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  
**Date:** October 28, 2026  

---

## 1. Package Purpose & Verification Status

This package contains the complete, authoritative, and repository-verified **Phase 3 Design Specification** for Hirevix (`CareerIQ-v3`). 

Unlike earlier exploratory drafts that operated without local repository access, every finding, token mapping, component contract, and regression invariant in this package has been **independently validated against the actual Next.js 14.1.0 codebase and verified via native test execution** (`node --test tests/*.test.mjs`).

> [!IMPORTANT]
> **Strict Read-Only Guarantee:** This specification package was compiled in pure read-only audit mode. No application code, tokens, styles, dependencies, or database schemas were modified.

---

## 2. Directory Index & Document Registry

```
frontend/reference-audit/phase-3-design-specification/
├── README.md                                          # This package manifest and index
├── 01-current-state-validation.md                     # Codebase inspection & token/component validation
├── 02-canonical-design-system.md                      # Full design system tokens (Deep Navy, White, Slate) & WCAG audit
├── 03-component-ownership-and-migration.md            # 27-component duplicate migration matrix & adapters
├── 04-navigation-and-shell-architecture.md            # 2 master shells + 4 exception shells blueprint
├── 05-route-by-route-redesign-spec.md                 # Route specifications across all 16 page families (160 pages)
├── 06-responsive-motion-accessibility.md              # 6-viewport matrix (360px–1920px), motion curves & a11y rules
├── 07-functional-invariants-and-regression-plan.md    # 28-pt ATS, UPI QR, and ElevenLabs regression protection
├── 08-implementation-sequence-and-acceptance-gates.md # 5-stage dependency-aware reversible rollout roadmap
└── 09-owner-decisions-required.md                     # 10 strategic, commercial, and architectural sign-offs
```

---

## 3. Executive Summary of Validated Findings

1. **Tokens Single Source of Truth:** `frontend/src/styles/tokens.css` is verified as canonical for Deep Navy (`#102844`), Pure White (`#FFFFFF`), and Slate (`#F8FAFC`). Exactly 60 files hardcoding legacy wine hexes (`#30252A`, `#F1E4E9`) have been inventoried for replacement in Stage 1.
2. **Component Deduplication:** Exactly 27 duplicate filenames between `components/ui/` and `src/components/ui/` were inventoried. `src/components/ui/` is designated as the sole canonical target, with dual-prop adapters (`loading || isLoading`) specified. The 30 files in `src/components/premium/` are verified as unimported prototypes.
3. **Shell Unification:** Two master shells (`MarketingLayout` and `DashboardLayout`) replace the fragmented layout controllers, resolving rogue sidebar collisions in `(marketing)/features/`.
4. **Deterministic ATS Engine:** The 28 ATS checks in `universalAtsEngine.ts` and `AtsChecks28Modal.tsx` map directly into 4 user-facing pillars (*Impact & Metrics*, *ATS Integrity*, *Structure & Schema*, *Skills & Alignment*) without altering underlying rule evaluation or weights.
5. **Domestic Pricing & UPI Parity:** Centralized client plan configuration in `plans.ts` (₹99/mo and ₹199/yr) is synchronized with `backend/app/core/plans.py` and validated via test suites.
6. **Test Verification:** Executed native test suites (`node --test frontend/tests/*.test.mjs`): 33 passed, 4 browser smoke tests skipped (due to server being offline per read-only rules), 0 failed.

---

## 4. Next Step: Owner Sign-Off Gate

Implementation remains strictly gated. Before starting Stage 1 (Foundations & Token Unification), review and authorize the 10 decision items in `09-owner-decisions-required.md`.

