# HIREVIX APPLICATION TRACKER ARCHITECTURE
**Product:** Hirevix AI Career Operating System  
**Module:** Kanban Pipeline, Activity Timeline & Application Workspace  
**Component:** `frontend/src/components/jobs/ApplicationTrackerWorkspace.tsx`

---

## 1. Pipeline Stages & State Machine

The recruitment pipeline models real-world corporate and startup interview lifecycles across 6 standardized columns:

```mermaid
stateDiagram-v2
    [*] --> Wishlist: Save / Bookmark
    Wishlist --> Applied: Submit Application
    Applied --> Assessment: Take-home / OA
    Assessment --> Interviewing: Technical / System Design / Behavioral
    Interviewing --> Offer_Extended: Final Offer Extended
    Interviewing --> Archived: Rejection / Role Frozen
    Assessment --> Archived: Low score / No reply
    Applied --> Archived: Ghosted / Rejection
    Offer_Extended --> [*]: Accepted / Declined
```

### Stage Definitions & Visual Signatures:

| Column Key | Display Title | Badge Color | Dot Style | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`Saved`** | Wishlist | `bg-slate-50 text-slate-700` | `bg-slate-400` | Opportunities bookmarked for tailoring |
| **`Applied`** | Applied | `bg-blue-50 text-blue-700` | `bg-blue-500` | Submitted applications awaiting recruiter review |
| **`Assessment`** | Assessment | `bg-amber-50 text-amber-700` | `bg-amber-500` | Coding challenges, take-homes, or OAs |
| **`Interview`** | Interviewing | `bg-[#FAF8FF] text-[#6941F5]` | `bg-[#6941F5]` | Active interview rounds & system design |
| **`Offer`** | Offer Extended | `bg-emerald-50 text-[#10B981]` | `bg-[#10B981]` | Formal offer received; compensation negotiation |
| **`Rejected`** | Archived | `bg-neutral-100 text-neutral-600` | `bg-neutral-400` | Archived, rejected, or withdrawn opportunities |

---

## 2. Interaction Engineering: Native Drag-and-Drop

Rather than introducing heavy third-party drag-and-drop libraries that cause bundle bloat or hydration mismatches, Hirevix implements **native HTML5 Drag and Drop**:

```typescript
// Card draggable handler
onDragStart={(e) => {
  e.dataTransfer.setData("text/plain", app.id.toString());
  e.dataTransfer.effectAllowed = "move";
}}

// Column drop zone handler
onDragOver={(e) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}}
onDrop={(e) => {
  e.preventDefault();
  const idStr = e.dataTransfer.getData("text/plain");
  const appId = parseInt(idStr, 10);
  if (!isNaN(appId)) {
    handleMoveStage(appId, stage.id);
  }
}}
```

### Key Technical Characteristics:
1. **Zero External Dependencies**: Clean native web standards.
2. **Optimistic UI Updates**: State updates instantly in frontend React memory with localStorage backup, followed immediately by asynchronous background persistence via `PATCH /api/v1/applications/{id}`.
3. **Keyboard & Mobile Accessibility**: Forward/Backward buttons (`ChevronLeft` / `ChevronRight`) provide 100% accessible single-click stage advancement on touchscreen mobile devices where drag-and-drop is ergonomically impractical.

---

## 3. Connected Cross-Module Ecosystem

The Application Tracker serves as an operational bridge across the entire Hirevix career platform:
1. **Interview Studio Bridge**: Clicking the `Mic` icon on any card navigates to `/interview?role={role}&company={company}`, pre-configuring interview preparation drills for that exact position.
2. **Resume Optimizer Bridge**: Links candidate to Resume Builder (`/resume/builder`) with the job's required skills highlighted for tailored bullet generation.
3. **Analytics Pipeline**: Stage transitions immediately feed into `ApplicationAnalytics` metrics (e.g., computing interview conversion rate $\frac{\text{Interviews}}{\text{Applied}}$).
