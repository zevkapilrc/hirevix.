"""
Career Signals Engine — Extracts resume-derived career signals from evidence.
Identifies orientations (analytical, creative, leadership, etc.) from actual resume content.
These are NOT psychological assessments — they are evidence-based career signals.
"""

import re
from typing import Dict, List, Any


# Career signal definitions with indicator words/phrases
CAREER_SIGNAL_DEFINITIONS = {
    "Analytical Orientation": {
        "indicators": [
            "analysis", "analytical", "data", "research", "statistics", "metrics",
            "insights", "evaluated", "quantitative", "forecasting", "modeled",
            "interpreted", "sql", "excel", "dashboard", "reporting", "pattern",
            "assessed", "measured", "investigated", "diagnosed", "hypothesis",
        ],
        "description": "Strong evidence of analytical thinking and data-driven approach",
        "associated_domains": ["Data & Analytics", "Finance", "Research", "Business Intelligence"],
    },
    "Technical Orientation": {
        "indicators": [
            "programming", "developed", "implemented", "coded", "software",
            "api", "database", "system", "architecture", "algorithm",
            "debugging", "deployment", "backend", "frontend", "framework",
            "python", "java", "javascript", "engineering", "technical",
        ],
        "description": "Strong technical/engineering skills and hands-on development experience",
        "associated_domains": ["Software & Technology", "Engineering", "IT", "Data Science"],
    },
    "Creative Orientation": {
        "indicators": [
            "design", "creative", "visual", "aesthetic", "branding",
            "illustration", "photography", "video", "animation", "ui/ux",
            "artistic", "conceptualized", "prototype", "wireframe",
            "portfolio", "graphic", "motion", "typography", "color",
        ],
        "description": "Strong creative and design-thinking abilities",
        "associated_domains": ["Design", "Media", "Marketing", "Brand", "Creative Arts"],
    },
    "Communication Strength": {
        "indicators": [
            "communication", "presentation", "public speaking", "writing",
            "content", "published", "authored", "blogging", "social media",
            "marketing", "pr", "public relations", "copywriting",
            "editorial", "journalism", "broadcasting", "storytelling",
        ],
        "description": "Strong verbal and written communication capabilities",
        "associated_domains": ["Communications", "Marketing", "Media", "PR", "Content"],
    },
    "Leadership Experience": {
        "indicators": [
            "led", "lead", "managed", "director", "head", "captain",
            "president", "chairperson", "coordinator", "supervised",
            "mentored", "founded", "initiative", "spearheaded",
            "team lead", "chief", "officer", "organized",
        ],
        "description": "Demonstrated leadership and team management abilities",
        "associated_domains": ["Management", "Operations", "Strategy", "Consulting"],
    },
    "Research Orientation": {
        "indicators": [
            "research", "published", "paper", "thesis", "dissertation",
            "journal", "conference", "literature review", "methodology",
            "experiment", "findings", "hypothesis", "peer-reviewed",
            "citation", "academic", "scholar", "survey", "study",
        ],
        "description": "Strong research methodology and academic investigation skills",
        "associated_domains": ["Research", "Academia", "R&D", "Policy", "Pharmaceutical"],
    },
    "Business Orientation": {
        "indicators": [
            "business", "revenue", "profit", "strategy", "market",
            "sales", "growth", "roi", "stakeholder", "client",
            "customer", "account", "partnership", "vendor",
            "budget", "cost", "pricing", "forecast", "pipeline",
        ],
        "description": "Business acumen with focus on growth, revenue, and strategy",
        "associated_domains": ["Business Development", "Sales", "Finance", "Consulting", "Marketing"],
    },
    "Customer-Facing Experience": {
        "indicators": [
            "customer", "client", "support", "service", "relationship",
            "account management", "customer success", "helpdesk",
            "resolution", "satisfaction", "retention", "engagement",
            "user experience", "feedback", "onboarding",
        ],
        "description": "Experience in customer-facing roles with relationship management",
        "associated_domains": ["Customer Success", "Sales", "Account Management", "Support"],
    },
    "Domain Specialization": {
        "indicators": [
            "specialized", "expert", "certification", "certified",
            "industry", "domain", "years of experience", "advanced",
            "senior", "specialist", "consultant", "professional",
        ],
        "description": "Deep expertise in a specific domain or industry",
        "associated_domains": ["Consulting", "Specialist Roles", "Industry-Specific"],
    },
    "Management Potential": {
        "indicators": [
            "managed", "team", "cross-functional", "budget", "operations",
            "strategic", "planning", "execution", "performance",
            "kpi", "okr", "process", "workflow", "resource allocation",
            "hiring", "recruitment", "training", "development",
        ],
        "description": "Skills indicative of management and organizational capabilities",
        "associated_domains": ["Operations", "HR", "Project Management", "General Management"],
    },
    "Entrepreneurial Spirit": {
        "indicators": [
            "founded", "startup", "entrepreneur", "built from scratch",
            "co-founder", "freelance", "self-employed", "business owner",
            "launched", "bootstrap", "mvp", "venture",
        ],
        "description": "Evidence of entrepreneurial initiative and startup experience",
        "associated_domains": ["Entrepreneurship", "Startup", "Product", "Business Development"],
    },
    "Social Impact Orientation": {
        "indicators": [
            "volunteer", "ngo", "non-profit", "community", "social",
            "impact", "sustainability", "environment", "csr",
            "charity", "humanitarian", "public policy", "governance",
        ],
        "description": "Commitment to social impact and community service",
        "associated_domains": ["NGO", "Social Enterprise", "Public Policy", "CSR", "Education"],
    },
}


