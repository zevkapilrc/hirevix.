# Hirevix Socratic AI Learning Assistant Specification

## 1. Vision & Socratic Teaching Methodology

The Hirevix AI Learning Assistant is built to function as an on-demand **Socratic Technical Mentor**. Instead of simply handing out raw code or high-level textbook summaries, the assistant:
1. Explains foundational principles using concrete engineering analogies.
2. Breaks down complex algorithms line by line.
3. Tests learner comprehension through targeted check-for-understanding questions.
4. Identifies misconceptions and guides learners to correct their own mental models.

---

## 2. Supported Interaction Modes

The assistant supports three explicit interaction intents:

### Mode 1: Concept Explanation (`mode: "explain"`)
- **Intent**: Deepen understanding of an abstract architectural pattern or theoretical concept.
- **Output Structure**:
  - **High-Level Mental Model**: An intuitive analogy (e.g., comparing database indexes to library card catalogs).
  - **Core Mechanism**: How it actually works at the runtime or systems level.
  - **Engineering Trade-Offs**: When to use it vs. when to avoid it.
  - **Key Terminology**: Crisp definitions of essential jargon.

### Mode 2: Code Breakdown (`mode: "code_snippet"`)
- **Intent**: Explain unfamiliar syntax, optimize a snippet, or explain line-by-line mechanics.
- **Output Structure**:
  - **Syntax Walkthrough**: Line-by-line explanation of operations.
  - **Complexity Analysis**: Time complexity $O(n)$ and space complexity $O(1)$.
  - **Common Traps**: Edge cases, memory leaks, or race conditions to watch out for.
  - **Production Best Practice**: Idiomatic refactoring suggestion.

### Mode 3: Practice Question Generator (`mode: "practice_question"`)
- **Intent**: Test the learner's understanding of the currently viewed lesson topic.
- **Output Structure**:
  - **Scenario Prompt**: A realistic engineering scenario (e.g., debugging a connection pool exhaustion).
  - **Four Options (A, B, C, D)**: Multiple choice options.
  - **Correct Answer & Explanation**: Socratic reasoning explaining why the correct choice works and why distractors fail.

---

## 3. Backend Architecture & Resilient Fallback

The assistant endpoint is exposed at:
`POST /api/v1/learning/ai-assistant`

### Request Payload
```json
{
  "course_id": "course-python-101",
  "lesson_id": "les-py-02",
  "topic": "Python Generators and Memory Efficiency",
  "mode": "explain",
  "user_query": "Why should I use a generator instead of returning a full list?"
}
```

### Response Payload
```json
{
  "topic": "Python Generators and Memory Efficiency",
  "mode": "explain",
  "response": "A generator produces items lazily one at a time using `yield` rather than allocating the entire sequence in memory...",
  "recommended_follow_ups": [
    "How does the itertools module leverage generators?",
    "What is the difference between yield and yield from?"
  ],
  "related_lessons": [
    "les-py-03: Advanced Iterators and Comprehensions"
  ]
}
```

### Deterministic Fallback Engine
When external LLM providers (e.g., Gemini or OpenAI) encounter network delays, rate limits, or quota exhaustion, `resolve_ai_learning_assistant()` in `catalog_service.py` automatically falls back to deterministic expert-curated responses mapped across all 8 canonical domains. This guarantees the learner is never blocked by external service outages.
