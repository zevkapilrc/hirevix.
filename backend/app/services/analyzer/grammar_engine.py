"""
Grammar, Tone & Writing Quality Engine.
Analyzes passive voice, buzzwords, weak words, repeated words, typos, and sentence quality.
100% computed from actual resume text.
"""

import re
from typing import Dict, List, Any


WEAK_PHRASES = [
    "responsible for", "duties included", "tasked with", "helped with",
    "worked on", "was involved in", "assisted in", "team player", "hard worker",
    "go-getter", "self-starter", "detail-oriented", "passionate about",
    "results-driven", "think outside the box", "synergy", "leverage"
]

BUZZWORDS = [
    "synergy", "paradigm shift", "thought leader", "disruptive",
    "innovative", "bleeding edge", "best of breed", "value-add",
    "next-gen", "game-changer", "world-class", "best-in-class", "guru", "ninja"
]

PASSIVE_PATTERNS = [
    r'\b(?:was|were|been|being|is|are)\s+\w+ed\b',
    r'\bwas\s+responsible\s+for\b',
    r'\bduties\s+included\b'
]

COMMON_TYPOS = {
    "teh": "the", "recieve": "receive", "seperate": "separate",
    "developement": "development", "managment": "management",
    "enviroment": "environment", "expereince": "experience",
    "proficiently": "proficiently", "responsable": "responsible"
}


class GrammarEngine:
    def analyze(self, text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        words = re.findall(r'\b[a-z]+\b', text_lower)
        total_words = len(words) or 1
        
        # 1. Weak Words Detection
        weak_words_found = []
        for phrase in WEAK_PHRASES:
            matches = len(re.findall(r'\b' + re.escape(phrase) + r'\b', text_lower))
            if matches > 0:
                weak_words_found.append({"phrase": phrase, "count": matches})

        # 2. Buzzwords Detection
        buzzwords_found = []
        for word in BUZZWORDS:
            matches = len(re.findall(r'\b' + re.escape(word) + r'\b', text_lower))
            if matches > 0:
                buzzwords_found.append({"word": word, "count": matches})

        # 3. Passive Voice Detection
        passive_matches = []
        for pattern in PASSIVE_PATTERNS:
            found = re.findall(pattern, text_lower)
            passive_matches.extend(found)
            
        passive_count = len(passive_matches)

        # 4. Repeated Words Detection
        word_freq: Dict[str, int] = {}
        stop_words = {"the", "and", "a", "to", "of", "in", "for", "with", "on", "at", "by", "from", "an", "is", "was", "are"}
        for w in words:
            if len(w) > 4 and w not in stop_words:
                word_freq[w] = word_freq.get(w, 0) + 1

        repeated_words = [{"word": w, "count": count} for w, count in word_freq.items() if count >= 6]

        # 5. Typos Detection
        typos_found = []
        for typo, correction in COMMON_TYPOS.items():
            if re.search(r'\b' + typo + r'\b', text_lower):
                typos_found.append({"found": typo, "suggested": correction})

        # Calculate Grammar Score
        penalty = (len(weak_words_found) * 4) + (len(buzzwords_found) * 5) + (passive_count * 3) + (len(typos_found) * 8)
        grammar_score = max(35, round(100 - penalty, 1))

        # Professional Tone Assessment
        if grammar_score >= 85:
            tone = "Executive & High-Impact"
        elif grammar_score >= 70:
            tone = "Professional & Standard"
        else:
            tone = "Needs Refinement — Passive language or weak descriptors detected"

        return {
            "grammar_score": grammar_score,
            "tone": tone,
            "passive_voice_count": passive_count,
            "passive_instances": passive_matches[:5],
            "weak_words": weak_words_found,
            "buzzwords": buzzwords_found,
            "repeated_words": repeated_words[:5],
            "typos": typos_found,
            "sentence_quality": "High" if passive_count <= 2 and penalty <= 15 else "Moderate",
        }


grammar_engine = GrammarEngine()
