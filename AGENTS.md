# HIREVIX — Permanent Engineering Governance (`AGENTS.md`)

## Mandatory AI Architecture Rule (Non-Negotiable)

Every existing and future AI-powered feature in Hirevix MUST use the centralized Hirevix AI Core. Direct unmanaged provider integrations are prohibited. Every new AI feature must register its task, define its input/output schemas, configure model routing, apply validation, implement fallback and include integration tests.

## Authoritative AI Entry Points

- **Backend Python Core:** `backend/app/services/ai_core/gateway.py` (`ai_core_gateway.execute(AIRequest(...))`)
- **Backend Compatibility Facades:** `backend/app/services/ai/ai_gateway.py` (`ai_gateway`) & `backend/app/services/ai/gemini_client.py` (`gemini_client`) — both delegate exclusively to `ai_core_gateway`.
- **Frontend Server Proxy:** `frontend/src/lib/ai/aiCoreClient.ts` (`callBackendAICore` / `callBackendAICoreOCR`) calling FastAPI `/api/v1/ai/execute` & `/api/v1/ai/ocr`. Direct browser or Next.js route calls to `generativelanguage.googleapis.com` or `api.groq.com` are forbidden.

## Preservation & Truthfulness Standards

1. **Deterministic ATS Score Separation:** Never overwrite, inflate, or invent deterministic ATS rubric scores (`ats_engine.py`, `evidence_scorer.py`, `interview_engine._calculate_deterministic_score`) via LLMs.
2. **Zero Fabrication Rule:** Never invent employers, roles, certifications, degrees, dates, metrics, or skills missing from user documents.
3. **API Keys Backend-Only:** `GEMINI_API_KEY` and `GROQ_API_KEY` must remain server-side in backend environment config and must never be returned in HTTP payloads or logs.
4. **Live Model Discipline:** Maintain verified live models via `normalize_gemini_model` (`gemini-2.5-flash`, `gemini-2.5-pro`, `gemini-2.5-flash-lite`) and `normalize_groq_model` (`openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`) inside `backend/app/services/ai_core/providers.py`.
19: 5. **Documentation Sync:** Whenever `backend/app/services/ai_core/` changes, update `docs/AI/*.md` accordingly.

## Permanent Enterprise AI Quality Policy (Non-Negotiable)

> HIREVIX AI QUALITY IS A PERMANENT PRODUCT REQUIREMENT.
>
> All AI features in Hirevix must use the centralized AI architecture, context management, prompt management, structured output validation, evidence grounding, and verification controls.
>
> Resume parsing must extract complete documents without arbitrary truncation.
>
> ATS scores and match scores must remain deterministic, explainable, and separate from speculative AI commentary.
>
> AI features must never fabricate candidate skills, experience, achievements, jobs, courses, or metrics.
>
> AI outputs must distinguish verified facts from inferences and state limitations honestly when evidence is missing.
>
> This standard applies to all future AI features, model updates, prompt changes, and redesigns.

### AI Governance & Verification Documentation

- **System Architecture:** `docs/HIREVIX_AI_ARCHITECTURE.md` and `docs/AI/HIREVIX_AI_CORE_ARCHITECTURE.md`
- **Quality & Safety Standards:** `docs/HIREVIX_AI_QUALITY_STANDARDS.md` and `docs/AI/AI_QUALITY_STANDARDS.md`
- **Resume Intelligence & ATS Spec:** `docs/HIREVIX_RESUME_INTELLIGENCE.md`
- **Automated Verification Suite:** Run `py -m pytest tests/test_ai_enterprise_os.py tests/test_ai_core_2_0.py tests/test_helix_complete_intelligence.py tests/test_cross_tool_consistency.py -q` inside `backend/` or query `GET /api/v1/ai/evaluate`.

## Permanent Global Typography System (Non-Negotiable)

**CRITICAL:** Treat **Manrope + Inter + Geist Mono** as Hirevix's official and permanent typography identity. Never change, replace, or override these font-family assignments or their role weights across any feature, redesign, component replacement, or Taste Skill application without explicit user approval.

| Element | Font Family | Font Weight | Token / Role Class |
|---|---|---:|---|
| Hero headings | Manrope | 750 | `--font-hero-heading` / `--font-weight-hero` / `.type-hero` |
| Page headings | Manrope | 700 | `--font-page-heading` / `--font-weight-page-heading` / `.type-page-heading` |
| Section headings | Manrope | 600 | `--font-section-heading` / `--font-weight-section-heading` / `.type-section-heading` |
| Body text | Inter | 400 | `--font-body-text` / `--font-weight-body` / `.type-body` |
| Buttons | Inter | 600 | `--font-button` / `--font-weight-button` / `.type-button` |
| Navigation | Inter | 500 | `--font-navigation` / `--font-weight-navigation` / `.type-nav` |
| Dashboard numbers | Inter | 600 | `--font-dashboard-number` / `--font-weight-dashboard-number` / `.type-dashboard-number` |
| Technical labels | Geist Mono | 400 | `--font-technical-label` / `--font-weight-technical-label` / `.type-tech-label` |

### Typography Enforcement Rules

