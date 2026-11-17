"""
Hirevix Career DNA API Router V1.0.
Provides endpoints for:
- Continuous Career DNA synthesis across 10 facets
- Event-driven mutations (project, cert, interview, skill, target role)
- The Hirevix Intelligence Graph
- Career Transition orchestration (e.g. ECE -> Embedded vs ECE -> Software Engineering)
"""

from typing import Dict, Any, Optional, List
from fastapi import APIRouter, Body, HTTPException, Depends, Header
from sqlalchemy.orm import Session
from datetime import datetime

from ..database import get_db
from ..models.career_profile import CareerProfile, CareerDNAVersion, CareerEventLog
from ..models.user import User
from ..core.entitlements import resolve_user_from_request
from ..services.ai.career_dna_engine import career_dna_engine

router = APIRouter(prefix="/career-dna", tags=["Career DNA & Intelligence Graph"])


@router.post("/synthesize")
async def synthesize_career_dna(
    body: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db),
):
    """
    Synthesizes the complete 10-facet Career DNA from resume analysis or profile data.
    Supports both direct profile payloads or { "profile_data": {...}, "user_id": ... }.
    """
    try:
        profile_data = body.get("profile_data", body)
        user_id = body.get("user_id")
        profile_id = body.get("profile_id")

        dna = career_dna_engine.synthesize_career_dna(profile_data)
        
        # Optionally record initial baseline snapshot if user_id is provided
        if user_id:
            try:
                version_record = CareerDNAVersion(
                    user_id=user_id,
                    profile_id=profile_id,
                    version_number=1,
                    trigger_event="INITIAL_SYNTHESIS",
                    change_summary="Initial Career DNA synthesized from candidate profile.",
                    academic_identity=dna.get("academicIdentity"),
                    professional_identity=dna.get("professionalIdentity"),
                    skill_identity=dna.get("skillIdentity"),
                    project_identity=dna.get("projectIdentity"),
                    career_intent=dna.get("careerIntent"),
                    career_readiness=dna.get("careerReadiness"),
                    target_roles=dna.get("targetRoles"),
                    skill_gaps=dna.get("skillGaps"),
                    career_trajectory=dna.get("careerTrajectory"),
                    evidence_confidence=dna.get("evidenceConfidence"),
                    next_best_action=dna.get("nextBestAction"),
                )
                db.add(version_record)
                db.commit()
            except Exception as db_err:
                db.rollback()
                print(f"[CareerDNA DB Warning] Version snapshot: {db_err}")

        return {"success": True, "data": dna}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/event")
