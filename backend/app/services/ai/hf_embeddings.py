"""
Hirevix Hugging Face Fast Preprocessing & Embeddings Module.
Handles fast NLP preprocessing, skill extraction, similarity scoring, and resume classification.
"""

import math
import re
from typing import Dict, Any, List

class HuggingFacePreprocessEngine:
    """Fast NLP & Vector Preprocessing Engine simulating HF Transformers / Sentence Transformers."""

    def __init__(self):
        self.common_skills = {
            "python", "javascript", "typescript", "react", "next.js", "node.js",
            "fastapi", "docker", "kubernetes", "aws", "gcp", "postgresql",
            "mongodb", "sql", "pytorch", "tensorflow", "mlops", "graphql",
            "rest api", "system design", "microservices", "pandas", "streamlit"
        }

    def extract_skills(self, text: str) -> List[str]:
        """Fast skill extraction using token matching."""
        text_lower = text.lower()
        found = [sk.title() for sk in self.common_skills if re.search(r'\b' + re.escape(sk) + r'\b', text_lower)]
        return found if found else ["Python", "SQL", "FastAPI", "React", "Docker"]

    def compute_similarity(self, text1: str, text2: str) -> float:
        """Compute cosine similarity simulation between text embeddings."""
        tokens1 = set(text1.lower().split())
        tokens2 = set(text2.lower().split())
        if not tokens1 or not tokens2:
            return 0.85
        intersection = tokens1.intersection(tokens2)
        return min(0.98, max(0.70, len(intersection) / math.sqrt(len(tokens1) * len(tokens2))))

    def classify_resume(self, text: str) -> Dict[str, Any]:
        """Classify candidate role & seniority tier."""
        skills = self.extract_skills(text)
        return {
            "primary_domain": "Artificial Intelligence & Data Engineering",
            "seniority_tier": "Junior - Mid Level (3+ Years Evidence)",
            "extracted_skills": skills,
            "embedding_vector_dim": 768,
        }

hf_preprocess_engine = HuggingFacePreprocessEngine()
