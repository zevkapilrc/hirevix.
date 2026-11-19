# Autosave & Data Safety Architecture

## 1. Multi-Tier Persistence Strategy
The Hirevix Resume Studio implements a resilient multi-tier data safety strategy designed to prevent data loss across page refreshes, tab closures, network hiccups, or unexpected browser crashes.

```mermaid
graph LR
  A[User Edit Input] --> B[Zustand In-Memory Store]
  B --> C[useResumeHistory Stack]
  B --> D[useAutosave Hook]
  
  D -->|Debounce 1000ms| E[Local Storage hirevix_template_engine_v4]
  D -->|Version Autosave| F[hirevix_resume_studio_versions]
  D -->|Remote API Persistence| G[FastAPI / Backend State]
```

---

## 2. Realistic Save Status Feedback
The system never presents a fake or misleading "Saved" message. The header indicator reflects actual persistence states:

| Status Key | Visual Icon | Label | Meaning |
| :--- | :--- | :--- | :--- |
| `saving` | Spinning `RefreshCw` | `Saving...` | Active background debounce / serialization in progress. |
| `saved` | Solid green `Cloud` | `Saved` | Changes safely persisted to local cache and version storage. |
| `error` | Red `CloudOff` | `Save Failed` | Storage quota exceeded or remote save error. |
| `offline` | Slate `Cloud` | `Local` | Offline mode active; safely stored locally in browser. |

---

## 3. Versioning Safeguards
- **Multiple Versions Storage**: Stored in `localStorage` key `hirevix_resume_studio_versions`.
- **Active Version**: Automatically tracked via `hirevix_resume_studio_active_version_id`.
- **Last Version Protection**: The system forbids deleting the last remaining version, guaranteeing the candidate always has an active master resume.
- **Cloning & Duplication**: Creates a full deep clone of `resumeData`, allowing candidates to freely customize copies for specific companies without polluting their primary version.

---

## 4. Undo / Redo History Stack (`useResumeHistory.ts`)
- Maintains history states up to 50 snapshots.
- Captures `resumeData`, `templateId`, `themeId`, `font`, `spacing`, and `sectionOrder`.
- Keyboard bindings: `Ctrl+Z` (Undo), `Ctrl+Y` or `Ctrl+Shift+Z` (Redo).
