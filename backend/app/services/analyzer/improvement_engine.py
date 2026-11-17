"""
Improvement Roadmap & AI Rewrite Engine.
Generates categorized improvement steps (Critical, Important, Optional, Quick Wins, High Impact)
and provides STAR-formatted rewrites for Summary, Experience, Projects, Skills, Objective, and Achievements.
100% dynamic based on parsed resume text.
"""

import re
from typing import Dict, List, Any


class ImprovementEngine:
    def analyze(
        self,
        parsed_data: Dict[str, Any],
        ats_score: float,
        grammar_data: Dict[str, Any],
        formatting_data: Dict[str, Any],
        recruiter_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        text = parsed_data.get("text", "")
        contact = parsed_data.get("contact", {})
        sections = parsed_data.get("sections", {})
        skills = parsed_data.get("extracted_skills", {})

        critical_fixes = []
        important_improvements = []
        optional_improvements = []
        quick_wins = []
        high_impact_changes = []

        # 1. Contact Fixes
        if not contact.get("email"):
            critical_fixes.append({"title": "Missing Email Address", "detail": "Add a professional email to the top header.", "impact": "Critical for contactability"})
        if not contact.get("linkedin"):
            important_improvements.append({"title": "Missing LinkedIn URL", "detail": "Include your custom LinkedIn profile link.", "impact": "Increases recruiter trust"})
        if not contact.get("github") and "software" in text.lower():
            quick_wins.append({"title": "Add GitHub Profile", "detail": "Include GitHub link to showcase code repositories.", "impact": "High proof for engineering roles"})

        # 2. Metric & STAR Bullets
        metrics_found = re.findall(r'\b(?:\d+%|\$\d+|\d+\s*users|\d+\s*ms)\b', text, re.IGNORECASE)
        if len(metrics_found) < 3:
            critical_fixes.append({
                "title": "Add Quantified Metrics to Experience Bullets",
                "detail": "Transform passive duties into STAR format (e.g. 'Optimized API latency by 35% across 50k daily active users').",
                "impact": "Boosts ATS & Recruiter score by +15-20 points"
            })
            high_impact_changes.append("Quantify key achievements in work experience with specific percentages or dollar metrics.")

        # 3. Section Presence
        if "summary" not in sections:
            important_improvements.append({"title": "Add Professional Executive Summary", "detail": "Add a 3-sentence summary highlighting core tech stack and top achievements.", "impact": "Captures recruiter attention in first 2 seconds"})
        if "projects" not in sections and "experience" not in sections:
            critical_fixes.append({"title": "Missing Experience / Projects Section", "detail": "Detailed work or project history is essential for ATS indexing.", "impact": "Essential for ATS passing"})

        # 4. Weak / Buzzwords
        if grammar_data.get("weak_words"):
            weak_phrases = [w["phrase"] for w in grammar_data["weak_words"][:3]]
            quick_wins.append({
                "title": f"Replace Passive Phrases ({', '.join(weak_phrases)})",
                "detail": "Swap weak phrases like 'responsible for' with strong action verbs like 'Architected', 'Spearheaded', 'Optimized'.",
                "impact": "Immediate readability upgrade"
            })

        # 5. Formatting & Machine Readability
        if formatting_data.get("table_status") and "Contains" in formatting_data["table_status"]:
            critical_fixes.append({
                "title": "Remove Formatting Tables",
                "detail": "Tables block ATS text parsers. Convert contents into single-column plain text bullet lists.",
                "impact": "Prevents ATS text dropouts"
            })

        # 6. AI Rewrites & Quality Scores
        rewrites = self._generate_star_rewrites(sections, contact)

        # Organized Skills — only use actually detected skills, no defaults
        organized_skills = {
            "programmingLanguages": skills.get("programming", []) or skills.get("Programming", []),
            "frontend": skills.get("frontend", []) or skills.get("Frontend", []),
            "backend": skills.get("backend", []) or skills.get("Backend", []),
            "frameworks": skills.get("frameworks", []),
            "libraries": skills.get("libraries", []),
            "databases": skills.get("database", []) or skills.get("Database", []),
            "cloud": skills.get("cloud", []) or skills.get("Cloud", []),
            "ai": skills.get("ai", []) or skills.get("AI", []),
            "machineLearning": skills.get("ml", []) or skills.get("ML", []),
            "dataScience": skills.get("datascience", []) or skills.get("Data Science", []),
            "devOps": skills.get("devops", []) or skills.get("DevOps", []),
            "tools": skills.get("tools", []) or skills.get("Tools", []),
            "softSkills": skills.get("soft", []) or skills.get("Soft Skills", []),
            "professionalSkills": skills.get("professional", []) or skills.get("Professional Skills", []),
        }
        # Filter out empty categories
        organized_skills = {k: v for k, v in organized_skills.items() if v}

        # Build rewrites from actual resume content
        rewrites = self._generate_star_rewrites(sections, contact)

        # Compute writing quality from actual grammar data
        grammar_score = grammar_data.get("grammar_score", 70)
        writing_quality = {
            "professionalism": min(100, grammar_score + 5),
            "clarity": min(100, grammar_score),
            "readability": min(100, grammar_score + 2),
            "grammar": grammar_score,
            "consistency": min(100, formatting_data.get("formatting_score", 70)),
        }

        return {
            "status": "SUCCESS",
            "optimizedSummary": rewrites["summary"]["rewritten"],
            "professionalSummary": rewrites["summary"]["rewritten"],
            "optimizedExperience": [
                {
                    "company": "From Resume",
                    "role": "Detected Role",
                    "original": rewrites["experience"]["original"],
                    "rewritten": rewrites["experience"]["rewritten"],
                    "impact": rewrites["experience"]["reason"],
                }
            ] if rewrites["experience"]["original"] else [],
            "optimizedProjects": [
                {
                    "title": "Project Improvement",
                    "original": rewrites["projects"]["original"],
                    "rewritten": rewrites["projects"]["rewritten"],
                    "impact": rewrites["projects"]["reason"],
                }
            ] if rewrites["projects"]["original"] else [],
            "optimizedAchievements": [],
            "organizedSkills": organized_skills,
            "optimizedSkills": organized_skills,
            "grammarCorrections": [w.get("detail", "Fix passive wording") for w in quick_wins[:3]],
            "keywordImprovements": [
                "Position primary programming language keywords in the first sentence of each bullet point.",
                "Ensure framework names match standard industry capitalization."
            ],
            "formattingSuggestions": [
                "Ensure single-column layout for 100% ATS text stream extraction.",
                "Maintain 0.75-inch page margins for optimal visual readability."
            ],
            "writingQuality": writing_quality,
            "critical_fixes": critical_fixes,
            "important_improvements": important_improvements,
            "optional_improvements": optional_improvements,
            "quick_wins": quick_wins,
            "high_impact_changes": high_impact_changes,
            "rewrites": rewrites,
        }

    def _generate_star_rewrites(self, sections: Dict[str, str], contact: Dict[str, str]) -> Dict[str, Dict[str, str]]:
        """
        Generate before-and-after rewrites based on ACTUAL resume text.
        Never invent technologies, metrics, or experiences.
        """
        # Summary Rewrite — based on actual summary
        raw_summary = sections.get("summary", "")
        if raw_summary and raw_summary.strip():
            summary_original = raw_summary[:300].strip()
            # Clean version: remove weak phrases, tighten wording
            improved_summary = raw_summary.strip()
            for weak in ["passionate about", "eager to learn", "hardworking", "looking for opportunities", "basic knowledge"]:
                improved_summary = re.sub(r'\b' + re.escape(weak) + r'\b', '', improved_summary, flags=re.IGNORECASE)
            improved_summary = re.sub(r'\s{2,}', ' ', improved_summary).strip()
            summary_rewrite = {
                "original": summary_original,
                "rewritten": improved_summary if improved_summary != summary_original else summary_original,
                "reason": "Removed weak phrases and tightened wording for stronger impact."
            }
        else:
            summary_rewrite = {
                "original": "",
                "rewritten": "",
                "reason": "No summary section found — add a 35-80 word professional summary."
            }

        # Experience Rewrite — based on actual experience
        raw_exp = sections.get("experience", "")
        if raw_exp and raw_exp.strip():
            exp_lines = [l.strip() for l in raw_exp.strip().split("\n") if l.strip()]
            exp_bullet = exp_lines[0][:200] if exp_lines else ""
            exp_rewrite = {
                "original": exp_bullet,
                "rewritten": exp_bullet,  # Keep original — AI rewrite via separate endpoint
                "reason": "Consider starting bullet points with strong action verbs and adding measurable results."
            }
        else:
            exp_rewrite = {
                "original": "",
                "rewritten": "",
                "reason": "No experience section detected — consider adding internships or practical work."
            }

        # Projects Rewrite — based on actual projects
        raw_proj = sections.get("projects", "")
        if raw_proj and raw_proj.strip():
            proj_lines = [l.strip() for l in raw_proj.strip().split("\n") if l.strip()]
            proj_bullet = proj_lines[0][:200] if proj_lines else ""
            # Remove weak words from project description
            improved_proj = proj_bullet
            for weak in ["basic", "simple", "small", "just"]:
                improved_proj = re.sub(r'\b' + weak + r'\b', '', improved_proj, flags=re.IGNORECASE)
            improved_proj = re.sub(r'\s{2,}', ' ', improved_proj).strip()
            proj_rewrite = {
                "original": proj_bullet,
                "rewritten": improved_proj if improved_proj != proj_bullet else proj_bullet,
                "reason": "Removed weak words and tightened description for professional impact."
            }
        else:
            proj_rewrite = {
                "original": "",
                "rewritten": "",
                "reason": "No projects section detected — add 2-3 relevant projects."
            }

        return {
            "summary": summary_rewrite,
            "experience": exp_rewrite,
            "projects": proj_rewrite,
        }


improvement_engine = ImprovementEngine()
