"""
Transferable Skills Engine — Identifies cross-domain transferable skills from resume evidence.
Maps skills to multiple career paths, critical for non-engineering and career-switcher candidates.
"""

import re
from typing import Dict, List, Any


# Transferable skill definitions with role mappings
TRANSFERABLE_SKILL_DEFINITIONS = {
    # Analytical & Data
    "Analytical Thinking": {
        "indicators": ["analysis", "analytical", "analyze", "evaluated", "assessed", "interpreted", "investigated", "diagnosed"],
        "maps_to_roles": ["Business Analyst", "Data Analyst", "Research Analyst", "Financial Analyst", "Operations Analyst", "Quality Analyst"],
    },
    "Data Handling": {
        "indicators": ["data", "database", "records", "spreadsheet", "excel", "data entry", "data management", "data collection"],
        "maps_to_roles": ["Data Analyst", "MIS Analyst", "Business Analyst", "Database Administrator", "Research Analyst"],
    },
    "Quantitative Skills": {
        "indicators": ["statistics", "statistical", "quantitative", "numerical", "mathematics", "calculations", "metrics", "forecasting", "regression"],
        "maps_to_roles": ["Data Analyst", "Financial Analyst", "Actuary", "Research Analyst", "Statistician", "Risk Analyst"],
    },
    # Communication & Writing
    "Written Communication": {
        "indicators": ["writing", "written", "authored", "drafted", "documented", "report", "reporting", "content", "copywriting", "blogging"],
        "maps_to_roles": ["Content Writer", "Technical Writer", "Communications Specialist", "Marketing Manager", "PR Specialist", "Journalist"],
    },
    "Verbal Communication": {
        "indicators": ["presentation", "presented", "communicated", "public speaking", "facilitated", "conducted training", "seminar", "workshop"],
        "maps_to_roles": ["Sales Executive", "Business Development", "Trainer", "HR Manager", "Marketing Manager", "Consultant"],
    },
    "Client Interaction": {
        "indicators": ["client", "customer", "stakeholder", "client-facing", "customer service", "customer success", "relationship management", "account management"],
        "maps_to_roles": ["Account Manager", "Customer Success Manager", "Sales Executive", "Business Development", "Consultant", "Relationship Manager"],
    },
    # Organization & Management
    "Project Management": {
        "indicators": ["managed", "coordinated", "organized", "planned", "project management", "timeline", "deadline", "milestone", "deliverable", "execution"],
        "maps_to_roles": ["Project Manager", "Program Manager", "Operations Manager", "Product Manager", "Team Lead", "Scrum Master"],
    },
    "Leadership": {
        "indicators": ["led", "lead", "headed", "supervised", "mentored", "coached", "directed", "team lead", "captain", "president", "chairperson"],
        "maps_to_roles": ["Team Lead", "Manager", "Director", "Department Head", "Supervisor", "Chief of Staff"],
    },
    "Team Collaboration": {
        "indicators": ["team", "collaborated", "cross-functional", "teamwork", "worked with", "partnered", "collective", "group project"],
        "maps_to_roles": ["Project Manager", "Operations Manager", "HR Manager", "Product Manager", "Consultant"],
    },
    # Business & Strategic
    "Business Acumen": {
        "indicators": ["business", "strategy", "strategic", "revenue", "profit", "cost reduction", "market", "competitive", "roi", "business plan"],
        "maps_to_roles": ["Business Analyst", "Management Consultant", "Business Development Manager", "Strategy Analyst", "Product Manager"],
    },
    "Financial Literacy": {
        "indicators": ["financial", "budget", "budgeting", "accounting", "finance", "cost", "revenue", "profit", "billing", "invoicing", "taxation"],
        "maps_to_roles": ["Financial Analyst", "Accountant", "Finance Manager", "Audit Associate", "Tax Consultant", "Banking Operations"],
    },
    "Process Improvement": {
        "indicators": ["improved", "optimized", "streamlined", "automated", "efficiency", "process improvement", "reduced time", "standardized"],
        "maps_to_roles": ["Operations Analyst", "Process Engineer", "Quality Analyst", "Business Analyst", "Management Consultant"],
    },
    # Technical & Digital
    "Digital Literacy": {
        "indicators": ["excel", "powerpoint", "word", "google sheets", "google docs", "ms office", "microsoft office", "computer", "software"],
        "maps_to_roles": ["Administrative Assistant", "MIS Analyst", "Data Entry Specialist", "Executive Assistant", "Operations Coordinator"],
    },
    "Research Skills": {
        "indicators": ["research", "researched", "survey", "literature review", "case study", "thesis", "dissertation", "methodology", "findings", "published"],
        "maps_to_roles": ["Research Analyst", "Market Research Analyst", "Academic Researcher", "Policy Analyst", "UX Researcher", "Consultant"],
    },
    "Problem Solving": {
        "indicators": ["solved", "resolved", "troubleshoot", "debugged", "diagnosed", "fixed", "addressed", "tackled", "overcame", "root cause"],
        "maps_to_roles": ["Business Analyst", "Consultant", "Quality Analyst", "Operations Manager", "Product Manager", "Support Engineer"],
    },
    # Creative & Design
    "Creative Thinking": {
        "indicators": ["creative", "designed", "conceptualized", "ideation", "innovation", "brainstormed", "visual", "aesthetic", "artistic"],
        "maps_to_roles": ["Graphic Designer", "UX Designer", "Creative Director", "Content Strategist", "Marketing Manager", "Brand Manager"],
    },
    "Attention to Detail": {
        "indicators": ["detail-oriented", "meticulous", "thorough", "precise", "accuracy", "quality check", "proofread", "reviewed", "validated"],
        "maps_to_roles": ["Quality Analyst", "Editor", "Auditor", "Compliance Officer", "Testing Engineer", "Data Analyst"],
    },
    # Domain-crossing
    "Teaching & Training": {
        "indicators": ["taught", "trained", "mentored", "coaching", "tutoring", "instruction", "curriculum", "lesson", "workshop conducted"],
        "maps_to_roles": ["Trainer", "Teacher", "Learning & Development Specialist", "Instructional Designer", "Academic Coordinator"],
    },
    "Event & Operations": {
        "indicators": ["event", "organized event", "coordinated event", "logistics", "operations", "scheduling", "vendor", "procurement"],
        "maps_to_roles": ["Event Manager", "Operations Coordinator", "Logistics Manager", "Procurement Specialist", "Office Manager"],
    },
}


