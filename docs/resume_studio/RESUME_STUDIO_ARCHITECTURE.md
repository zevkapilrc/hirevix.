# Hirevix Resume Studio — Architecture Specification

## 1. System Overview
The Hirevix Resume Studio transforms the traditional resume builder into a professional, data-driven desktop and mobile authoring suite. The system decouples the editing canvas, template styling, quality scoring, and export engines into clean, deterministic layers while maintaining full compatibility with the existing Hirevix platform contracts.

```mermaid
graph TD
  A[User Action / Input] --> B[ResumeStudioWorkspace]
  B --> C[Section Navigation Rail]
  B --> D[Focused Section Editor]
  B --> E[Live Document Preview]
  B --> F[Studio Header & Autosave]
  
  C -->|Active Section / Reorder| B
  D -->|Updates| G[(useTemplateEngineStore)]
  G -->|Zustand State| B
  G -->|Local Persistence| H[(localStorage / hirevix_template_engine_v4)]
  
  B --> I[Resume Quality Assistant Engine]
  I -->|0-100 Score & Issues| J[QualityAssistantDrawer]
  
  B --> K[AI Writing Studio Assistant]
  K -->|Strict Anti-Hallucination STAR| D
  
  B --> L[Version Manager]
  L -->|Tailored Profiles| M[(hirevix_resume_studio_versions)]
  
  E --> N[ResumeTemplateRenderer]
  N --> O[15 Dedicated Layout Engines]
```

---

## 2. Desktop Information Architecture (3-Column Layout)
The desktop workspace (`>= 768px`) implements an ergonomic 3-zone architecture:

| Zone | Width | Component | Core Responsibilities |
| :--- | :--- | :--- | :--- |
| **Left Rail** | `260px` fixed | `SectionNavRail` | Lists all 14 canonical sections with item counters, completion indicators, drag/keyboard reordering, visibility toggle (eye icon), and custom section creator. |
| **Center-Left Canvas** | `flex-1 max-w-3xl` | `FocusedSectionEditor` | Focused card editor rendering active section inputs, STAR bullet guidelines, inline validation, and context-aware AI polish triggers. |
| **Right Live Preview** | `500px - 640px` | `LiveDocumentPreview` | High-fidelity live paper document (A4 / US Letter), floating preview controls (zoom 50%-150%, fit-to-width, page guides), multi-page break lines, and collapse/expand toggle. |

---

## 3. Mobile Information Architecture (3-Mode Architecture)
On mobile devices (`< 768px`), the desktop multi-column interface is never compressed onto small screens. Instead, a purpose-built 3-mode model is driven by `MobileBottomActionBar`:

1. **`Edit` Mode**: Full-width form view with a top horizontal section picker pill carousel. Touch targets adhere to minimum 44×44px accessibility criteria.
2. **`Preview` Mode**: Full-screen paper rendering with pan, zoom controls, and direct print/PDF download.
3. **`Customize` Mode**: Design studio launcher, font/palette switchers, and mobile section visibility toggles without data deletion.

---

## 4. Key Components and Store Contracts
- **`ResumeStudioWorkspace.tsx`**: Main coordinator component orchestrating state between store, history, autosave, drawers, and modal workflows.
- **`useTemplateEngineStore.ts`**: Zustand persistent store managing canonical `resumeData`, `templateId`, `themeId`, `font`, `spacing`, and `sectionOrder`.
- **`useResumeVersions.ts`**: Dedicated version manager maintaining tailored resume profiles in `hirevix_resume_studio_versions`.
- **`qualityAssistant.ts`**: Zero-dependency deterministic evaluation engine assessing 8 writing hygiene dimensions. Decoupled completely from the 28-point ATS scanner.
- **`AIStudioAssistantModal.tsx`**: Context-aware writing enhancement assistant enforcing a strict anti-hallucination policy and 3-way user review loop (`Accept & Replace`, `Edit & Apply`, `Reject / Discard`).
