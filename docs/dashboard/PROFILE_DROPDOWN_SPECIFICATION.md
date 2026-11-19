# HIREVIX — USER ACCOUNT DROPDOWN SPECIFICATION
## Component Architecture, Interaction Patterns, Navigation Hierarchy & Accessibility

**Module:** Personal Career Dashboard & User Account Center  
**Component:** `<UserAccountDropdown />`  
**File Location:** `frontend/src/components/navigation/UserAccountDropdown.tsx`  
**Integration Target:** `frontend/src/navigation/components/MarketingNavbar.tsx`  
**Design Direction:** Distinctive Luxury SaaS / Ultra-Refined Career Workspace

---

## 1. COMPONENT OBJECTIVE & OVERVIEW

The `<UserAccountDropdown />` component transforms the profile avatar into a unified, luxury account command center. It provides candidates with immediate visibility into their account identity, subscription tier, and quick navigation across all five core Hirevix career pillars (**Career, Resume, Interview, Jobs, Learning**) and administrative settings.

---

## 2. STRUCTURAL ARCHITECTURE & ANATOMY

The dropdown is structured into five distinct functional zones:

```
┌────────────────────────────────────────────────────────┐
│  TRIGGER: [Avatar/Initials] Candidate Name [Chevron]  │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│ ZONE 1: ACCOUNT HEADER                                 │
│ - Photo / Initials Avatar (40px)                      │
│ - Full Display Name + Verified Badge                   │
│ - Email Address (Monospace, truncated)                │
│ - Subscription Plan Pill (Free / Pro / Enterprise)     │
│ - Upgrade / Manage Plan Shortcut                       │
├────────────────────────────────────────────────────────┤
│ ZONE 2: PRIMARY WORKSPACE NAVIGATION                   │
│ - My Dashboard         (/dashboard)                    │
│ - My Profile           (/profile)                      │
│ - My Resumes           (/resume)                       │
│ - Saved Items          (/dashboard/saved)              │
│ - My Progress          (/dashboard/progress)           │
│ - Plans & Billing      (/pricing)                      │
├────────────────────────────────────────────────────────┤
│ ZONE 3: ACCOUNT & SYSTEM MANAGEMENT                    │
│ - Account Settings     (/settings)                     │
│ - Notifications        (/notifications)                │
│ - Privacy & Security   (/settings?tab=privacy)         │
│ - Help & Support       (mailto:founders@hirevix.com)   │
├────────────────────────────────────────────────────────┤
│ ZONE 4: SESSION CONTROLS                               │
│ - Sign Out Action Button (Destructive Rose styling)    │
└────────────────────────────────────────────────────────┘
```

---

## 3. DETAILED SPECIFICATION BY ZONE

### Zone 1: Account Header
- **Identity Presentation:**
  - Displays avatar photo via `currentUser.photoURL` if present, falling back to a 2-letter uppercase initials badge with a soft violet ring (`ring-2 ring-white`).
  - Candidate display name extracted from `user.displayName` or `authStore.user.name` or fallback `"Candidate"`.
  - Green checkmark badge (`CheckCircle2`) displayed when `user.emailVerified` is true.
  - Candidate email displayed in muted monospace typography (`font-mono text-[11px] text-[#51607A]`).
- **Subscription Tier Badge:**
  - Color-coded plan chip:
    - **Free:** `#FAF8FF` surface, `#6941F5` border, Free plan indicator.
    - **Pro:** `#ECFDF5` surface, `#10B981` text, Pro Active indicator.
    - **Enterprise:** `#EEF2FF` surface, `#4F46E5` text, Enterprise indicator.
  - Direct shortcut: If on Free plan, displays `"Upgrade to Pro →"` linking to `/pricing`. If on Pro/Enterprise, displays `"Manage Plan →"` linking to `/billing`.

### Zone 2: Primary Navigation Links
1. **My Dashboard (`/dashboard`):** Icon `LayoutDashboard`, color `#6941F5`. Leads to the unified 5-module workspace.
2. **My Profile (`/profile`):** Icon `UserIcon`, color `#4F46E5`. Leads to personal, education, experience and skills editor.
3. **My Resumes (`/resume`):** Icon `FileText`, color `#7C3AED`. Leads to Resume Intelligence Hub and builder drafts.
4. **Saved Items (`/dashboard/saved`):** Icon `Bookmark`, color `#2563EB`. Leads to saved jobs, courses, roles, questions.
5. **My Progress (`/dashboard/progress`):** Icon `TrendingUp`, color `#10B981`. Leads to multi-module competency and progress metrics.
6. **Plans & Billing (`/pricing`):** Icon `CreditCard`, color `#6941F5`. Leads to subscription tier selection and transparent INR pricing.

### Zone 3: Account Management
1. **Account Settings (`/settings`):** Leads to general profile, security, and preferences.
2. **Notifications (`/notifications`):** Displays unread badge indicator if notifications exist.
3. **Privacy & Security (`/settings?tab=privacy`):** Direct anchor to password change, session audit, and data controls.
4. **Help & Support (`mailto:founders@hirevix.com`):** Direct external mailto trigger with `ExternalLink` icon.

### Zone 4: Session Controls
- **Sign Out:**
  - Invokes `signOut()` from `FirebaseAuthContext`.
  - Clears local storage session tokens and auth store states.
  - Redirects user to `/` with smooth transition.

---

## 4. ACCESSIBILITY & KEYBOARD NAVIGATION CONTRACT

| Key | Action |
| :--- | :--- |
| `ArrowDown` | Moves focus to the next interactive menu item, wrapping from last to first. |
| `ArrowUp` | Moves focus to the previous interactive menu item, wrapping from first to last. |
| `Home` | Moves focus immediately to the first interactive menu item. |
| `End` | Moves focus immediately to the last interactive menu item (Sign Out). |
| `Enter` / `Space` | Activates the focused link or button. |
| `Escape` | Closes the dropdown popover immediately and returns focus to the trigger button. |
| `Tab` | Standard accessible tabbing or closes menu when tabbing outside the popover. |

- **ARIA Attributes:**
  - Trigger: `id="hirevix-profile-dropdown-trigger"`, `aria-haspopup="menu"`, `aria-expanded={isOpen}`, `aria-label="User account menu for {name}"`.
  - Popover: `role="menu"`, `aria-orientation="vertical"`, `aria-labelledby="hirevix-profile-dropdown-trigger"`.
  - Menu Items: `role="menuitem"`, `tabIndex={focusedIndex === idx ? 0 : -1}`.

---

## 5. RESPONSIVE BEHAVIOR

- **Desktop (>= 1280px):**
  - Trigger renders avatar + candidate first name + chevron indicator.
  - Dropdown popover aligns to the right corner (`align="right"`).
- **Tablet / Small Laptop (768px - 1279px):**
  - Trigger collapses to compact avatar circle with subtle border.
  - Dropdown opens with safe viewport bounds checking.
- **Mobile (< 768px):**
  - Dropdown is accessible from the navbar trigger, plus the mobile slide-out drawer (`MarketingNavbar`) renders a dedicated 6-button quick account grid (Dashboard, Profile, Saved Items, My Progress, My Resumes, Settings) and a full-width Sign Out button.
