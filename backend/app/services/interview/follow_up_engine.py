"""
Hirevix Adaptive Follow-Up Engine V1.0

Generates intelligent follow-up questions when the candidate's answer
requires deeper probing. A follow-up should feel like a real interviewer
drilling into weak spots, testing depth, or validating claims.

Trigger Conditions:
- incorrect_answer
- partially_correct_answer
- shallow_answer
- contradiction
- unsupported_claim
- missing_reasoning
- unclear_explanation
- high_confidence_low_accuracy
- strong_answer_requiring_depth
- project_claim_requires_verification

Follow-Up Types:
- clarification, why, how, tradeoff, example, failure_case,
  optimization, architecture, real_world_scenario, counter_question

Max follow-ups per topic: configurable (default 4)
"""

import logging
from typing import Dict, List, Any, Optional

from ...services.ai_core import ai_core_gateway
from ...services.ai_core.types import AIRequest, OperatingMode

logger = logging.getLogger("follow_up_engine")


# ── Follow-Up Type Templates ──
FOLLOW_UP_TEMPLATES = {
    "clarification": "Could you clarify what you mean by '{key_point}'?",
    "why": "Why did you choose {key_point} over the alternatives?",
    "how": "How exactly would you implement {key_point} in practice?",
    "tradeoff": "What are the tradeoffs of {key_point} vs other approaches?",
    "example": "Can you give a specific real-world example of {key_point}?",
    "failure_case": "What would happen if {key_point} failed? How would you handle it?",
    "optimization": "How would you optimize {key_point} for 10x scale?",
    "architecture": "Walk me through the architecture behind {key_point}.",
    "real_world_scenario": "In a production environment, how would {key_point} work differently?",
    "counter_question": "Some engineers argue against {key_point}. What would you say to them?",
}


