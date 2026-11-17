# HIREVIX — PHASE 3 SPECIFICATION: COMPONENT OWNERSHIP & MIGRATION

**Document Reference:** `HRVX-P3-03-COMPONENT-MIGRATION`  
**Status:** Component Architecture & Deduplication Blueprint  
**Date:** October 28, 2026  
**Auditor:** Principal Frontend Systems Architect  
**Workspace:** `C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend`  

---

## 1. Architectural Component Boundaries

To resolve the fragmentation documented in Phase 1B and Phase 1C, Hirevix establishes five strict component ownership tiers:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          HIREVIX COMPONENT TAXONOMY                         │
├─────────────────────┬───────────────────────────┬───────────────────────────┤
│ Tier / Classification│ Target Directory          │ Architectural Responsibility│
├─────────────────────┼───────────────────────────┼───────────────────────────┤
│ 1. Shared Primitives │ `frontend/src/components/ │ Reusable, unopinionated,  │
│                     │ ui/`                      │ accessible atomic building│
│                     │                           │ blocks (Buttons, Inputs). │
├─────────────────────┼───────────────────────────┼───────────────────────────┤
│ 2. Marketing Blocks  │ `frontend/src/components/ │ Acquisition, storytelling,│
│                     │ landing/`                 │ hero grids, social proof, │
│                     │                           │ and feature comparisons.  │
├─────────────────────┼───────────────────────────┼───────────────────────────┤
│ 3. Workspace Shells  │ `frontend/src/components/ │ Layout scaffolding, nav   │
│                     │ layout/` & `workspace/`   │ sidebars, headers, docks. │
├─────────────────────┼───────────────────────────┼───────────────────────────┤
│ 4. Feature Modules   │ `frontend/src/modules/`   │ Domain-specific engines:  │
│                     │                           │ ATS audit, builder canvas,│
│                     │                           │ mock interview arena.     │
├─────────────────────┼───────────────────────────┼───────────────────────────┤
│ 5. Gated / Paywall   │ `frontend/src/components/ │ Checkout modals, UPI QR,  │
│                     │ payment/`                 │ feature lock gates.       │
└─────────────────────┴───────────────────────────┴───────────────────────────┘
```

> [!CAUTION]
> **Orphaned Prototype Isolation:** The audit verified that `frontend/src/components/premium/` (30 files, ~250KB) has **0 external imports**. It must not be referenced or mixed into production routes during Phase 3. It will remain untouched until a formal deprecation/archival task in Phase 4.

---

## 2. Comprehensive Deduplication Migration Table

The audit identified exactly **27 duplicate component filenames** between `frontend/components/ui/` (Directory 1) and `frontend/src/components/ui/` (Directory 2). The table below specifies the exact API differences, canonical target, necessary backward-compatibility adapters, and risk mitigations.

| Component | Existing Locations | Structural & API Differences | Canonical Target | Required Adapters | Import Scope | Risk | Pre-Implementation Validation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`Button`** | `components/ui/Button.tsx` (3014B)<br>`src/components/ui/Button.tsx` (3600B) | Dir 1 uses `isLoading`, variants include `"tint"`, supports `asChild`.<br>Dir 2 uses `loading`, hardcodes pill `rounded-full` and wine styling. | `src/components/ui/Button.tsx` | Support both `loading` and `isLoading`. Support `"tint"` variant mapped to `bg-navy-50 text-navy-800`. Support `asChild`. | 13 files in `@/components/ui`, 5 in `@/src/components/ui`. | High: Broken buttons / missing spinners. | Run Button unit tests covering both prop conventions. |
| **`Card`** | `components/ui/Card.tsx` (1331B)<br>`src/components/ui/Card.tsx` (4240B) | Dir 1 exports standard Card, CardHeader, CardContent sub-components.<br>Dir 2 includes advanced glassmorphism variants and hover physics. | `src/components/ui/Card.tsx` | Ensure Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter are fully exported. | 9 files in `@/components/ui`, 3 in `@/src/components/ui`. | Medium: Broken sub-component imports. | Verify AST exports in `app/design-system/page.tsx`. |
| **`Badge`** | `components/ui/Badge.tsx` (1210B)<br>`src/components/ui/Badge.tsx` (3184B) | Dir 1 has basic variants (`default`, `secondary`, `destructive`, `outline`).<br>Dir 2 has `status`, `interactive`, and telemetry variants. | `src/components/ui/Badge.tsx` | Union variant types: `"default" \| "secondary" \| "destructive" \| "outline" \| "success" \| "warning" \| "info"`. | 3 in Dir 1, 3 in Dir 2. | Low. | Typecheck `BadgeProps`. |
| **`Input`** | `components/ui/Input.tsx` (3059B)<br>`src/components/ui/Input.tsx` (4275B) | Dir 1 supports `leftIcon`, `rightIcon`, `error`.<br>Dir 2 supports `helperText` and floating label animations. | `src/components/ui/Input.tsx` | Union props to accept `leftIcon`, `rightIcon`, `error`, and `helperText`. | 8 in Dir 1, 1 in Dir 2. | High: Broken form inputs in auth/tools. | Test Form submission in `/tools/career-path`. |
| **`Select`** | `components/ui/Select.tsx` (2832B)<br>`src/components/ui/Select.tsx` (2855B) | Dir 1 is native styled `<select>`.<br>Dir 2 is custom Radix-style dropdown. | `src/components/ui/Select.tsx` | Support both native select options array and custom option children. | 5 in Dir 1, 0 in Dir 2. | High: Tool pages rely on standard change events. | Test `onChange` handlers in `/tools/interview`. |
| **`Tabs`** | `components/ui/Tabs.tsx` (3381B)<br>`src/components/ui/Tabs.tsx` (4692B) | Dir 1 uses Radix UI primitives.<br>Dir 2 uses Framer Motion animated pill slider. | `src/components/ui/Tabs.tsx` | Maintain standard Tabs, TabsList, TabsTrigger, TabsContent sub-component API. | 0 direct, imported via barrel. | Medium: Animated tab layout shifts. | Test tabs in `/resume/analyze/result/[id]`. |
| **`Tag`** | `components/ui/Tag.tsx` (2156B)<br>`src/components/ui/Tag.tsx` (1705B) | Dir 1 accepts `removable`, `onRemove`.<br>Dir 2 accepts `variant="pill"`. | `src/components/ui/Tag.tsx` | Add `onRemove` callback and `removable` boolean to Dir 2. | 10 in Dir 1, 1 in Dir 2. | Medium: Missing close buttons on chips. | Verify keyword pills in JD Analyzer. |
| **`MarginNote`** | `components/ui/MarginNote.tsx` (106B)<br>`src/components/ui/MarginNote.tsx` (6620B) | Dir 1 is a 106-byte stub re-exporting from Dir 2!<br>Dir 2 is the full 6.6KB implementation. | `src/components/ui/MarginNote.tsx` | None needed; Dir 2 is already canonical. | 0 in Dir 1, 2 in Dir 2. | Very Low. | Re-point stub imports directly to Dir 2. |
| **`EvidenceChip`**| `components/ui/EvidenceChip.tsx` (110B)<br>`src/components/ui/EvidenceChip.tsx` (2881B) | Dir 1 is a 110-byte stub re-exporting from Dir 2.<br>Dir 2 is full component. | `src/components/ui/EvidenceChip.tsx` | None needed; Dir 2 is already canonical. | 0 in Dir 1, 5 in Dir 2. | Very Low. | Re-point stub imports directly to Dir 2. |
| **`ReadinessRing`**| `components/ui/ReadinessRing.tsx` (4682B)<br>`src/components/ui/ReadinessRing.tsx` (6475B)| Dir 1 basic SVG circle.<br>Dir 2 includes animated score counter and tooltip. | `src/components/ui/ReadinessRing.tsx` | Ensure prop `size` accepts both numeric px and `"sm" \| "md" \| "lg"`. | 3 in Dir 1, 9 in Dir 2. | Medium: Gauge sizing distortions. | Check dashboard readiness score rendering. |
| **`PricingCard`** | `components/ui/PricingCard.tsx` (3214B)<br>`src/components/ui/PricingCard.tsx` (5568B)| Dir 1 simple card.<br>Dir 2 full plan card with billingCycle toggle support. | `src/components/ui/PricingCard.tsx` | Retain Dir 2 API (`plan: PricingPlan`, `billingCycle`). | 0 in Dir 1, 1 in Dir 2. | Low. | Verify `/pricing` card rendering. |
| **`FileDropzone`**| `components/ui/FileDropzone.tsx` (6813B)<br>`src/components/ui/FileDropzone.tsx` (8857B)| Dir 1 basic drag-drop.<br>Dir 2 includes OCR extraction progress indicator. | `src/components/ui/FileDropzone.tsx` | Support `onFileSelect` and `maxSizeBytes`. | 0 direct, imported via barrel. | High: Upload failure breaks entire ATS flow. | Test PDF drop in `/resume/analyze`. |
| **`Toast`** | `components/ui/Toast.tsx` (3063B)<br>`src/components/ui/Toast.tsx` (3152B) | Dir 1 custom hook wrapper.<br>Dir 2 integrates with `react-hot-toast`. | `src/components/ui/Toast.tsx` | Standardize on `react-hot-toast` wrapper. | 1 in Dir 1, 0 in Dir 2. | Low. | Verify feedback notifications. |
| **`Drawer`** | `components/ui/Drawer.tsx` (3258B)<br>`src/components/ui/Drawer.tsx` (4951B) | Dir 1 sheet modal.<br>Dir 2 full slide-out drawer with gesture support. | `src/components/ui/Drawer.tsx` | Ensure `isOpen` and `onClose` props are supported. | 0 direct, imported via barrel. | Medium. | Verify ATS Transparency Drawer. |
| **`Accordion`** | `components/ui/Accordion.tsx` (3108B)<br>`src/components/ui/Accordion.tsx` (3138B)| Almost identical Radix implementations with slight styling differences. | `src/components/ui/Accordion.tsx` | Merge CSS token classes. | 0 direct, imported via barrel. | Low. | Test FAQ accordion. |
| **`Progress`** | `components/ui/Progress.tsx` (1632B)<br>`src/components/ui/Progress.tsx` (2262B)| Dir 1 basic bar.<br>Dir 2 animated gradient fill with score labels. | `src/components/ui/Progress.tsx` | Accept `value: number`, `max?: number`, `showLabel?: boolean`. | 1 in Dir 1, 0 in Dir 2. | Low. | Test progress in `/tools/learning`. |
| **`Skeleton`** | `components/ui/Skeleton.tsx` (882B)<br>`src/components/ui/Skeleton.tsx` (1262B) | Minor pulse animation duration differences. | `src/components/ui/Skeleton.tsx` | Use Dir 2. | 0 direct. | Low. | Test loading skeletons. |
| **`Tooltip`** | `components/ui/Tooltip.tsx` (1814B)<br>`src/components/ui/Tooltip.tsx` (2008B)| Radix tooltip wrappers with different delay durations. | `src/components/ui/Tooltip.tsx` | Support `content: ReactNode`, `delayDuration?: number`. | 0 direct. | Low. | Test icon tooltips. |
| **`EmptyState`** | `components/ui/EmptyState.tsx` (1446B)<br>`src/components/ui/EmptyState.tsx` (2796B)| Dir 2 includes illustration and action button slot. | `src/components/ui/EmptyState.tsx` | Support `icon`, `title`, `description`, `action`. | 0 direct. | Low. | Test empty Job Tracker state. |
| **`SectionHeader`**| `components/ui/SectionHeader.tsx` (1177B)<br>`src/components/ui/SectionHeader.tsx` (1991B)| Dir 2 includes subtitle and badge slots. | `src/components/ui/SectionHeader.tsx` | Support `title`, `subtitle`, `badge`, `action`. | 3 in Dir 1, 0 in Dir 2. | Low. | Test `/refund` and tool headers. |
| **`Stat`** | `components/ui/Stat.tsx` (1106B)<br>`src/components/ui/Stat.tsx` (1882B) | Dir 2 formats numbers with `Space Grotesk`. | `src/components/ui/Stat.tsx` | Retain Dir 2 with tabular numerals. | 0 direct. | Low. | Test dashboard statistics. |
| **`CareerThread`**| `components/ui/CareerThread.tsx` (4396B)<br>`src/components/ui/CareerThread.tsx` (8396B)| Dir 1 simple line.<br>Dir 2 interactive career timeline graph. | `src/components/ui/CareerThread.tsx` | Retain Dir 2. | 0 direct. | Medium. | Verify Career DNA visualization. |
| **`FeatureTile`** | `components/ui/FeatureTile.tsx` (2488B)<br>`src/components/ui/FeatureTile.tsx` (3469B)| Dir 2 includes hover glow and icon background. | `src/components/ui/FeatureTile.tsx` | Retain Dir 2. | 0 direct. | Low. | Verify feature showcase tiles. |
| **`NextBestActionBar`**| `components/ui/NextBestActionBar.tsx` (3204B)<br>`src/components/ui/NextBestActionBar.tsx` (3797B)| Dir 2 links directly to Firebase notification store. | `src/components/ui/NextBestActionBar.tsx` | Retain Dir 2. | 0 in Dir 1, 3 in Dir 2. | Low. | Verify AppShell recommendation bar. |
| **`album-rail`** | `components/ui/album-rail.tsx` (171B)<br>`src/components/ui/album-rail.tsx` (60845B)| Dir 1 is a 171-byte stub.<br>Dir 2 is full 60KB Three.js 3D carousel. | `src/components/ui/album-rail.tsx` | Retain Dir 2. | 0 direct. | Low. | Check 3D canvas rendering if used. |
| **`neon-reveal`** | `components/ui/neon-reveal.tsx` (166B)<br>`src/components/ui/neon-reveal.tsx` (42303B)| Dir 1 is a 166-byte stub.<br>Dir 2 is full 42KB Canvas effect. | `src/components/ui/neon-reveal.tsx` | Retain Dir 2. | 0 direct. | Low. | Check landing animation effects. |
| **`index.ts`** | `components/ui/index.ts` (940B)<br>`src/components/ui/index.ts` (1065B) | Differing barrel re-exports. | `src/components/ui/index.ts` | Merge barrel re-exports; create redirect barrel in Dir 1 during transition. | 16 in Dir 1, 3 in Dir 2. | High: Missing barrel export breaks imports. | Run typecheck on all barrel importers. |

---

## 3. Safe Migration Strategy (Zero Deletion in Phase 3)

1. **Step 1 — Upgrade Canonical Target:** Enhance all components in `frontend/src/components/ui/` so they accept the union of props from both directories (e.g., `loading || isLoading`).
2. **Step 2 — Temporary Transition Bridge:** Update `frontend/components/ui/index.ts` to re-export directly from `@/src/components/ui`. This ensures any existing import of `@/components/ui` immediately resolves to the canonical implementation without editing all 16 consumer files simultaneously.
3. **Step 3 — Path Migration:** In Phase 4, systematically rewrite import statements across the 16 consumer files from `@/components/ui` to `@/src/components/ui`.
4. **Step 4 — Final Archival:** Once zero imports reference `frontend/components/ui/`, archive the redundant directory to `frontend/.archive/components/ui/`.

---
*End of Document 03.*

