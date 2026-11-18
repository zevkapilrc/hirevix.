# HIREVIX TYPOGRAPHY ARCHITECTURE
## DOCUMENT 4: FULL REPOSITORY FONT MIGRATION AUDIT

**Product:** Hirevix — Your AI Career Operating System  
**System Version:** 3.0 Production  
**Execution Phase:** Phase 16 — Master Typography System Migration  
**Approved Identity:** Satoshi + General Sans + Geist Mono

---

## 1. Migration Scope & Methodology

The migration was conducted comprehensively across the entire codebase (199 routes, core UI component libraries, marketing landing components, visual SVG diagrams, and design tokens).

### 3-Step Execution Methodology:
1. **Foundation Replacement:**
   - Acquired variable WOFF2 font assets for Satoshi, General Sans, and Geist Mono with official licenses.
   - Initialized fonts locally via Next.js `next/font/local` in `src/styles/fonts.ts`.
   - Purged 7 legacy Google Fonts from `app/layout.tsx`.
   - Replaced all typography token variables in `src/styles/tokens.css`, `app/globals.css`, and `tailwind.config.ts`.
2. **Component & Layout Modernization:**
   - Converted all inline font families and legacy font classes across all marketing sections (`Master*.tsx`), UI primitives (`SectionHeader.tsx`, `FeatureTile.tsx`, `Stat.tsx`), and visual diagrams.
   - Updated SVG visualization components from hardcoded `"Inter"` to dynamic CSS variable `"var(--font-general-sans), sans-serif"`.
3. **Template Engine Isolation:**
   - Preserved document-specific typography selectors in `src/modules/templates/` (Garamond, Georgia, Merriweather, Roboto, Modern Sans) so candidate-generated resumes and cover letters maintain industry-standard export flexibility.

---

## 2. File-by-File Migration Inventory

### 2.1 Core Infrastructure & Layouts
| File Path | Nature of Change | Status |
| :--- | :--- | :--- |
| `frontend/src/styles/fonts.ts` | **Created**: Local variable font declarations for Satoshi, General Sans, Geist Mono, Caveat. | **Completed** |
| `frontend/app/layout.tsx` | **Migrated**: Removed 7 Google Font imports; attached `fontSatoshi`, `fontGeneralSans`, `fontGeistMono` variables to `<html>`. | **Completed** |
| `frontend/src/styles/tokens.css` | **Migrated**: Declared canonical `--font-display`, `--font-heading`, `--font-body`, `--font-sans`, `--font-numeric`, `--font-mono`; mapped legacy aliases. | **Completed** |
| `frontend/app/globals.css` | **Migrated**: Set `h1`–`h6` to `--font-display`, `body`/`p`/forms to `--font-body`, `.tabular-nums` to `--font-numeric`. Fixed utility overrides. | **Completed** |
| `frontend/tailwind.config.ts` | **Migrated**: Configured `satoshi`, `heading`, `display`, `general`, `body`, `sans`, `numeric`, `mono` font families with fallbacks. | **Completed** |
| `frontend/src/lib/designSystem.ts` | **Migrated**: Updated central design system JS object tokens for fonts. | **Completed** |

### 2.2 Visual SVG Diagrams & Charts (`src/components/visuals/`)
All SVG text elements were migrated from hardcoded `"Inter"` to `'var(--font-general-sans), sans-serif'`:
| File Path | Description of Change | Status |
| :--- | :--- | :--- |
| `src/components/visuals/InterviewVisual.tsx` | Updated SVG text styling to General Sans CSS variable. | **Completed** |
| `src/components/visuals/ResumeDashboardVisual.tsx` | Updated SVG score metrics & labels to General Sans CSS variable. | **Completed** |
| `src/components/visuals/SkillDNAVisual.tsx` | Updated radar chart node labels & axis text to General Sans CSS variable. | **Completed** |
| `src/components/visuals/JobMatchVisual.tsx` | Updated match cards and percentage text to General Sans CSS variable. | **Completed** |
| `src/components/visuals/CareerPathVisual.tsx` | Updated milestone node labels & roadmap badges to General Sans CSS variable. | **Completed** |
| `src/components/visuals/PricingVisual.tsx` | Updated pricing comparison SVG annotations to General Sans CSS variable. | **Completed** |
| `src/components/visuals/LearningPathVisual.tsx` | Updated course progression labels to General Sans CSS variable. | **Completed** |
| `src/components/visuals/MissionVisual.tsx` | Updated mission workflow milestone labels to General Sans CSS variable. | **Completed** |
| `src/components/premium/HeroWorkspacePreview.tsx` | Updated preview mockup text elements to General Sans CSS variable. | **Completed** |

