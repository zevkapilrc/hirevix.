# Resume Editor Design Specification

## 1. Visual Hierarchy and Layout Guidelines
The Hirevix Resume Studio adheres to a refined, distinctive SaaS aesthetic with high information density, clear contrast boundaries, and zero clutter.

### Primary Color Tokens
- Canvas Background: `#FFFFFF` (pure clean white)
- Rail Background: `#FAF8FF` with border `#E9E2FF`
- Preview Background: `#E5E9F0` (neutral paper contrast background)
- Brand Accent: `#6941F5` (Hirevix Deep Purple)
- Dark Accent / Primary Typography: `#17143F` (Deep Navy)
- Secondary Typography: `#51607A`
- Success Indicator: `#10B981` (Emerald)
- Warning Indicator: `#F59E0B` (Amber)
- Critical Error / Alert: `#EF4444` (Crimson)

---

## 2. Left Rail Section Navigator (`SectionNavRail.tsx`)
- **Dimensions**: `260px` width, full viewport height (`h-full`).
- **Interactive Capabilities**:
  - Drag-and-drop reordering with HTML5 Drag & Drop API (`draggable`, `onDragStart`, `onDrop`).
  - Keyboard accessible Move Up / Move Down buttons (`ChevronUp`, `ChevronDown`).
  - Item counter badges (e.g. `2 items`, `3 roles`, `4 skills`).
  - Section completion state indicators (green checkmark if complete, subtle amber dot if partial or empty).
  - Visibility toggle (eye / eye-off icons). Toggling a section hides it from the rendered document preview and export output **without deleting candidate data**.

---

## 3. Focused Section Editor (`FocusedSectionEditor.tsx`)
Rather than forcing users to scroll through one continuous, cluttered form, the editor focuses entirely on the active section selected from the rail:
- **Header Bar**:
  - Section Icon & Title (`text-base font-bold text-[#17143F]`)
  - Informative guidance subtitle
  - "AI Polish" quick trigger button for relevant content sections (Summary, Experience, Projects, Achievements).
- **Form Canvas**:
  - Card-based styling (`border border-[#E9E2FF] bg-white rounded-xl`).
  - Collapsible role cards with company name, position, start/end dates, location, and bullet point editors.
  - STAR Framework bullet guidelines: "Action verb + Context + Quantifiable outcome".
  - Dedicated "Add Entry" and "Remove Entry" controls with confirmation safeguards.

---

## 4. Header Bar (`StudioHeader.tsx`)
- Fixed `56px` height.
- Direct breadcrumb link: `← Dashboard / My Resumes`.
- Editable document title with inline pencil icon.
- Real-time autosave status badge (`Saving...`, `Saved`, `Save failed`, `Local`).
- Undo (`Ctrl+Z`) and Redo (`Ctrl+Y`) controls with dynamic disabled states.
- Quality score pill with color-coded score indicator (`Quality: 88/100`).
- Quick access buttons: `Templates`, `AI Assistant`, `Download PDF`, and `More Actions` menu (Version Manager, ATS Lab, Print).
