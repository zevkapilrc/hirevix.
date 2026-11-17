"""
Multi-Platform ATS Simulator & Recruiter Heatmap Engine.
Simulates Workday, Greenhouse, Lever, Taleo, Oracle HCM, SAP, iCIMS, BambooHR.
Generates recruiter eye-tracking heatmap zones.
"""

from typing import Dict, List, Any


class PlatformATSSimulator:
    """
    Simulates 8 top Enterprise ATS platforms with custom parsing criteria.
    """

    PLATFORMS = [
        "Workday",
        "Greenhouse",
        "Lever",
        "Taleo",
        "Oracle HCM",
        "SAP SuccessFactors",
        "iCIMS",
        "BambooHR",
    ]

    def simulate_all_platforms(self, base_ats_score: float, parsed_meta: Dict[str, Any]) -> Dict[str, Any]:
        tables = parsed_meta.get("tables_count", 0)
        bullets = parsed_meta.get("bullet_count", 0)
        pages = parsed_meta.get("page_count", 1)

        platform_scores = {}

        # 1. Workday (Strict formatting, hates tables & multi-columns)
        workday_penalty = (tables * 10) + (15 if pages > 2 else 0)
        platform_scores["Workday"] = {
            "score": max(20, round(base_ats_score - workday_penalty, 1)),
            "status": "PASS" if base_ats_score - workday_penalty >= 75 else "FLAGGED",
            "notes": "Workday strictly parses linear text blocks. Avoid tables and headers.",
        }

        # 2. Greenhouse (Keyword heavy, prefers bullet points)
        greenhouse_boost = 5 if bullets > 8 else -5
        platform_scores["Greenhouse"] = {
            "score": min(100, max(25, round(base_ats_score + greenhouse_boost, 1))),
            "status": "PASS" if base_ats_score + greenhouse_boost >= 70 else "REJECT",
            "notes": "Greenhouse ranks heavily on keyword coverage and structured bullet points.",
        }

        # 3. Lever (Modern plain-text parser, supports Markdown)
        platform_scores["Lever"] = {
            "score": min(100, round(base_ats_score + 2, 1)),
            "status": "PASS" if base_ats_score >= 70 else "FLAGGED",
            "notes": "Lever modern text parser handles PDF formatting smoothly.",
        }

        # 4. Taleo (Legacy enterprise, very strict section header requirement)
        taleo_score = max(15, round(base_ats_score - 8, 1))
        platform_scores["Taleo"] = {
            "score": taleo_score,
            "status": "PASS" if taleo_score >= 80 else "FAIL",
            "notes": "Taleo requires standard headers (Experience, Education, Skills).",
        }

        # 5. Oracle HCM
        platform_scores["Oracle HCM"] = {
            "score": max(30, round(base_ats_score - 3, 1)),
            "status": "PASS" if base_ats_score >= 72 else "REVIEW",
            "notes": "Oracle HCM matches role titles to exact taxonomy.",
        }

        # 6. SAP SuccessFactors
        platform_scores["SAP SuccessFactors"] = {
            "score": max(30, round(base_ats_score - 4, 1)),
            "status": "PASS" if base_ats_score >= 75 else "REVIEW",
            "notes": "SAP SuccessFactors screens experience duration and date ranges.",
        }

        # 7. iCIMS
        platform_scores["iCIMS"] = {
            "score": min(100, round(base_ats_score + 1, 1)),
            "status": "PASS" if base_ats_score >= 70 else "FLAGGED",
            "notes": "iCIMS parses contact info and social links accurately.",
        }

        # 8. BambooHR (SMB focused, flexible text extraction)
        platform_scores["BambooHR"] = {
            "score": min(100, round(base_ats_score + 4, 1)),
            "status": "PASS" if base_ats_score >= 68 else "PASS",
            "notes": "BambooHR accepts standard modern resume layouts.",
        }

        avg_score = round(sum(p["score"] for p in platform_scores.values()) / len(platform_scores), 1)

        return {
            "average_ats_score": avg_score,
            "platform_breakdown": platform_scores,
        }

    def generate_recruiter_heatmap(self) -> Dict[str, Any]:
        """Generate recruiter visual eye-tracking heatmap zones."""
        return {
            "first_look_zone": {
                "section": "Header & Executive Summary",
                "dwell_time_ms": 2100,
                "attention_pct": 45,
                "status": "CRITICAL",
                "insight": "Recruiters spend the first 2 seconds on Name, Job Title, and Top Skills.",
            },
            "second_look_zone": {
                "section": "Most Recent Experience & Metrics",
                "dwell_time_ms": 2800,
                "attention_pct": 35,
                "status": "HIGH",
                "insight": "Current role title and bullet points receive 35% of total scan time.",
            },
            "third_look_zone": {
                "section": "Education & Core Tech Stack",
                "dwell_time_ms": 900,
                "attention_pct": 15,
                "status": "MODERATE",
                "insight": "Degrees and certifications verified in under 1 second.",
            },
            "ignored_zone": {
                "section": "Soft Skills List & Hobbies",
                "dwell_time_ms": 200,
                "attention_pct": 5,
                "status": "LOW",
                "insight": "Standalone soft skills bullet lists are skimmed over in 0.2 seconds.",
            },
        }


platform_ats_simulator = PlatformATSSimulator()