class CareerSignalsEngine:
    """Extracts evidence-based career signals from resume text."""

    def analyze(self, text: str) -> Dict[str, Any]:
        """
        Identify career signals from resume text.
        Returns signals with confidence, evidence, and associated domains.
        """
        text_lower = text.lower()
        signals: List[Dict[str, Any]] = []

        for signal_name, config in CAREER_SIGNAL_DEFINITIONS.items():
            matched = []
            for indicator in config["indicators"]:
                if indicator in text_lower:
                    matched.append(indicator)

            if len(matched) >= 2:  # Require at least 2 indicators for a valid signal
                strength = len(matched)
                if strength >= 5:
                    level = "Strong"
                    confidence = min(95, 70 + strength * 3)
                elif strength >= 3:
                    level = "Moderate"
                    confidence = min(85, 55 + strength * 5)
                else:
                    level = "Emerging"
                    confidence = min(70, 40 + strength * 10)

                signals.append({
                    "signal": signal_name,
                    "level": level,
                    "confidence": confidence,
                    "evidence_count": strength,
                    "evidence": matched[:6],
                    "description": config["description"],
                    "associated_domains": config["associated_domains"],
                })

        # Sort by confidence descending
        signals.sort(key=lambda x: x["confidence"], reverse=True)

        # Derive primary orientation (top 3 signals)
        primary_signals = signals[:3]
        primary_orientation = [s["signal"] for s in primary_signals]

        # Aggregate all associated domains from top signals
        domain_scores: Dict[str, int] = {}
        for signal in signals:
            for domain in signal["associated_domains"]:
                weight = 3 if signal["level"] == "Strong" else 2 if signal["level"] == "Moderate" else 1
                domain_scores[domain] = domain_scores.get(domain, 0) + weight

        top_domains = sorted(domain_scores.items(), key=lambda x: x[1], reverse=True)[:6]

        return {
            "signals": signals,
            "total_signals": len(signals),
            "primary_orientation": primary_orientation,
            "top_domains": [{"domain": d, "strength": s} for d, s in top_domains],
            "signal_summary": self._generate_summary(signals),
        }

    def _generate_summary(self, signals: List[Dict]) -> str:
        """Generate a human-readable signal summary."""
        if not signals:
            return "Not enough resume evidence to identify clear career signals."

        strong = [s["signal"] for s in signals if s["level"] == "Strong"]
        moderate = [s["signal"] for s in signals if s["level"] == "Moderate"]

        parts = []
        if strong:
            parts.append(f"Strong signals in: {', '.join(strong)}")
        if moderate:
            parts.append(f"Moderate signals in: {', '.join(moderate)}")

        return ". ".join(parts) + "." if parts else "Career signals detected from resume evidence."


career_signals_engine = CareerSignalsEngine()
