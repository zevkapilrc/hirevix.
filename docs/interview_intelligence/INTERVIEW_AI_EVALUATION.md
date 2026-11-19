# Hirevix Interview Intelligence Platform — Objective AI Evaluation Engine

## 1. Principles of Evaluation

The Hirevix Interview Evaluation Engine adheres to strict scientific and ethical principles:

1. **Zero Hallucinated Metrics**: No random or fabricated scores. When a candidate has not completed sessions, the system reports an honest "Baseline Diagnostic Required" state.
2. **Zero Pseudoscientific Facial / Emotional Inference**: The system rejects emotion recognition, facial expression analysis, eye contact tracking, and phrenological voice stress inference. Only substantive technical assertions, problem-solving methodology, delivery structure, and communication clarity are evaluated.
3. **Transparent Evidence Matching**: Scores are directly explainable by concept coverage matrices (e.g. `covered_concepts` vs `missing_concepts`).

---

## 2. Multi-Dimensional Rubric Architecture

Candidate responses are graded across 4 core rubric criteria:

| Evaluation Criterion | Weight | What It Measures | Example Indicators |
| :--- | :--- | :--- | :--- |
| **Technical Correctness** | 35% | Factual accuracy of domain assertions, algorithms, protocols, and time-space complexities. | Explaining B-Tree left-prefix matching; exact OOM killer signal 137; correct hash map complement arithmetic. |
| **Conceptual Depth** | 25% | Nuance, edge failure mitigation, scalability boundaries, and architecture trade-offs. | Explaining cache stampede mitigation (mutex locking vs probabilistic early expiration); handling network partitions. |
| **Problem-Solving Relevance**| 20% | Direct adherence to the interview prompt without evasive padding. | Staying within prompt constraints; answering specific scale requirements (e.g., 500k QPS). |
| **Communication & Clarity** | 20% | Organization, structure, STAR framing for behavioral answers, and technical articulation. | Explicit separation into Situation, Task, Action, Result; structured headings or numbered steps. |

---

## 3. Mathematical Score Formulation

For a given answer $A$ against an expected concept set $C = \{c_1, c_2, \dots, c_n\}$:

$$S_{\text{correctness}} = 55 + 40 \times \frac{|C_{\text{covered}}|}{|C|}$$

$$S_{\text{depth}} = \min\left(95, \max\left(50, \text{WordCount}(A) \times 0.8\right)\right)$$

$$S_{\text{overall}} = 0.35 \times S_{\text{correctness}} + 0.25 \times S_{\text{depth}} + 0.20 \times S_{\text{relevance}} + 0.20 \times S_{\text{clarity}}$$

Qualitative tiering:
- **Strong Response**: $S_{\text{overall}} \ge 80$
- **Competent Response**: $65 \le S_{\text{overall}} < 80$
- **Needs Depth**: $S_{\text{overall}} < 65$

---

## 4. Contextual Follow-Up Generation

Following answer submission, the engine dynamically extracts candidate assertions and synthesizes a grounded follow-up challenge:
- **Technical Track**: `"How would your implementation prevent memory leaks or connection pool exhaustion under sudden 5x traffic spikes?"`
- **System Design Track**: `"If the primary Redis cache cluster suffers a split-brain network partition, how does your fallback mechanism avoid database thundering herds?"`
- **Behavioral Track**: `"If senior stakeholders questioned your incident recovery timeline, what specific metrics and telemetry did you present to justify the mitigation plan?"`
