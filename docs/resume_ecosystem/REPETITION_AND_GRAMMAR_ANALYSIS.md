# REPETITION AND GRAMMAR ANALYSIS
## Vocabulary Breadth & Action Verb Diversity

---

## 1. Repetition Detection Algorithm

The Repetition Engine scans the first token of every bullet point across all experience and project entries:
1. Tokenize opening word and normalize to lowercase lemma.
2. Count frequency across the document.
3. If `frequency >= 3` for verbs with length > 3:
   - Flag as "Overused Action Verb".
   - Recommend 4-5 contextual synonyms tailored to the candidate's seniority.
   - Display exact occurrences with context snippets.

---

## 2. Curated Action Verb Taxonomy

| Overused Verb | Senior Replacement Synonyms |
| :--- | :--- |
| **Managed** | Orchestrated, Directed, Guided, Steered, Supervised |
| **Developed** | Architected, Engineered, Implemented, Constructed, Devised |
| **Led** | Spearheaded, Championed, Piloted, Galvanized, Steered |
| **Built** | Assembled, Established, Authored, Formulated, Deployed |
| **Worked on** | Co-designed, Delivered, Revamped, Modernized, Refactored |
| **Responsible for**| Accountable for, Executed, Owned end-to-end, Spearheaded |
| **Helped** | Partnered with, Accelerated, Contributed to, Supported |