class TransferableSkillsEngine:
    """Identifies transferable skills from resume and maps them to career paths."""

    def analyze(self, text: str, detected_skills: List[str] = None) -> Dict[str, Any]:
        """
        Analyze resume text for transferable skills.
        Returns identified transferable skills with evidence and role mappings.
        """
        text_lower = text.lower()
        detected_skills_lower = set(s.lower() for s in (detected_skills or []))

        identified_skills: List[Dict[str, Any]] = []
        role_accumulator: Dict[str, int] = {}  # role -> signal count

        for skill_name, config in TRANSFERABLE_SKILL_DEFINITIONS.items():
            indicators = config["indicators"]
            matched_indicators = []

            for indicator in indicators:
                if indicator in text_lower:
                    matched_indicators.append(indicator)

            if len(matched_indicators) >= 1:
                strength = "Strong" if len(matched_indicators) >= 3 else "Moderate" if len(matched_indicators) >= 2 else "Emerging"
                confidence = min(95, 50 + len(matched_indicators) * 15)

                identified_skills.append({
                    "skill": skill_name,
                    "strength": strength,
                    "confidence": confidence,
                    "evidence": matched_indicators[:5],
                    "maps_to_roles": config["maps_to_roles"],
                })

                # Accumulate role signals
                weight = 3 if strength == "Strong" else 2 if strength == "Moderate" else 1
                for role in config["maps_to_roles"]:
                    role_accumulator[role] = role_accumulator.get(role, 0) + weight

        # Sort skills by confidence
        identified_skills.sort(key=lambda x: x["confidence"], reverse=True)

        # Generate role recommendations from accumulated signals
        role_recommendations = []
        for role, signal_count in sorted(role_accumulator.items(), key=lambda x: x[1], reverse=True)[:10]:
            compatibility = min(95, 30 + signal_count * 8)
            supporting_skills = [
                s["skill"] for s in identified_skills
                if role in s["maps_to_roles"]
            ]
            role_recommendations.append({
                "role": role,
                "compatibility": compatibility,
                "signal_count": signal_count,
                "supporting_skills": supporting_skills[:5],
            })

        return {
            "transferable_skills": identified_skills,
            "total_identified": len(identified_skills),
            "role_recommendations": role_recommendations,
            "strongest_skills": [s["skill"] for s in identified_skills if s["strength"] == "Strong"],
            "emerging_skills": [s["skill"] for s in identified_skills if s["strength"] == "Emerging"],
        }


transferable_skills_engine = TransferableSkillsEngine()
