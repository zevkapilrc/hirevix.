# Security, Privacy & Data Integrity Report

## 1. Zero-Hallucination Factual Integrity Guarantee
In AI resume builders, the greatest risk to candidate career credibility is AI hallucination—the invention of fake revenue metrics, nonexistent degrees, fabricated certifications, or false employment claims.

### Security Controls Enforced:
1. **No Fake Numbers**: The AI assistant algorithm explicitly forbids fabricating numbers, percentages, currency values, or degrees.
2. **Bracketed Prompts**: Lacking metrics triggers bracketed templates (e.g. `[Add metrics: e.g. % improvement]`) requiring explicit human candidate completion.
3. **Mandatory Human Review**: AI suggestions are never automatically saved or committed to the candidate's resume without clicking `Accept & Replace` or `Edit & Apply`.

---

## 2. Client-Side Sanitization & XSS Prevention
1. **React JSX Automatic Escaping**: All inputs (names, titles, bullet points, custom section markdown) are rendered through React JSX string interpolation, which automatically escapes HTML entities (`<`, `>`, `&`, `"`, `'`).
2. **Safe Image Data Handling**: Profile image uploads are processed via `FileReader.readAsDataURL` with file type validation, preventing malicious binary execution.
3. **Safe JSON Serialization**: Version management and template engine state use standard `JSON.parse` and `JSON.stringify` with schema validation fallbacks.

---

## 3. Data Isolation & Tenant Boundaries
1. **User Scoping**: Resume versions and active documents are scoped to the authenticated candidate session in `localStorage` and synchronized with the user's account ID.
2. **No Data Leakage to Scanners**: Quality scoring evaluates documents entirely in-browser (`qualityAssistant.ts`), sending zero candidate PII to external third-party analysis services during live editing.
3. **Opt-in ATS Lab Parsing**: Candidates explicitly initiate job match analysis via the ATS Lab, ensuring privacy and informed consent.
