# AI Resume Studio Assistant Specification

## 1. Core Principles & Philosophy
The AI Writing Studio Assistant (`AIStudioAssistantModal.tsx`) empowers candidates to articulate their authentic career achievements with maximum clarity, precision, and impact.

### Zero Hallucination Factual Integrity Standard
1. **Never Invent Data**: The assistant must **NEVER** fabricate company names, job titles, university degrees, dates, revenue numbers, percentage increases, or team sizes that were not present in the candidate's original input.
2. **Bracketed Quantification Prompts**: When an experience bullet lacks quantifiable outcomes, the assistant injects targeted guidance placeholders such as:
   - `[Add quantified result: e.g., resulting in 20% efficiency increase or 15ms latency drop]`
   - `[Specify metric: e.g., team size or budget managed]`
3. **Factual Integrity Notice**: Prominently displayed in the assistant modal to reassure the user and remind them to input authentic figures.

---

## 2. Refinement Modes
Candidates can toggle across 6 distinct refinement dimensions:
- **`STAR / Action-Result`**: Rephrases bullets using Google's XYZ formula ("Accomplished [X], as measured by [Y], by doing [Z]").
- **`Strong Action Verbs`**: Replaces passive or weak starters (e.g. "responsible for", "worked on", "helped with") with decisive verbs (e.g. "Spearheaded", "Architected", "Orchestrated").
- **`Concise & Direct`**: Eliminates wordy fluff phrases (e.g. "in order to" → "to", "due to the fact that" → "because").
- **`Grammar & Flow`**: Corrects sentence structure, removes first-person pronouns ("I", "my"), and enforces professional third-person standard.
- **`Executive Tone`**: Synthesizes overarching career themes into high-level strategic summaries.
- **`Project Impact`**: Focuses on architecture, tech stack, and user adoption.

---

## 3. Interactive User Review Loop
No automated overwrites occur without candidate authorization. The workflow supports 3 discrete actions:
- **Accept & Replace**: Directly applies the enhanced suggestion to the target field.
- **Edit & Apply**: Unlocks an inline editing textarea within the modal, allowing the candidate to adjust the suggestion and add their real metrics before applying.
- **Reject / Discard**: Closes the assistant modal leaving the candidate's draft 100% unaltered.
