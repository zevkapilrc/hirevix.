"""
Hirevix Career Event Bus Engine V1.0.
Coordinates event-driven graph mutations without requiring modules to directly couple to each other:
Event -> Validate -> Incremental Mutation -> Recompute Affected Scores -> Emit Next Best Action -> Update Career DNA Version.
"""

from typing import Dict, Any, List, Optional
from datetime import datetime
from .career_intelligence_graph_service import career_intelligence_graph_service


class CareerEventBus:
    """Central event orchestrator processing lifecycle mutations across all Hirevix modules."""

    def dispatch(
        self,
        event_type: str,
        payload: Dict[str, Any],
        current_dna: Optional[Dict[str, Any]] = None,
        user_id: Optional[int] = None,
    ) -> Dict[str, Any]:
        """
        Dispatches career events and performs targeted incremental mutations.
        """
        evt = event_type.upper()
        updated_dna = dict(current_dna) if current_dna else {}
        changes_detected = []

        # 1. INTERVIEW_WEAKNESS_DETECTED
        if evt == "INTERVIEW_WEAKNESS_DETECTED":
            weak_topic = payload.get("topic") or payload.get("skill") or "System Design"
            canonical_skill = career_intelligence_graph_service.normalize_skill(weak_topic)

            # Update Skill Gaps in DNA
            updated_dna.setdefault("skillGaps", {})
            updated_dna["skillGaps"]["immediateBlocker"] = canonical_skill
            roadmap = updated_dna["skillGaps"].get("roadmapPrioritySkills", [])
            if canonical_skill not in roadmap:
                roadmap.insert(0, canonical_skill)
            updated_dna["skillGaps"]["roadmapPrioritySkills"] = roadmap

            # Adjust interview score
            updated_dna.setdefault("careerReadiness", {})
            current_composite = updated_dna["careerReadiness"].get("compositeScore", 78)
            updated_dna["careerReadiness"]["compositeScore"] = max(50, current_composite - 2)
            updated_dna["careerReadiness"]["interviewReadiness"] = 65

            # Update Next Best Action
            updated_dna["nextBestAction"] = {
                "title": f"Practice explaining {canonical_skill} in 90 seconds",
                "reason": f"You demonstrated difficulty communicating {canonical_skill} architecture in your recent mock interview.",
                "priority": "CRITICAL",
                "impact": "+6% Interview Readiness",
                "module": "Interview Arena",
                "ctaText": "Start Practice Session",
                "ctaLink": "/interview",
            }
            changes_detected.append(f"Recorded weakness in {canonical_skill}; updated interview readiness and priority action.")

        # 2. PROJECT_ADDED / PROJECT_UPDATED
        elif evt in ["PROJECT_ADDED", "PROJECT_UPDATED", "PROJECT_COMPLETED"]:
            project_title = payload.get("title") or payload.get("project_title", "New Project")
            tech_stack = payload.get("techStack", []) or payload.get("technologies", [])
            canonical_techs = [career_intelligence_graph_service.normalize_skill(t) for t in tech_stack]

            # Ingest project into Project Identity
            updated_dna.setdefault("projectIdentity", {})
            updated_dna["projectIdentity"]["totalProjects"] = updated_dna["projectIdentity"].get("totalProjects", 2) + 1
            inventory = updated_dna["projectIdentity"].get("technologyInventory", [])
            for t in canonical_techs:
                if t not in inventory:
                    inventory.append(t)
            updated_dna["projectIdentity"]["technologyInventory"] = inventory

            # Increase Project & Composite Readiness
            updated_dna.setdefault("careerReadiness", {})
            current_composite = updated_dna["careerReadiness"].get("compositeScore", 78)
            updated_dna["careerReadiness"]["compositeScore"] = min(99, current_composite + 4)

            # Recompute Next Best Action
            updated_dna["nextBestAction"] = {
                "title": f"Deploy {project_title} live with public telemetry metrics",
                "reason": "Live deployment and quantifiable benchmarks elevate your technical depth from 84% to 94%.",
                "priority": "HIGH",
                "impact": "+12% Recruiter Shortlist Rate",
                "module": "Resume Forge",
                "ctaText": "Add Metrics in Resume Forge",
                "ctaLink": "/resume-ai",
            }
            changes_detected.append(f"Ingested project '{project_title}'; increased project readiness by +4%.")

        # 3. SKILL_VERIFIED / SKILL_ADDED
        elif evt in ["SKILL_VERIFIED", "SKILL_ADDED", "SKILL_COMPLETED"]:
            skill_name = career_intelligence_graph_service.normalize_skill(payload.get("skill", "Docker"))
            updated_dna.setdefault("skillIdentity", {})
            strong = updated_dna["skillIdentity"].get("strong", [])
            if skill_name not in strong:
                strong.append(skill_name)
            updated_dna["skillIdentity"]["strong"] = strong

            # Remove from skill gaps if present
            gaps = updated_dna.get("skillGaps", {}).get("roadmapPrioritySkills", [])
            if skill_name in gaps:
                gaps.remove(skill_name)

            updated_dna.setdefault("careerReadiness", {})
            updated_dna["careerReadiness"]["compositeScore"] = min(99, updated_dna["careerReadiness"].get("compositeScore", 78) + 3)
            changes_detected.append(f"Verified skill '{skill_name}'; moved from gaps to strong competency.")

        # 4. ROADMAP_MILESTONE_COMPLETED
        elif evt == "ROADMAP_MILESTONE_COMPLETED":
            m_title = payload.get("title", "Roadmap Milestone")
            delta = float(payload.get("readiness_delta", 4.0))
            updated_dna.setdefault("careerReadiness", {})
            current_composite = updated_dna["careerReadiness"].get("compositeScore", 78)
            updated_dna["careerReadiness"]["compositeScore"] = min(99, current_composite + int(delta))

            updated_dna["nextBestAction"] = {
                "title": f"Advance to next milestone after {m_title}",
                "reason": "Continuing roadmap execution steadily improves verified competence.",
                "priority": "HIGH",
                "impact": f"+{delta}% Readiness",
                "module": "Career Roadmap",
                "ctaText": "View Next Milestone",
                "ctaLink": "/learning",
            }
            changes_detected.append(f"Completed roadmap milestone '{m_title}'; composite readiness lifted by +{delta}%.")

        # 5. TARGET_ROLE_CHANGED
        elif evt == "TARGET_ROLE_CHANGED":
            new_role = payload.get("targetRole", "Data Analyst")
            updated_dna.setdefault("careerIntent", {})
            updated_dna["careerIntent"]["targetRole"] = new_role
            updated_dna["careerIntent"]["isTransition"] = True
            changes_detected.append(f"Re-aligned career intent to target role '{new_role}'.")

        # Default fallback (e.g. JOB_APPLIED, JOB_SAVED, etc.)
        else:
            changes_detected.append(f"Processed event {evt}.")

        readiness_data = updated_dna.get("careerReadiness", {})
        if "compositeScore" not in readiness_data:
            readiness_data["compositeScore"] = 80
        if "interviewReadiness" not in readiness_data:
            readiness_data["interviewReadiness"] = 70

        return {
            "success": True,
            "status": "PROCESSED",
            "event": evt,
            "changesDetected": changes_detected,
            "updatedCareerDNA": updated_dna,
            "updatedReadiness": readiness_data,
            "nextBestAction": updated_dna.get("nextBestAction"),
            "newReadinessScore": readiness_data.get("compositeScore", 80),
            "readiness_delta": payload.get("readiness_delta"),
            "timestamp": datetime.utcnow().isoformat(),
        }


career_event_bus = CareerEventBus()