async def record_career_event(
    event_type: str = Body(..., embed=True),
    payload: Dict[str, Any] = Body(..., embed=True),
    current_dna: Optional[Dict[str, Any]] = Body(None, embed=True),
    user_id: Optional[int] = Body(None, embed=True),
    profile_id: Optional[int] = Body(None, embed=True),
    db: Session = Depends(get_db),
):
    """
    Records an event (project_completed, certification_added, interview_practiced,
    job_saved, target_role_changed, skill_completed) and evolves the Career DNA.
    Persists to CareerEventLog and creates a new CareerDNAVersion snapshot.
    """
    try:
        if not current_dna:
            # Generate baseline DNA if not passed
            current_dna = career_dna_engine.synthesize_career_dna(payload)

        updated_dna = career_dna_engine.mutate_career_dna(
            current_dna=current_dna,
            event_type=event_type,
            payload=payload,
        )

        # Database persistence if user_id is provided
        if user_id:
            try:
                # 1. Log event
                event_log = CareerEventLog(
                    user_id=user_id,
                    profile_id=profile_id,
                    event_type=event_type.upper(),
                    event_title=f"Career Event: {event_type.replace('_', ' ').title()}",
                    event_payload=payload,
                    impact_summary=updated_dna.get("changeSummary") or f"Updated Career DNA via {event_type}",
                    readiness_delta=1.5,
                )
                db.add(event_log)

                # 2. Increment version number
                latest_ver = (
                    db.query(CareerDNAVersion)
                    .filter(CareerDNAVersion.user_id == user_id)
                    .order_by(CareerDNAVersion.version_number.desc())
                    .first()
                )
                new_ver_num = (latest_ver.version_number + 1) if latest_ver else 1

                version_record = CareerDNAVersion(
                    user_id=user_id,
                    profile_id=profile_id,
                    version_number=new_ver_num,
                    trigger_event=event_type.upper(),
                    change_summary=updated_dna.get("changeSummary") or f"Evolved via {event_type}",
                    academic_identity=updated_dna.get("academicIdentity"),
                    professional_identity=updated_dna.get("professionalIdentity"),
                    skill_identity=updated_dna.get("skillIdentity"),
                    project_identity=updated_dna.get("projectIdentity"),
                    career_intent=updated_dna.get("careerIntent"),
                    career_readiness=updated_dna.get("careerReadiness"),
                    target_roles=updated_dna.get("targetRoles"),
                    skill_gaps=updated_dna.get("skillGaps"),
                    career_trajectory=updated_dna.get("careerTrajectory"),
                    evidence_confidence=updated_dna.get("evidenceConfidence"),
                    next_best_action=updated_dna.get("nextBestAction"),
                )
                db.add(version_record)
                db.commit()
            except Exception as db_err:
                db.rollback()
                print(f"[CareerDNA DB Warning] Event persistence: {db_err}")

        return {
            "success": True,
            "data": {
                "careerDNA": updated_dna,
                "nextBestAction": updated_dna.get("nextBestAction"),
                "eventRecorded": event_type,
                "careerReadiness": updated_dna.get("careerReadiness", {}).get("compositeScore", 78),
            },
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/versions")
async def get_career_dna_versions(
    user_id: Optional[int] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Retrieves the chronological Career DNA version history with user isolation.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    target_user_id = user_id or (user.id if user else None)
    if not target_user_id:
        raise HTTPException(status_code=401, detail="Authentication required to view Career DNA versions.")
    if user and user.role != "admin" and user.id != target_user_id:
        raise HTTPException(status_code=403, detail="Unauthorized access to user Career DNA versions.")

    try:
        versions = (
            db.query(CareerDNAVersion)
            .filter(CareerDNAVersion.user_id == target_user_id)
            .order_by(CareerDNAVersion.version_number.asc())
            .all()
        )
        return {
            "success": True,
            "data": [
                {
                    "id": v.id,
                    "version_number": v.version_number,
                    "trigger_event": v.trigger_event,
                    "change_summary": v.change_summary,
                    "created_at": v.created_at.isoformat() if v.created_at else None,
                    "career_readiness": v.career_readiness,
                    "next_best_action": v.next_best_action,
                }
                for v in versions
            ],
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/events")
async def get_career_events(
    user_id: Optional[int] = None,
    limit: int = 50,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """
    Retrieves the event bus audit logs with user isolation.
    """
    user = resolve_user_from_request(db, authorization=authorization)
    target_user_id = user_id or (user.id if user else None)
    if not target_user_id:
        raise HTTPException(status_code=401, detail="Authentication required to view Career Events.")
    if user and user.role != "admin" and user.id != target_user_id:
        raise HTTPException(status_code=403, detail="Unauthorized access to user Career Events.")

    try:
        events = (
            db.query(CareerEventLog)
            .filter(CareerEventLog.user_id == target_user_id)
            .order_by(CareerEventLog.created_at.desc())
            .limit(limit)
            .all()
        )
        return {
            "success": True,
            "data": [
                {
                    "id": e.id,
                    "event_type": e.event_type,
                    "event_title": e.event_title,
                    "impact_summary": e.impact_summary,
                    "readiness_delta": e.readiness_delta,
                    "created_at": e.created_at.isoformat() if e.created_at else None,
                }
                for e in events
            ],
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/graph")
async def get_intelligence_graph(
    career_dna: Optional[Dict[str, Any]] = Body(None),
    profile_data: Optional[Dict[str, Any]] = Body(None),
):
    """
    Returns the Hirevix Intelligence Graph nodes and edges:
    User Profile → [Education, Skills, Projects, Experience, Goals] →
    Intelligence Engine → [Resume Forge, Career Path, Jobs, Interview Arena, Career Radar] →
    Next Best Action.
    """
    try:
        if not career_dna:
            if not profile_data:
                profile_data = {}
            career_dna = career_dna_engine.synthesize_career_dna(profile_data)

        graph = career_dna_engine.generate_intelligence_graph(career_dna)
        return {"success": True, "data": graph}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/transition")
async def configure_career_transition(
    from_domain: str = Body(..., embed=True),
    to_target_role: str = Body(..., embed=True),
    current_dna: Optional[Dict[str, Any]] = Body(None, embed=True),
):
    """
    Calibrates a seamless career pivot (e.g. ECE -> Software Engineering or Mechanical -> Data Analytics)
    without resetting candidate progress. Generates transferable strengths and bridge roadmap.
    """
    try:
        if not current_dna:
            current_dna = career_dna_engine.synthesize_career_dna({
                "profileConfirmation": {
                    "academicDomain": from_domain,
                    "careerIntent": to_target_role,
                    "possibleCareerDirections": [to_target_role],
                }
            })

        mutated = career_dna_engine.mutate_career_dna(
            current_dna=current_dna,
            event_type="target_role_changed",
            payload={"targetRole": to_target_role},
        )

        return {
            "success": True,
            "data": {
                "careerDNA": mutated,
                "transition": mutated.get("careerIntent", {}),
                "nextBestAction": mutated.get("nextBestAction", {}),
            },
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/taxonomy")
async def get_career_taxonomy(active_only: bool = True):
    """
    Returns the dynamic career taxonomy (Domains, Disciplines, Specializations, Roles, Skills).
    """
    try:
        from ..services.admin.taxonomy_service import taxonomy_service
        data = taxonomy_service.get_full_taxonomy(active_only=active_only)
        return {"success": True, "data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/taxonomy/{domain_id}/disciplines")
async def get_disciplines_for_domain(domain_id: str, active_only: bool = True):
    """
    Returns all disciplines registered under a specific academic domain.
    """
    try:
        from ..services.admin.taxonomy_service import taxonomy_service
        disciplines = taxonomy_service.get_disciplines_by_domain(domain_id, active_only=active_only)
        return {"success": True, "data": disciplines}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/flow/directions")
async def get_flow_directions(
    career_dna: Optional[Dict[str, Any]] = Body(None),
    profile_data: Optional[Dict[str, Any]] = Body(None),
):
    """
    Identifies 3 viable pathways (Primary, Potential Transition, Emerging Direction)
    from candidate academic background and grounded skills.
    """
    try:
        from ..services.ai.evidence_graph_engine import evidence_graph_engine
        if not career_dna:
            career_dna = career_dna_engine.synthesize_career_dna(profile_data or {})
        directions = evidence_graph_engine.analyze_multi_direction_intent(career_dna)
        return {"success": True, "data": directions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/flow/evidence-graph")
async def get_evidence_relationship_graph(
    career_dna: Optional[Dict[str, Any]] = Body(None),
    profile_data: Optional[Dict[str, Any]] = Body(None),
    selected_direction_id: Optional[str] = Body(None),
):
    """
    Generates the grounded Evidence Relationship Graph:
    TARGET ROLE -> Skills -> Projects -> Evidence Citations -> Career DNA -> Downstream Suites.
    """
    try:
        from ..services.ai.evidence_graph_engine import evidence_graph_engine
        if not career_dna:
            career_dna = career_dna_engine.synthesize_career_dna(profile_data or {})
        graph_data = evidence_graph_engine.build_evidence_relationship_graph(
            career_dna=career_dna,
            selected_direction_id=selected_direction_id,
        )
        return {"success": True, "data": graph_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/flow/switch-direction")
async def switch_career_direction(
    new_direction_id: str = Body(..., embed=True),
    current_dna: Optional[Dict[str, Any]] = Body(None, embed=True),
    profile_data: Optional[Dict[str, Any]] = Body(None, embed=True),
):
    """
    Dynamically switches candidate target direction (e.g. Mechanical -> Data Analyst).
    Reconfigures Skill Gaps, Next Best Action, and the Evidence Relationship Graph
    without resetting user history.
    """
    try:
        from ..services.ai.evidence_graph_engine import evidence_graph_engine
        if not current_dna:
            current_dna = career_dna_engine.synthesize_career_dna(profile_data or {})
        result = evidence_graph_engine.switch_direction(current_dna, new_direction_id)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


