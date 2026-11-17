"""
Hirevix Career Intelligence Graph API Router V1.0.
Provides unified REST endpoints for querying and mutating the normalized knowledge graph:
- Full Graph Assembly
- Node Deep Inspection (Progressive Disclosure)
- Event Bus Ingestion
- Multi-dimensional Career Readiness
- Next Best Action Engine
- Skill Normalization.
"""

from typing import Dict, Any, List, Optional
from fastapi import APIRouter, Body, HTTPException, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..services.graph.career_intelligence_graph_service import career_intelligence_graph_service
from ..services.graph.career_event_bus import career_event_bus
from ..domain.domain_registry import domain_registry

router = APIRouter(prefix="/career-graph", tags=["Career Intelligence Graph"])


@router.post("/query")
async def query_career_graph(
    body: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
):
    """
    Returns the complete structured knowledge graph for a candidate profile.
    """
    try:
        profile_data = body.get("profile_data", body)
        target_role = body.get("target_role") or profile_data.get("careerIntent", {}).get("targetRole") or "Professional"

        # Build graph representation
        readiness = career_intelligence_graph_service.compute_career_readiness(profile_data, target_role)
        nba = career_intelligence_graph_service.generate_next_best_action(profile_data, target_role)

        skills = profile_data.get("skills", {}).get("technical", []) + profile_data.get("skills", {}).get("core", [])
        canonical_skills = [career_intelligence_graph_service.normalize_skill(s) for s in skills]

        nodes = [
            {"id": "node_root", "type": "USER", "label": profile_data.get("candidate", {}).get("name", "Kapil Varma")},
            {"id": "node_target", "type": "TARGET_ROLE", "label": target_role, "readiness": readiness["compositeScore"]},
        ]
        edges = [
            {"source": "node_root", "target": "node_target", "relationship": "TARGETS"},
        ]

        for i, sk in enumerate(canonical_skills[:6]):
            sk_id = f"node_sk_{i}"
            nodes.append({"id": sk_id, "type": "SKILL", "label": sk, "status": "VERIFIED"})
            edges.append({"source": "node_root", "target": sk_id, "relationship": "HAS_SKILL"})
            edges.append({"source": sk_id, "target": "node_target", "relationship": "SUPPORTS_ROLE"})

        return {
            "success": True,
            "data": {
                "nodes": nodes,
                "edges": edges,
                "readiness": readiness,
                "nextBestAction": nba,
                "stats": {"totalNodes": len(nodes), "totalEdges": len(edges)},
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/node/{node_type}/{node_id}")
async def inspect_graph_node(
    node_type: str,
    node_id: str,
):
    """
    Deep dive inspection of a single node in the graph (e.g. node_type='skill', node_id='Python').
    Returns traceable evidence, linked projects, proficiency, and next recommended skills.
    """
    try:
        if node_type.lower() == "skill":
            details = career_intelligence_graph_service.get_skill_evidence_details(
                node_id,
                candidate_profile={
                    "projects": [
                        {
                            "title": "Predictive Maintenance Analysis for Industrial Bearings",
                            "technologies": ["Python", "SQL", "Pandas", "Scikit-Learn"],
                            "evidence": "Extracted vibration sensor telemetry using SQL, trained Random Forest classifier to detect bearing fatigue 48h before failure.",
                        },
                        {
                            "title": "Inventory Operations KPI Dashboard",
                            "technologies": ["Power BI", "SQL", "Excel"],
                            "evidence": "Built real-time supply chain inventory monitoring dashboard tracking 15+ KPIs across 4 manufacturing plants.",
                        }
                    ]
                }
            )
            return {"success": True, "data": details}
        else:
            return {
                "success": True,
                "data": {
                    "nodeId": node_id,
                    "nodeType": node_type,
                    "description": f"Structured metadata for {node_type} node '{node_id}'",
                }
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/event")
async def dispatch_career_event(
    body: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
):
    """
    Ingests career lifecycle event and executes targeted incremental graph mutation.
    """
    try:
        event_type = body.get("event_type", "GENERIC_EVENT")
        payload = body.get("payload", {})
        current_dna = body.get("current_dna", {})

        result = career_event_bus.dispatch(
            event_type=event_type,
            payload=payload,
            current_dna=current_dna,
        )
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/readiness")
async def get_explainable_readiness(
    body: Dict[str, Any] = Body(...),
):
    """
    Computes explainable 7-dimension career readiness score.
    """
    try:
        profile_data = body.get("profile_data", body)
        target_role = body.get("target_role", "Software Engineer")
        readiness = career_intelligence_graph_service.compute_career_readiness(profile_data, target_role)
        return {"success": True, "data": readiness}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/next-best-action")
async def get_next_best_action(
    body: Dict[str, Any] = Body(...),
):
    """
    Returns single prioritized next best action grounded in graph gaps.
    """
    try:
        profile_data = body.get("profile_data", body)
        target_role = body.get("target_role", "Software Engineer")
        action = career_intelligence_graph_service.generate_next_best_action(profile_data, target_role)
        return {"success": True, "data": action}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/skills/normalize")
async def normalize_skills_batch(
    skills: List[str] = Body(..., embed=True),
):
    """
    Batch normalizes skills against canonical taxonomy.
    """
    try:
        normalized = [career_intelligence_graph_service.normalize_skill(s) for s in skills]
        return {
            "success": True,
            "data": {
                "original": skills,
                "normalized": normalized,
                "uniqueCanonicalCount": len(set(normalized)),
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
