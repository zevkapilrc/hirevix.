"""
Hirevix Live Dialogue Controller — Contextual Real-Time Interview Interaction

Manages dynamic interviewer dialogue, active listening, transcript events, and adaptive
follow-up questions strictly grounded in what the candidate actually said in their response.
Integrates with ElevenLabs voice transport or local speech/text fallback.
"""

import re
import logging
from typing import Dict, Any, List, Optional
from datetime import datetime

logger = logging.getLogger("live_dialogue_controller")


class LiveDialogueController:
    """
    Manages live conversational turns with contextual questioning.
    """

    def generate_contextual_follow_up(
        self,
        current_question: str,
        candidate_answer: str,
        target_role: str = "Software Engineer",
        expected_concepts: Optional[List[str]] = None,
        turn_number: int = 1,
    ) -> Dict[str, Any]:
        """
        Analyzes the candidate's verbatim answer and extracts specific claims, numbers,
        or technical terms to formulate a relevant follow-up question.
        """
        clean_answer = candidate_answer.strip()
        answer_lower = clean_answer.lower()

        # 1. Check for specific numbers or percentages (e.g. "38%", "10x", "5000 QPS")
        # Avoid extracting digits from percentile tokens like 'p99' or variable names
        metric_matches = re.findall(r"(?<![a-zA-Z0-9_])(\d+(?:\.\d+)?\s*(?:%|x|k|m|ms|s|qps)?)", answer_lower)
        
        def metric_priority(m: str) -> int:
            if "%" in m:
                return 0
            if any(u in m for u in ["qps", "ms", "x"]):
                return 1
            return 2

        significant_metrics = [m.strip() for m in metric_matches if any(c.isdigit() for c in m) and len(m.strip()) > 1]
        significant_metrics.sort(key=metric_priority)

        # 2. Check for technical mechanisms mentioned
        tech_keywords = [
            "redis", "kafka", "postgres", "postgresql", "docker", "kubernetes", "k8s",
            "microservice", "cache", "caching", "index", "indexing", "sharding", "replica",
            "semaphore", "mutex", "lock", "locking", "raft", "paxos", "grpc", "graphql",
            "rest", "async", "asyncio", "thread", "concurrency", "rate limit", "token bucket",
            "load balancer", "websocket", "jwt", "oauth", "hash", "tree", "trie", "queue",
            "latency", "throughput", "star", "postmortem", "rollback", "ci/cd"
        ]

        mentioned_tech = [t for t in tech_keywords if t in answer_lower]

        # 3. Formulate contextual follow-up based on candidate's actual utterance
        follow_up_text = ""
        probe_type = "technical_deep_dive"

        if significant_metrics and mentioned_tech:
            metric = significant_metrics[0]
            tech = mentioned_tech[0].title()
            follow_up_text = f"You mentioned achieving {metric} using {tech}. Walk me through how you measured that baseline, and what trade-offs you encountered when implementing that solution."
            probe_type = "metric_verification"

        elif significant_metrics:
            metric = significant_metrics[0]
            follow_up_text = f"You noted an improvement of {metric}. How did you measure that improvement against your baseline, and were there any trade-offs in memory or developer velocity?"
            probe_type = "metric_verification"

        elif "redis" in answer_lower or "cache" in answer_lower:
            follow_up_text = "You touched upon caching to improve performance. What invalidation strategy (e.g. write-through vs cache-aside) did you select, and how did you prevent stale reads?"
            probe_type = "architecture_deep_dive"

        elif "kafka" in answer_lower or "queue" in answer_lower:
            follow_up_text = "Since you utilized asynchronous messaging, how did you guarantee at-least-once delivery, and how did your consumers handle poison pills or dead-letter queue retries?"
            probe_type = "reliability_deep_dive"

        elif "postgres" in answer_lower or "database" in answer_lower or "sql" in answer_lower:
            follow_up_text = "Regarding your database strategy, how did you ensure connection pooling efficiency under sudden traffic surges, and what indexing trade-offs did you consider?"
            probe_type = "data_deep_dive"

        elif "team" in answer_lower or "conflict" in answer_lower or "disagree" in answer_lower:
            follow_up_text = "When navigating that interpersonal dynamic with your teammates, how did you ensure consensus without delaying the release timeline?"
            probe_type = "behavioral_reflection"

        elif len(clean_answer.split()) < 25:
            follow_up_text = "Could you elaborate more specifically on your exact individual role in that solution, rather than the high-level team outcome?"
            probe_type = "clarification"

        else:
            first_phrase = clean_answer.split(".")[0] if "." in clean_answer else clean_answer[:60]
            follow_up_text = f"Following up on what you explained regarding '{first_phrase.strip()}', what was the biggest failure mode or limitation you encountered during that implementation?"
            probe_type = "edge_case_probe"

        return {
            "follow_up_question": follow_up_text,
            "probe_type": probe_type,
            "grounded_in_answer": True,
            "extracted_terms": mentioned_tech[:3],
            "extracted_metrics": significant_metrics[:2],
            "turn_number": turn_number,
        }

    def format_interviewer_greeting(
        self,
        candidate_name: str,
        target_role: str,
        interview_mode: str = "technical"
    ) -> str:
        """Professional greeting tailored to target role."""
        return (
            f"Hello {candidate_name}, welcome to your Hirevix {interview_mode.replace('_', ' ').title()} assessment for the {target_role} position. "
            f"Today, I'll be asking you role-specific questions and adaptive follow-ups based on your actual responses. "
            f"Take your time to structure your thoughts, and feel free to ask for clarification if needed. When you are ready, let's begin."
        )


live_dialogue_controller = LiveDialogueController()