### 2.3 Marketing & Master Landing Components (`src/components/landing/master/`)
Purged legacy `Sora` and `Plus Jakarta Sans` fallbacks from inline styles and replaced with canonical `var(--font-satoshi)`:
| File Path | Elements Migrated | Status |
| :--- | :--- | :--- |
| `MasterHero.tsx` | Hero display headlines and subhead. | **Completed** |
| `MasterCareerJobsBento.tsx` | Bento grid section header and feature callouts. | **Completed** |
| `MasterCareerThreadStory.tsx` | Narrative journey headings and candidate story cards. | **Completed** |
| `MasterFaq.tsx` | FAQ question accordion headers and answer copy. | **Completed** |
| `MasterFinalCta.tsx` | Final CTA banner headline and action button. | **Completed** |
| `MasterFiveQuestions.tsx` | 5 Key Candidate Questions headings and answers. | **Completed** |
| `MasterHowItWorks.tsx` | 3-step timeline headings and descriptions. | **Completed** |
| `MasterInterviewLearning.tsx` | Mock interview feature headings and demo panels. | **Completed** |
| `MasterJdInteractiveDemo.tsx` | JD Analyzer interactive demo headings and match scores. | **Completed** |
| `MasterPricingTeaser.tsx` | Pricing comparison headings and plan cards. | **Completed** |
| `MasterProblemStrip.tsx` | "The Broken Job Search" callout banners and stats. | **Completed** |
| `MasterRecruiterSkimDemo.tsx` | 6-second recruiter skim simulator title and metrics. | **Completed** |
| `MasterResumeDeepDive.tsx` | 28-point resume audit engine deep-dive section headers. | **Completed** |
| `MasterTemplatesPreview.tsx` | ATS-compliant templates preview section title. | **Completed** |
| `MasterTrustHonesty.tsx` | "Honest Career Intelligence" trust statement headings. | **Completed** |
| `MasterUniversitiesBand.tsx` | Student placement universities band headers. | **Completed** |
| `MasterWhoWeServe.tsx` | Persona cards (Students, Career Switchers, Tech Grads). | **Completed** |

### 2.4 UI Primitives & Global Footers
| File Path | Description of Change | Status |
| :--- | :--- | :--- |
| `src/components/ui/FeatureTile.tsx` | Feature tile headings migrated to Satoshi. | **Completed** |
| `src/components/ui/SectionHeader.tsx` | Section headers migrated to Satoshi. | **Completed** |
| `src/components/ui/Stat.tsx` | Numeric stat cards migrated to General Sans tabular figures. | **Completed** |
| `src/components/layout/HirevixFooter.tsx` | Footer category headings and links migrated to Satoshi & General Sans. | **Completed** |
| `app/(marketing)/features/skill-dna/page.tsx` | HTML5 Canvas font rendering updated to General Sans. | **Completed** |
| `app/(marketing)/templates/job-applications/page.tsx` | Page headings migrated to Satoshi. | **Completed** |
| `app/(marketing)/templates/professional-branding/page.tsx` | Page headings migrated to Satoshi. | **Completed** |
| `app/(marketing)/templates/professional-summary/page.tsx` | Page headings migrated to Satoshi. | **Completed** |
| `app/(app)/resume/analyze/page.tsx` | Analysis hero and score breakdown headings migrated to Satoshi. | **Completed** |
| `app/typography-specimen/page.tsx` | Created live interactive browser font specimen & diagnostic suite. | **Completed** |
| `app/design-system/page.tsx` | Updated Design System showcase documentation and font samples. | **Completed** |

---

## 3. Preserved Document Studio & Resume Template Fonts

As required by user specifications, candidate resume output typography in `src/modules/templates/` was intentionally preserved:
- Candidates can customize their resume and cover letter document fonts among traditional recruiter-preferred families (e.g., Garamond, Georgia, Merriweather, Times New Roman, Roboto, and Modern Sans).
- The surrounding editor chrome, toolbars, sidebars, score badges, and action buttons strictly use Satoshi and General Sans.
- Files intentionally maintaining resume document font choices:
  - `src/modules/templates/components/ResumeTemplateRenderer.tsx`
  - `src/modules/templates/types/template-types.ts`
  - `src/components/workspace/DocumentStudio/DocumentStudioShell.tsx`
  - `src/components/workspace/CoverLetter/CoverLetterShell.tsx`
  - `src/components/workspace/PortfolioBuilder/PortfolioBuilderShell.tsx`
  - `scripts/generate-resume-previews.js`
