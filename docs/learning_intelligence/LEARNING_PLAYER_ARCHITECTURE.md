# Hirevix Course Player Architecture & Distraction-Free Learning Canvas

## 1. Vision & Architectural Philosophy

The **Hirevix First-Party Course Player** (`CoursePlayerModal.tsx`) is designed to eliminate fragmented learning experiences. Rather than kicking learners out to third-party platforms for every interaction, Hirevix provides a native, distraction-free learning canvas directly within the application.

### Key Pillars
1. **Focus First**: Zero advertisements, sidebars, social media prompts, or algorithmic distractions.
2. **Dual-Mode Instruction**: Fluidly switches between structured video lectures (via verified embeds) and in-depth conceptual reading guides with syntax-highlighted code.
3. **Continuous Progress Persistence**: Real-time progress updates syncing every lesson completion to the learner's database record and Career DNA skill passport.
4. **Context-Aware Socratic Assistance**: Integrated AI Tutor drawer accessible on every lesson with a single click.

---

## 2. Component Composition & State Architecture

```
+-------------------------------------------------------------------------------------------------------+
|  Course Player Modal Header                                                                           |
|  - Course Title & Category Badge       - Global Progress Bar (e.g. 42%)       - Close / ESC Handler   |
+---------------------------------------------------+---------------------------------------------------+
|  LEFT: Distraction-Free Syllabus Sidebar (340px)  |  RIGHT: Dynamic Lesson Canvas (Flexible 1fr)      |
|                                                   |                                                   |
|  +---------------------------------------------+  |  [MODE A: Video Lecture Player]                   |
|  | Module 1: Foundations (3 Lessons)           |  |  - Responsive 16:9 YouTube / Stream Embed         |
|  |  [x] Lesson 1.1: Environment Setup (15 min) |  |  - Autoplay / Safe Sandbox Controls               |
|  |  [>] Lesson 1.2: Core Syntax (Active) (25m) |  |                                                   |
|  |  [ ] Lesson 1.3: Data Structures (30 min)   |  |  [MODE B: In-Depth Conceptual Reading]            |
|  +---------------------------------------------+  |  - Deep-Dive Theory & Architecture Explanations   |
|  | Module 2: Advanced Concepts (2 Lessons)     |  |  - Syntax-Highlighted Code Blocks                 |
|  |  [ ] Lesson 2.1: Memory Management (40 min) |  |  - Key Takeaways & Best Practices Callouts        |
|  |  [ ] Lesson 2.2: Concurrency & Async (35 min)| |                                                   |
|  +---------------------------------------------+  |  -----------------------------------------------  |
|                                                   |  Canvas Footer Controls                           |
|  Sidebar Footer:                                  |  [< Previous Lesson]     [Mark Lesson Completed]  |
|  [Ask AI Learning Assistant (Shortcut)]           |                          [Next Lesson >]          |
+---------------------------------------------------+---------------------------------------------------+
```

---

## 3. Lesson Canvas Dual Modes

### 1. Video Lecture Canvas
When the course curriculum specifies a video lesson (`video_url` or `youtube_id`):
- Embedded using an iframe with strict origin permissions (`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture`).
- Fallback placeholder with official direct lecture link if embed is restricted by third-party policies.

### 2. Conceptual Deep-Dive Reading Canvas
For text-first or architectural guides:
- Rendered with high-contrast typography calibrated for long study sessions:
  - Font: General Sans / Inter for body text (`#1B1535` on `#FFFFFF` / light background).
  - Code Blocks: Monospace dark theme with copy-to-clipboard support.
  - Important takeaways emphasized with colored callout alert banners.

---

## 4. Lesson Navigation & Progress Synchronization

### Navigation Traversal Logic
The player calculates sequential lesson indices across all modules in the course curriculum:
```typescript
const allLessons = course.curriculum.flatMap(m => m.lessons);
const currentIndex = allLessons.findIndex(l => l.id === activeLessonId);
const hasNext = currentIndex < allLessons.length - 1;
const hasPrev = currentIndex > 0;
```

### Real-Time Completion Syncing
When a user clicks "Mark Lesson Completed":
1. **Optimistic Store Update**:
   - `completedLessonIds` set is updated in `useLearningStore`.
   - Percentage is immediately recalculated: `(completedCount / totalLessons) * 100`.
2. **Backend Telemetry Persistence**:
   - Dispatches `POST /api/v1/learning/progress` with payload:
     ```json
     {
       "course_id": "course-python-101",
       "lesson_id": "les-py-01",
       "completed": true,
       "progress_percentage": 50.0
     }
     ```
3. **Career DNA & Skill Passport Hook**:
   - If course completion reaches 100%, an event is emitted on the internal event bus to award the course credential and increment the user's domain mastery score in their Career DNA twin.