1. **Authoritative Font Loading:** Fonts are loaded exclusively in `frontend/src/styles/fonts.ts` (`fontManrope` variable `200..800`, `fontInter` variable `100..900`, and `fontGeistMono` via `geist/font/mono`) and mounted on `<html>` in `frontend/app/layout.tsx`.
2. **Centralized Tokens:** All font-family and font-weight CSS variables live in `frontend/src/styles/tokens.css`, TypeScript constants in `frontend/src/styles/tokens.ts`, Tailwind mappings in `frontend/tailwind.config.ts`, and global role enforcement in `frontend/app/globals.css`.
3. **No Rogue Fonts or Arbitrary Weights:** Never introduce alternative UI font families (such as Plus Jakarta Sans, DM Serif Display, Satoshi, General Sans, Sora, or external Google Font `<link>` tags) or arbitrary UI font weights (`800`, `900`, bold mono labels, bold nav links, or semi-bold body paragraphs).
4. **Allowed Future Adjustments:** Future design updates may adjust font sizes, line heights, letter spacing, responsive scales, text alignment, and visual hierarchy — **never** the official font families or role font weights.
5. **A4 Resume Paper Exception:** Only user-selectable A4 resume document templates inside `[data-resume-paper="true"]` / `.hirevix-paper-preserve` may render candidate-chosen document fonts. All surrounding studio chrome, controls, modals, and app UI must obey the permanent global typography system.
6. **Taste Skill Precedence:** When applying `design-taste-frontend` (Taste Skill), this permanent typography system overrides Taste Skill's generic font-pairing suggestions (`Geist` sans, `Outfit`, `Satoshi`, etc.). Always keep `Manrope + Inter + Geist Mono` and the exact role weights above.

## Permanent Global Navigation Architecture (Non-Negotiable)

> HIREVIX NAVIGATION IS A LOCKED PRODUCT ARCHITECTURE.
>
> The official public navigation is Home, Resume, Templates, Pricing, About.
>
> The official authenticated navigation is Home, Resume, Career, Jobs, Interview, Templates, Learning, About.
>
> The Hirevix logo appears in both states.
>
> Login and Get Started appear only before login.
>
> Notifications and Profile appear only after login.
>
> The navigation order and authentication visibility rules must never be changed without explicit user approval.
>
> All new features must integrate into existing routes and architecture without silently adding, removing, renaming, or rearranging primary navigation items.
>
> This policy applies to all future AI agents, developers, redesigns, and feature implementations.

### Navigation Implementation & Verification Standards

- **Authoritative Configuration:** `frontend/src/navigation/config/navigation.ts` (`PUBLIC_NAVIGATION_ITEMS`, `PUBLIC_NAVIGATION_ACTIONS`, `AUTHENTICATED_NAVIGATION_ITEMS`, `NAVIGATION_VISIBILITY_MATRIX`, `getPrimaryNavigationItems`, `validateNavigationConfig`). Never maintain separate hardcoded menu arrays in pages or components.
- **Shared Architecture:** All public and product routes consume `MarketingNavbar` (`frontend/src/navigation/components/MarketingNavbar.tsx`), `PublicNavActions`, `MobileNavDrawer`, `NotificationDropdown`, `UserAccountDropdown`, and `MobileBottomNav` — resolving auth state reactively from `FirebaseAuthContext` + `useAuthStore` without hardcoded `isAuthenticated={true}` overrides.
- **Branding & Typography:** Deep Emerald `#174C3C` accent; primary navigation items use `Inter 500` (`.type-nav`); `Login` / `Get Started` buttons use `Inter 600` (`.type-button`).
- **Regression Suite:** Run `node --test tests/navigation.test.mjs` inside `frontend/` whenever modifying navigation files.

## Permanent Centralized User Profile Architecture (Non-Negotiable)

> HIREVIX CENTRALIZED PROFILE ARCHITECTURE — PERMANENT RULE
>
> Hirevix uses one centralized Master User Profile as the single authoritative source of truth for user-provided career data.
>
> Onboarding collects user information once and stores it centrally in persistent storage.
>
> All Hirevix features—including Resume Builder, ATS Analyzer, Career Intelligence, Jobs, Interview Prep, Templates, Learning Hub, AI Copilot, and Dashboard—must reuse data from the master profile without duplicating profile storage or repeatedly asking users for identical information.
>
> Uploaded resumes and generated resumes must remain separated from core profile records unless explicitly synchronized by the user.
>
> AI systems must not fabricate user credentials, experience, certifications, or verified skills.
>
> All future features must integrate with the centralized profile architecture cleanly.

### Master Profile Implementation & Verification Standards

- **Backend Core:** `backend/app/models/master_profile.py`, `backend/app/services/master_profile_service.py`, and `backend/app/routes/profile.py` (`/api/v1/profile/*` and `/api/v1/onboarding/*`), synced non-destructively to legacy `career_profiles` via `sync_to_career_profile`.
- **Frontend Core:** `frontend/src/lib/profile/masterProfileClient.ts`, `frontend/src/store/useCareerProfileStore.ts`, `frontend/src/components/auth/CareerOnboardingFlow.tsx`, `frontend/src/components/profile/ProgressiveProfileBanner.tsx`, and `frontend/src/components/account/UserProfileWorkspace.tsx`.
- **Documentation:** `docs/HIREVIX_USER_PROFILE_ARCHITECTURE.md`.
- **Verification Suites:** Run `py -m pytest tests/test_master_profile_and_onboarding.py tests/test_security_auth.py tests/test_final_admin_rbac.py -q` inside `backend/` and `node --test tests/onboarding-profile.test.mjs` inside `frontend/`.


