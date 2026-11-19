# HIREVIX — LOGIN PAGE DESIGN & USER EXPERIENCE REPORT
**Document Version:** 1.0.0 (Production Release)  
**Route:** `/login`  
**Design Paradigm:** Refined Luxury SaaS Split-Screen Experience  
**Viewport Support:** Fully Responsive (360px Mobile to 1920px Ultra-Wide)  

---

## 1. Design Vision & Philosophy

The redesigned Hirevix Login experience rejects the standard generic login template. In its place, it implements an editorial, split-screen architecture that immediately establishes platform value, reinforces trust, and guides candidates seamlessly into their workspace.

### Key Visual Objectives
- **Zero Generic Artwork:** No cartoon robots, generic stock photos, or abstract blobs.
- **Editorial Typography:** Satoshi for high-impact brand headlines, General Sans for functional interface labels, and Geist Mono for technical metrics.
- **Subtle Luxury Palette:** Grounded deep navy (`#17143F`), crisp white surfaces, soft lavender backgrounds (`#FAF8FF`), and purposeful refined purple accents (`#6941F5`).
- **Connected Ecosystem Preview:** Explicitly showcases the five foundational modules of the Hirevix platform.

---

## 2. Desktop Split-Screen Architecture (1024px+)

```
┌───────────────────────────────────────────────┬───────────────────────────────────────────────┐
│              LEFT BRAND PANEL (45%)           │           RIGHT AUTHENTICATION PANEL (55%)    │
│                                               │                                               │
│  [ HIREVIX LOGO ]                             │  [ Back to home ]                             │
│                                               │                                               │
│  [ AI Career Operating System ]               │                                               │
│  Your Next Chapter Starts Here.               │  Welcome back                                 │
│  Build your profile, develop your skills and  │  Sign in to continue your career journey.     │
│  move towards your career goals with one      │                                               │
│  connected platform.                          │  [ Continue with Google (Official Logo) ]     │
│                                               │                                               │
│  ┌─────────────────────────────────────────┐  │  ── OR CONTINUE WITH EMAIL ────────────────── │
│  │ Connected Intelligence                  │  │                                               │
│  │ 1. Resume Intelligence (ATS 89%)        │  │  Email Address: [ alex.rivera@example.com  ]  │
│  │ 2. Career Development  (Level 4)        │  │  Password:      [ ••••••••••••         (👁) ] │
│  │ 3. Interview Prep     (STAR Defense)    │  │                                               │
│  │ 4. Job Opportunities  (92% Fit)         │  │  [✓] Remember me       Forgot password?       │
│  │ 5. Learning Progress  (14 Verified)     │  │                                               │
│  │ ─────────────────────────────────────── │  │  [ Sign In ──────────────────────────────→ ] │
│  │ Zero Mock Data · 100% User-Owned Data   │  │                                               │
│  └─────────────────────────────────────────┘  │  Don't have an account? Create an account.    │
│                                               │                                               │
│  [🛡️ AES-256 encrypted sessions]              │  © 2026 Hirevix · Privacy · Terms · Contact   │
└───────────────────────────────────────────────┴───────────────────────────────────────────────┘
```

### Left Panel — Brand Experience & Product Composition
1. **Headline:** `"Your Next Chapter Starts Here."`
2. **Supporting Narrative:** `"Build your profile, develop your skills and move towards your career goals with one connected platform."`
3. **Five Connected Pillars Card:**
   - **Resume Intelligence:** 28-point deterministic ATS diagnostics, layout verification, keyword density (`ATS 89%`).
   - **Career Development:** Role benchmark alignment, competency gaps, structured progression (`Level 4`).
   - **Interview Preparation:** Behavioral STAR rehearsals, technical defense evaluations (`STAR Defense`).
   - **Job Opportunities:** Real-time role recommendations, match telemetry (`92% Fit`).
   - **Learning Progress:** Adaptive skill trees, verified project milestones (`14 Verified`).
4. **Trust Indicator:** Encrypted session handling, strict zero data harvesting policy.

### Right Panel — Interaction Design & Form Ergonomics
1. **Header:** `"Welcome back"` with subtext `"Sign in to continue your career journey."`
2. **Primary Google OAuth CTA:**
   - Complies with official Google Brand Guidelines.
   - Official multi-color Google "G" SVG (`#4285F4`, `#34A853`, `#FBBC05`, `#EA4335`).
   - Text: `"Continue with Google"`.
   - Dynamic loading state: `"Connecting to Google..."` with spinner.
3. **Subtle Divider:** `"OR CONTINUE WITH EMAIL"`.
4. **Email Input:**
   - Mail icon prefix.
   - Real-time format validation.
   - Auto-focus on initial mount.
   - Contextual Admin Detection: If a known administrator email is entered (`admin@hirevix.com`, `finance@hirevix.com`), a subtle pill badge alerts the user: *"This email is registered for administrative access. Admin Login →"*.
5. **Password Input:**
   - Lock icon prefix.
   - Toggleable password visibility (`Eye` / `EyeOff` icons).
   - Direct link to `/forgot-password`.
6. **Session Persistence:**
   - `"Remember me on this browser"` checkbox leveraging Firebase's `browserLocalPersistence` vs `browserSessionPersistence`.
7. **Primary Action CTA:**
   - `"Sign In"` button with directional arrow and loading spinner.
8. **Navigation & Separation Footers:**
   - Link to Registration: `"Don't have an account? Create an account."` (`/signup` / `/register`).
   - Subtle separation links for Enterprise SSO and Administrative Console.

---

## 3. Mobile & Responsive Layout (< 1024px)

- **Single Column Flow:** The left editorial preview cleanly collapses, allowing the authentication card to take immediate visual priority without horizontal scroll.
- **Top Brand Mark:** Centered, compact `HirevixLogo` component.
- **Touch Targets:** Minimum 44px tap targets for input fields and buttons.
- **Tested Resolutions:** Verified on 360px (compact Android), 390px (iPhone 12-16), 768px (iPad Mini/Air), 1024px (iPad Pro), and 1440px+ (Desktop).
