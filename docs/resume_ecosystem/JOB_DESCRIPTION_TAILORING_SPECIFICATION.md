# JOB DESCRIPTION TAILORING SPECIFICATION
## Target Keyword Gap Analysis & Alignment Engine

---

## 1. Matching Algorithm

1. **Extraction**: User inputs Job Title and raw Job Description text.
2. **Taxonomy Tokenization**: The engine extracts required technical skills, cloud tools, frameworks, and domain competencies from the JD.
3. **Comparison**: Compares against `resumeData.skills` and bullet text.
4. **Classification**:
   - **Matched Keywords**: Rendered as green verified badges.
   - **Missing Target Keywords**: Rendered as actionable amber chips with a 1-click `[+ Add to Skills]` button that injects the skill into `resumeData.skills.technical` immediately.
5. **Score Impact**: Computes a dynamic JD Match Percentage (0-100%).