class FollowUpEngine:
    """
    Determines when a follow-up question is needed and generates
    contextual, adaptive follow-ups using AI or deterministic templates.
    """

    def __init__(self, max_follow_ups_per_topic: int = 4):
        self.max_follow_ups_per_topic = max_follow_ups_per_topic

    def should_follow_up(
        self,
        evaluation: Dict[str, Any],
        answer_text: str,
        question_type: str = "technical",
    ) -> Dict[str, Any]:
        """
        Analyze an evaluation to determine if a follow-up is needed.

        Returns:
        {
            "follow_up_required": bool,
            "trigger": str,
            "follow_up_type": str,
            "priority": str,  # "high", "medium", "low"
        }
        """
        overall_score = evaluation.get("overall_score") or evaluation.get("overallScore", 70)
        missing_concepts = evaluation.get("missing_concepts") or evaluation.get("missingConcepts", [])
        incorrect_claims = evaluation.get("incorrect_claims") or evaluation.get("incorrectClaims", [])
        strengths = evaluation.get("strengths", [])
        weaknesses = evaluation.get("weaknesses") or evaluation.get("improvements", [])
        confidence = evaluation.get("confidence", 0.85)

        word_count = len(answer_text.strip().split()) if answer_text else 0

        # ── Trigger Analysis ──

        # 1. Incorrect answer — high priority
        if incorrect_claims and len(incorrect_claims) > 0:
            return {
                "follow_up_required": True,
                "trigger": "incorrect_answer",
                "follow_up_type": "clarification",
                "priority": "high",
                "context": f"Incorrect claim detected: {incorrect_claims[0] if isinstance(incorrect_claims[0], str) else incorrect_claims[0].get('claim', '')}",
            }

        # 2. Very low score — diagnostic needed
        if overall_score < 40:
            return {
                "follow_up_required": True,
                "trigger": "partially_correct_answer",
                "follow_up_type": "why",
                "priority": "high",
                "context": "Score below threshold — reasoning verification needed",
            }

        # 3. Shallow answer (very short)
        if word_count < 20 and overall_score < 75:
            return {
                "follow_up_required": True,
                "trigger": "shallow_answer",
                "follow_up_type": "how",
                "priority": "medium",
                "context": "Answer lacks depth — implementation details needed",
            }

        # 4. Missing critical concepts
        if len(missing_concepts) >= 2:
            return {
                "follow_up_required": True,
                "trigger": "missing_reasoning",
                "follow_up_type": "example",
                "priority": "medium",
                "context": f"Missing concepts: {', '.join(missing_concepts[:3])}",
            }

        # 5. High confidence but low accuracy
        if confidence > 0.85 and overall_score < 55:
            return {
                "follow_up_required": True,
                "trigger": "high_confidence_low_accuracy",
                "follow_up_type": "counter_question",
                "priority": "high",
                "context": "High confidence evaluation but low accuracy — depth test needed",
            }

        # 6. Strong answer — explore further (good sign)
        if overall_score >= 85 and word_count >= 50:
            return {
                "follow_up_required": True,
                "trigger": "strong_answer_requiring_depth",
                "follow_up_type": "tradeoff",
                "priority": "low",
                "context": "Strong answer — exploring advanced tradeoffs",
            }

        # 7. Medium score with some weaknesses
        if 55 <= overall_score < 75 and len(weaknesses) >= 1:
            return {
                "follow_up_required": True,
                "trigger": "partially_correct_answer",
                "follow_up_type": "optimization",
                "priority": "medium",
                "context": f"Improvement areas: {weaknesses[0] if isinstance(weaknesses[0], str) else 'see feedback'}",
            }

        # No follow-up needed
        return {
            "follow_up_required": False,
            "trigger": None,
            "follow_up_type": None,
            "priority": None,
        }

    async def generate_follow_up(
        self,
        original_question: str,
        candidate_answer: str,
        evaluation: Dict[str, Any],
        trigger: str,
        follow_up_type: str,
        topic_follow_up_count: int = 0,
        question_type: str = "technical",
    ) -> Dict[str, Any]:
        """
        Generate a contextual follow-up question.

        Returns:
        {
            "follow_up_question": str,
            "follow_up_type": str,
            "trigger": str,
            "why_asking": str,
        }
        """
        # Check max follow-ups
        if topic_follow_up_count >= self.max_follow_ups_per_topic:
            return {
                "follow_up_question": None,
                "follow_up_type": None,
                "trigger": "max_reached",
                "why_asking": f"Maximum {self.max_follow_ups_per_topic} follow-ups reached for this topic",
            }

        # Try AI-generated follow-up
        ai_result = await self._generate_ai_follow_up(
            original_question, candidate_answer, evaluation,
            trigger, follow_up_type, question_type,
        )
        if ai_result:
            return ai_result

        # Fallback: template-based follow-up
        return self._generate_template_follow_up(
            original_question, candidate_answer, evaluation,
            trigger, follow_up_type,
        )

    async def _generate_ai_follow_up(
        self,
        original_question: str,
        candidate_answer: str,
        evaluation: Dict[str, Any],
        trigger: str,
        follow_up_type: str,
        question_type: str,
    ) -> Optional[Dict[str, Any]]:
        """Generate follow-up using AI Gateway."""
        missing = evaluation.get("missing_concepts") or evaluation.get("missingConcepts", [])
        weaknesses = evaluation.get("weaknesses") or evaluation.get("improvements", [])
        score = evaluation.get("overall_score") or evaluation.get("overallScore", 70)

        prompt = f"""You are an expert interviewer conducting a {question_type} interview.

ORIGINAL QUESTION:
{original_question}

CANDIDATE'S ANSWER:
"{candidate_answer}"

EVALUATION SUMMARY:
- Score: {score}/100
- Missing concepts: {', '.join(missing[:3]) if missing else 'None'}
- Weaknesses: {', '.join(weaknesses[:2]) if weaknesses else 'None'}

TRIGGER: {trigger}
FOLLOW-UP TYPE: {follow_up_type}

Generate ONE targeted follow-up question that:
1. References the candidate's specific answer (not generic)
2. Probes the {trigger} specifically
3. Is professional and constructive
4. Tests depth without being adversarial

Return ONLY valid JSON:
{{
  "follow_up_question": "Your specific follow-up question here",
  "why_asking": "Brief explanation of why this follow-up is important"
}}"""

        try:
            ai_resp = await ai_core_gateway.execute(
                AIRequest(
                    task_id="interview_follow_up",
                    prompt=prompt,
                    system_instruction="You are an expert technical interviewer. Generate focused, specific follow-up questions.",
                    mode=OperatingMode.FAST,
                    expect_json=True,
                )
            )
            result = ai_resp.data if ai_resp.success else None
            if result and isinstance(result, dict) and result.get("follow_up_question"):
                return {
                    "follow_up_question": result["follow_up_question"],
                    "follow_up_type": follow_up_type,
                    "trigger": trigger,
                    "why_asking": result.get("why_asking", f"Follow-up for {trigger}"),
                }
        except Exception as e:
            logger.warning(f"[FollowUp AI] Generation error: {e}")

        return None

    def _generate_template_follow_up(
        self,
        original_question: str,
        candidate_answer: str,
        evaluation: Dict[str, Any],
        trigger: str,
        follow_up_type: str,
    ) -> Dict[str, Any]:
        """Generate deterministic template-based follow-up."""
        missing = evaluation.get("missing_concepts") or evaluation.get("missingConcepts", [])

        # Extract a key point from the context
        if missing:
            key_point = missing[0]
        elif candidate_answer and len(candidate_answer) > 20:
            # Extract a phrase from the answer
            words = candidate_answer.split()
            key_point = " ".join(words[3:7]) if len(words) > 7 else " ".join(words[:4])
        else:
            key_point = "your approach"

        template = FOLLOW_UP_TEMPLATES.get(follow_up_type, FOLLOW_UP_TEMPLATES["clarification"])
        question = template.format(key_point=key_point)

        # Make it more specific based on trigger
        why_map = {
            "incorrect_answer": "Your answer contains a technical inaccuracy that needs clarification.",
            "partially_correct_answer": "Your answer partially addresses the question but misses key aspects.",
            "shallow_answer": "Your answer needs more depth and implementation detail.",
            "missing_reasoning": f"Your answer didn't cover: {', '.join(missing[:2])}.",
            "high_confidence_low_accuracy": "Let's verify the technical foundation of your approach.",
            "strong_answer_requiring_depth": "Excellent answer — let's explore the advanced tradeoffs.",
            "contradiction": "There seems to be a contradiction in your reasoning.",
            "unsupported_claim": "Can you provide evidence or an example for your claim?",
        }

        return {
            "follow_up_question": question,
            "follow_up_type": follow_up_type,
            "trigger": trigger,
            "why_asking": why_map.get(trigger, f"Follow-up to explore {follow_up_type}"),
        }


# ── Singleton ──
follow_up_engine = FollowUpEngine(max_follow_ups_per_topic=4)
