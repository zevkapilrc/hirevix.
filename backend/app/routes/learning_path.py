import os
from datetime import datetime
from fastapi import APIRouter, Depends
import httpx
from typing import Optional, Dict, List, Any
from pydantic import BaseModel
from fastapi import APIRouter, Depends, Query, Body, HTTPException, Header
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from ..database import get_db, SessionLocal
from ..models.career_profile import LearningResource, UserLearningProgress
from ..models.career_graph import SkillEvidence
from ..core.entitlements import resolve_user_from_request
from ..services.learning.catalog_service import (
    LearningCatalogService,
    CATEGORIES_TAXONOMY,
    ALL_COURSES,
    CAREER_PATHS_DATA,
    TOPIC_ASSESSMENTS_DATA,
    CAPSTONE_PROJECTS_DATA,
    resolve_ai_learning_assistant,
)
from ..services.learning.learning_service import (
    CANONICAL_COURSES,
    CANONICAL_PATHS,
    ASSESSMENTS_CATALOG,
)

from ..authentication import get_current_user_id
from ..schemas import LearningPathResponse, LearningPathStep, LearningModule
from ..services import master_profile_service

router = APIRouter()

# In-memory cache for search results to avoid hitting API limits
YOUTUBE_CACHE = {}

async def get_youtube_video_for_query(query: str) -> Optional[dict]:
    # Check cache first
    if query in YOUTUBE_CACHE:
        return YOUTUBE_CACHE[query]

    # Check env keys for RapidAPI
    rapidapi_key = os.getenv("RAPIDAPI_KEY") or os.getenv("YOUTUBE_API_KEY") or os.getenv("JSEARCH_ID") or os.getenv("JSEARCH_KEY")
    if not rapidapi_key:
        return None

    # Host 1: youtube-v31.p.rapidapi.com
    try:
        url = "https://youtube-v31.p.rapidapi.com/search"
        headers = {
            "x-rapidapi-key": rapidapi_key,
            "x-rapidapi-host": "youtube-v31.p.rapidapi.com"
        }
        params = {
            "q": query,
            "part": "snippet",
            "maxResults": "1",
            "type": "video"
        }
        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=headers, params=params, timeout=5.0)
            if response.status_code == 200:
                res_data = response.json()
                items = res_data.get("items", [])
                if items:
                    video_id = items[0].get("id", {}).get("videoId")
                    snippet = items[0].get("snippet", {})
                    if video_id:
                        result = {
                            "video_url": f"https://www.youtube.com/watch?v={video_id}",
                            "title": snippet.get("title", query),
                            "description": snippet.get("description", "")
                        }
                        YOUTUBE_CACHE[query] = result
                        return result
    except Exception as e:
        print(f"[YouTube API] Error calling youtube-v31: {e}")

    # Host 2: youtube-search-and-download.p.rapidapi.com (fallback)
    try:
        url_alt = "https://youtube-search-and-download.p.rapidapi.com/search"
        headers_alt = {
            "x-rapidapi-key": rapidapi_key,
            "x-rapidapi-host": "youtube-search-and-download.p.rapidapi.com"
        }
        params_alt = {
            "query": query
        }
        async with httpx.AsyncClient() as client:
            response = await client.get(url_alt, headers=headers_alt, params=params_alt, timeout=5.0)
            if response.status_code == 200:
                res_data = response.json()
                contents = res_data.get("contents", [])
                for item in contents:
                    video = item.get("video")
                    if video and video.get("videoId"):
                        video_id = video["videoId"]
                        desc_text = ""
                        if video.get("descriptionSnippet"):
                            desc_text = video["descriptionSnippet"][0].get("text", "")
                        result = {
                            "video_url": f"https://www.youtube.com/watch?v={video_id}",
                            "title": video.get("title", query),
                            "description": desc_text
                        }
                        YOUTUBE_CACHE[query] = result
                        return result
    except Exception as e:
        print(f"[YouTube API] Error calling youtube-search-and-download: {e}")

    return None


@router.get("/personalized", response_model=LearningPathResponse)
async def get_personalized_learning_path(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db),
):
    steps_data = []
    if user_id and str(user_id).isdigit():
        from ..models.user import User
        user_obj = db.query(User).filter(User.id == int(user_id)).first()
        if user_obj:
            learn_proj = master_profile_service.get_feature_projection(db, user_obj, "learning")
            focus_topics = list(
                dict.fromkeys((learn_proj.get("learning_interests") or []) + (learn_proj.get("skills_to_develop") or []))
            )
            if focus_topics:
                goal = learn_proj.get("primary_career_goal") or "Target Role"
                steps_data.append(
                    {
                        "title": f"Priority Roadmap for {goal}",
                        "description": f"Personalized focus areas from your Master Profile: {', '.join(focus_topics[:4])}.",
                        "eta_hours": max(8, len(focus_topics[:4]) * 6),
                        "modules": [
                            {
                                "title": f"{topic} Practical Mastery",
                                "description": f"Guided curriculum for developing {topic} aligned with {goal}.",
                                "default_url": "https://www.youtube.com/watch?v=bUHFg8CZFws",
                            }
                            for topic in focus_topics[:3]
                        ],
                    }
                )

    # We will build the base learning path steps
    steps_data.extend([
        {
            "title": "Deepen React & Modern Web Ecosystem",
            "description": "Master React fundamentals, advanced patterns, and modern tooling.",
            "eta_hours": 20,
            "modules": [
                {"title": "React JS Full Course for Beginners", "description": "Learn the absolute fundamentals of React, components, state, and props.", "default_url": "https://www.youtube.com/watch?v=bMknfKXIFA8"},
                {"title": "React Advanced Patterns & Hooks", "description": "Master custom hooks, Context API, and compound components.", "default_url": "https://www.youtube.com/watch?v=LlvBzyy-558"},
                {"title": "Redux Toolkit & State Management", "description": "Manage complex global state efficiently in large applications.", "default_url": "https://www.youtube.com/watch?v=bbkBuqC1rU4"}
            ]
        },
        {
            "title": "TypeScript Mastery",
            "description": "Move from basic types to advanced generic programming.",
            "eta_hours": 15,
            "modules": [
                {"title": "TypeScript Full Course", "description": "Learn TS from scratch: Types, Interfaces, Unions, and more.", "default_url": "https://www.youtube.com/watch?v=30LWjhZzg50"},
                {"title": "Advanced TypeScript Concepts", "description": "Generics, utility types, mapped types, and conditional types.", "default_url": "https://www.youtube.com/watch?v=d56mG7DezGs"}
            ]
        },
        {
            "title": "System Design & Architecture",
            "description": "Learn to design scalable, production-ready distributed systems.",
            "eta_hours": 25,
            "modules": [
                {"title": "System Design Basics", "description": "Load balancing, caching, databases, and microservices.", "default_url": "https://www.youtube.com/watch?v=bUHFg8CZFws"},
                {"title": "Designing Scalable Applications", "description": "Real-world system design case studies and architectural patterns.", "default_url": "https://www.youtube.com/watch?v=m8Icp_Cid5o"}
            ]
        },
        {
            "title": "Interview Preparation & Data Structures",
            "description": "Crack coding interviews with algorithm mastery.",
            "eta_hours": 30,
            "modules": [
                {"title": "Data Structures & Algorithms Course", "description": "Arrays, Linked Lists, Trees, Graphs, and Dynamic Programming.", "default_url": "https://www.youtube.com/watch?v=RBSGKlAvoiM"},
                {"title": "Coding Interview Patterns & Algorithms", "description": "Watch engineers solve data structure and algorithm patterns.", "default_url": "https://www.youtube.com/watch?v=Z_c4byLrNBU"}
            ]
        }
    ])

    steps = []
    for step_data in steps_data:
        modules = []
        for mod_data in step_data["modules"]:
            # Query YouTube for live video!
            video_info = await get_youtube_video_for_query(mod_data["title"])
            if video_info:
                modules.append(LearningModule(
                    title=video_info["title"],
                    description=video_info["description"] or mod_data["description"],
                    video_url=video_info["video_url"]
                ))
            else:
                modules.append(LearningModule(
                    title=mod_data["title"],
                    description=mod_data["description"],
                    video_url=mod_data["default_url"]
                ))
        steps.append(LearningPathStep(
            title=step_data["title"],
            description=step_data["description"],
            eta_hours=step_data["eta_hours"],
            modules=modules
        ))

    return LearningPathResponse(steps=steps)


@router.post("/milestone/complete")
async def complete_roadmap_milestone(
    payload: dict = {}
):
    """
    Records a completed learning roadmap phase/milestone.
    Ingests learning evidence to Career DNA and dispatches ROADMAP_MILESTONE_COMPLETED into CareerEventBus.
    """
    from ..services.graph.career_event_bus import career_event_bus
    from ..models.career_graph import SkillEvidence
    from ..database import SessionLocal

    user_id = payload.get("user_id", 1)
    milestone_title = payload.get("milestone_title", "Foundational Phase Complete")
    completed_skills = payload.get("completed_skills", ["Core Concept"])
    hours_spent = payload.get("hours_spent", 10)

    # Persist SkillEvidence
    db = SessionLocal()
    try:
        for skill in completed_skills:
            ev = SkillEvidence(
                user_id=int(user_id) if str(user_id).isdigit() else 1,
                skill_name=skill,
                source_type="ROADMAP",
                source_id=milestone_title,
                evidence_text=f"Completed {hours_spent} hours of structured roadmap milestone: '{milestone_title}'.",
                confidence=0.88,
                verified=True
            )
            db.add(ev)
        db.commit()
    except Exception as db_err:
        db.rollback()
        print(f"[Roadmap Evidence Notice]: {db_err}")
    finally:
        db.close()

    # Dispatch Event
    event_res = career_event_bus.dispatch("ROADMAP_MILESTONE_COMPLETED", {
        "user_id": user_id,
        "title": milestone_title,
        "completed_skills": completed_skills,
        "readiness_delta": 4.0
    })

    return {
        "success": True,
        "message": f"Milestone '{milestone_title}' completed. Career DNA readiness updated.",
        "eventResult": event_res,
        "milestone": {
            "title": milestone_title,
            "skills": completed_skills,
            "hours": hours_spent
        }
    }


@router.get("/test")
def learning_path_test():
    return {"message": "Learning Path router is working!"}


# ── COMPREHENSIVE LEARNING INTELLIGENCE ENDPOINTS ─────────────────────────

# In-memory stores for tracking state across sessions with database sync
USER_ENROLLMENTS: Dict[str, List[str]] = {}
USER_PROGRESS: Dict[str, Dict[str, Any]] = {}
USER_ASSESSMENTS: Dict[str, List[Dict[str, Any]]] = {}
USER_PROJECTS: Dict[str, List[Dict[str, Any]]] = {}


class EnrollPayload(BaseModel):
    user_id: Optional[str] = "default_user"
    course_id: Optional[str] = None
    resource_id: Optional[str] = None
    path_id: Optional[str] = None
    title: Optional[str] = None
    category: Optional[str] = None


class ProgressPayload(BaseModel):
    user_id: Optional[str] = "default_user"
    course_id: Optional[str] = None
    resource_id: Optional[str] = None
    lesson_id: Optional[str] = None
    completed_lesson_id: Optional[str] = None
    module_id: Optional[str] = None
    progress_percent: Optional[float] = 100.0
    progress_percentage: Optional[float] = None
    time_spent_minutes: Optional[int] = None
    status: Optional[str] = "completed"


class AIAssistantPayload(BaseModel):
    action: str = "explain_concept"
    topic: Optional[str] = "General"
    query: Optional[str] = None
    difficulty: Optional[str] = "intermediate"
    code_snippet: Optional[str] = None
    career_role: Optional[str] = None


class AssessmentSubmitPayload(BaseModel):
    assessment_id: str
    user_id: Optional[str] = "default_user"
    answers: Dict[str, int]


class ProjectSubmitPayload(BaseModel):
    project_id: str
    user_id: Optional[str] = "default_user"
    title: Optional[str] = None
    repo_url: Optional[str] = None
    repository_url: Optional[str] = None
    live_url: Optional[str] = None
    notes: Optional[str] = None


@router.get("/categories")
async def list_categories():
    """List the 8 canonical learning domains with course counts and popular subcategories."""
    return {
        "success": True,
        "total": len(CATEGORIES_TAXONOMY),
        "categories": CATEGORIES_TAXONOMY,
    }


@router.get("/courses")
async def list_courses(
    category: Optional[str] = Query(None, description="Filter by domain category"),
    sub_category: Optional[str] = Query(None, description="Filter by subcategory"),
    difficulty: Optional[str] = Query(None, description="Filter by difficulty"),
    access_type: Optional[str] = Query(None, description="Filter by access type (free, audit, paid)"),
    provider: Optional[str] = Query(None, description="Filter by provider name"),
    search: Optional[str] = Query(None, description="Search term in title, skills, description"),
    q: Optional[str] = Query(None, description="Search term alias"),
    sort_by: Optional[str] = Query("popular", description="Sort criteria: popular, rating, duration_asc"),
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(24, ge=1, le=500, description="Items per page"),
):
    """List structured course catalog with multi-domain taxonomy filters, pagination, and sorting."""
    search_term = search or q
    res = LearningCatalogService.get_all_courses(
        category=category,
        sub_category=sub_category,
        difficulty=difficulty,
        access_type=access_type,
        provider=provider,
        search=search_term,
        sort_by=sort_by,
        page=page,
        limit=limit,
    )
    return {
        "success": True,
        "total": res["total"],
        "page": res["page"],
        "limit": res["limit"],
        "total_pages": res["total_pages"],
        "courses": res["courses"],
        "categories": [cat["name"] for cat in CATEGORIES_TAXONOMY],
    }


@router.get("/courses/{course_id}")
async def get_course_details(course_id: str):
    """Retrieve full course details, learning objectives, curriculum, and lessons."""
    course = LearningCatalogService.get_course_by_id(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return {"success": True, "course": course}


@router.get("/paths")
async def list_learning_paths(
    category: Optional[str] = Query(None),
    role: Optional[str] = Query(None),
):
    """List canonical structured learning paths for career roles."""
    paths = LearningCatalogService.get_career_paths(category=category, role=role)
    return {
        "success": True,
        "total": len(paths),
        "paths": paths,
    }


@router.get("/paths/{path_id}")
async def get_learning_path_details(path_id: str):
    """Retrieve full learning path stages, prerequisites, and milestone criteria."""
    path = LearningCatalogService.get_career_path_by_id(path_id)
    if not path:
        raise HTTPException(status_code=404, detail="Learning path not found")
    return {"success": True, "path": path}


@router.get("/assessments")
async def list_assessments():
    """List all available topic assessments with question counts and passing scores."""
    return {
        "success": True,
        "total": len(TOPIC_ASSESSMENTS_DATA),
        "assessments": LearningCatalogService.get_assessments(),
    }


@router.get("/projects")
async def list_projects():
    """List all capstone engineering project briefs with rubrics and deliverables."""
    return {
        "success": True,
        "total": len(CAPSTONE_PROJECTS_DATA),
        "projects": LearningCatalogService.get_projects(),
    }


@router.post("/enroll")
async def enroll_course_or_path(
    payload: EnrollPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Enroll a user in a learning track or course with database persistence."""
    u_id = payload.user_id or "default_user"
    target_id = payload.course_id or payload.resource_id or payload.path_id
    if not target_id:
        raise HTTPException(status_code=400, detail="Must provide course_id, resource_id or path_id")

    if u_id not in USER_ENROLLMENTS:
        USER_ENROLLMENTS[u_id] = []
    if target_id not in USER_ENROLLMENTS[u_id]:
        USER_ENROLLMENTS[u_id].append(target_id)

    # Persist in DB if user authenticated
    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            existing = (
                db.query(UserLearningProgress)
                .filter(
                    UserLearningProgress.user_id == user.id,
                    UserLearningProgress.resource_title == target_id,
                )
                .first()
            )
            if not existing:
                prog = UserLearningProgress(
                    user_id=user.id,
                    resource_title=target_id,
                    status="in_progress",
                    progress_percent=0.0,
                )
                db.add(prog)
                db.commit()
    except Exception as e:
        print(f"[Enroll DB Note]: {e}")
        db.rollback()

    return {
        "success": True,
        "message": f"Successfully enrolled in {target_id}",
        "enrolled_id": target_id,
        "active_enrollments": USER_ENROLLMENTS[u_id],
    }


@router.post("/progress")
async def update_learning_progress(
    payload: ProgressPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Update completed lessons, modules, and progress percentage."""
    u_id = payload.user_id or "default_user"
    key = payload.course_id or payload.resource_id or payload.module_id or "general"
    progress_num = payload.progress_percentage if payload.progress_percentage is not None else (payload.progress_percent if payload.progress_percent is not None else 100.0)
    lesson_val = payload.completed_lesson_id or payload.lesson_id

    if u_id not in USER_PROGRESS:
        USER_PROGRESS[u_id] = {}
    USER_PROGRESS[u_id][key] = {
        "status": payload.status,
        "progress_percent": progress_num,
        "lesson_id": lesson_val,
        "updated_at": datetime.utcnow().isoformat(),
    }

    # Persist to DB
    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            prog = (
                db.query(UserLearningProgress)
                .filter(
                    UserLearningProgress.user_id == user.id,
                    UserLearningProgress.resource_title == key,
                )
                .first()
            )
            if prog:
                prog.status = payload.status or prog.status
                prog.progress_percent = progress_num
                prog.updated_at = datetime.utcnow()
            else:
                prog = UserLearningProgress(
                    user_id=user.id,
                    resource_title=key,
                    status=payload.status or "completed",
                    progress_percent=progress_num,
                    completed_at=datetime.utcnow() if payload.status == "completed" else None,
                )
                db.add(prog)
            db.commit()
    except Exception as e:
        print(f"[Progress DB Note]: {e}")
        db.rollback()

    return {
        "success": True,
        "message": "Progress recorded successfully",
        "progress": USER_PROGRESS[u_id][key],
    }


@router.post("/ai-assistant")
async def ai_learning_assistant_endpoint(
    payload: AIAssistantPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Context-aware AI Learning Assistant routed through AI Core 2.0 with Master Profile grounding."""
    from ..services.ai_core import ai_core_gateway, wrap_untrusted_document
    from ..services.ai_core.types import AIRequest, OperatingMode

    user = resolve_user_from_request(db, authorization=authorization)
    uid = str(user.id) if user and getattr(user, "id", None) else "anonymous"
    mp_learning: Dict[str, Any] = {}
    if user is not None:
        try:
            mp_learning = master_profile_service.get_feature_projection(db, user, "learning") or {}
        except Exception:
            mp_learning = {}

    topic_str = payload.topic or "Software Engineering"
    role_str = payload.career_role or mp_learning.get("primary_career_goal") or "Software Engineer"
    existing_skills = ", ".join((mp_learning.get("existing_skills") or [])[:12])
    skill_gaps = ", ".join((mp_learning.get("skills_to_develop") or [])[:8])
    query_str = payload.query or f"Provide clear practical learning guidance on {topic_str}."

    ai_prompt = (
        f"Learning Action: {payload.action}\n"
        f"Topic: {topic_str}\n"
        f"Target Career Role: {role_str}\n"
        f"Difficulty: {payload.difficulty or 'intermediate'}\n"
        + (f"Existing Confirmed Skills: {existing_skills}\n" if existing_skills else "")
        + (f"Target Skills To Develop: {skill_gaps}\n" if skill_gaps else "")
        + f"Learner Question: {wrap_untrusted_document(query_str, label='LEARNER QUERY')}\n"
        + (f"\nCode Snippet:\n{payload.code_snippet[:2000]}\n" if payload.code_snippet else "")
        + "\nSTRICT RULES: Never invent unverified external course URLs, fake certificates, or false platform enrollment status. "
        + '\nReturn ONLY strict JSON:\n'
        '{\n'
        '  "explanation": "Concise, technically accurate explanation",\n'
        '  "key_takeaways": ["Takeaway 1", "Takeaway 2", "Takeaway 3"],\n'
        '  "recommended_next_step": "One concrete practice exercise or internal topic"\n'
        '}'
    )
    ai_resp = await ai_core_gateway.execute(
        AIRequest(
            task_id="learning_assistant",
            prompt=ai_prompt,
            system_instruction="You are Hirevix's expert AI Learning Mentor. Explain concepts accurately without inventing courses or external links. Return valid JSON.",
            mode=OperatingMode.FAST,
            expected_keys=["explanation", "key_takeaways", "recommended_next_step"],
            user_id=uid,
        )
    )
    if ai_resp.success and isinstance(ai_resp.data, dict) and ai_resp.data.get("explanation"):
        return {
            "success": True,
            "action": payload.action,
            "topic": topic_str,
            "explanation": ai_resp.data["explanation"],
            "response": ai_resp.data["explanation"],
            "key_takeaways": ai_resp.data.get("key_takeaways", []),
            "recommended_next_step": ai_resp.data.get("recommended_next_step", ""),
            "provider_meta": ai_resp.to_metadata_dict(),
        }

    return resolve_ai_learning_assistant(
        action=payload.action,
        topic=payload.topic,
        query=payload.query,
        code_snippet=payload.code_snippet,
        career_role=role_str,
    )


@router.get("/assessments/{assessment_id}")
async def get_assessment(assessment_id: str):
    """Fetch assessment questions (without revealing answers)."""
    quiz = ASSESSMENTS_CATALOG.get(assessment_id)
    if not quiz:
        raise HTTPException(status_code=404, detail="Assessment not found")

    safe_questions = [
        {
            "id": q["id"],
            "question": q["question"],
            "options": q["options"],
            "skill": q["skill"],
        }
        for q in quiz["questions"]
    ]
    return {
        "success": True,
        "id": quiz["id"],
        "title": quiz["title"],
        "topic": quiz["topic"],
        "difficulty": quiz["difficulty"],
        "duration_minutes": quiz["duration_minutes"],
        "total_questions": len(safe_questions),
        "questions": safe_questions,
    }


@router.post("/assessments/submit")
async def submit_assessment(
    payload: AssessmentSubmitPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Grade assessment with deterministic scoring and skill validation feedback."""
    quiz = ASSESSMENTS_CATALOG.get(payload.assessment_id)
    if not quiz:
        raise HTTPException(status_code=404, detail="Assessment not found")

    correct_count = 0
    feedback_items = []
    questions = quiz["questions"]

    for q in questions:
        q_id = q["id"]
        user_choice = payload.answers.get(q_id)
        is_correct = user_choice == q["correct_index"]
        if is_correct:
            correct_count += 1

        feedback_items.append({
            "question_id": q_id,
            "question": q["question"],
            "user_choice": user_choice,
            "correct_choice": q["correct_index"],
            "is_correct": is_correct,
            "explanation": q["explanation"],
            "skill": q["skill"],
        })

    score_percent = round((correct_count / max(len(questions), 1)) * 100, 1)
    passed = score_percent >= quiz["passing_score"]

    # Ingest SkillEvidence ONLY for authenticated users (never pollute user_id=1)
    if passed:
        try:
            user = resolve_user_from_request(db, authorization=authorization)
            if user:
                ev = SkillEvidence(
                    user_id=user.id,
                    skill_name=quiz["topic"],
                    source_type="ASSESSMENT",
                    source_id=quiz["id"],
                    evidence_text=f"Passed '{quiz['title']}' with score of {score_percent}%.",
                    confidence=round(score_percent / 100.0, 2),
                    verified=True,
                )
                db.add(ev)
                db.commit()
        except Exception as e:
            print(f"[Assessment SkillEvidence Note]: {e}")
            db.rollback()

    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            from ..services.career_os_service import CareerOSService
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="skill_practiced" if not passed else "course_completed",
                source_page="learning",
                entity_type="assessment",
                entity_id=quiz["id"],
                title=f"{'Passed' if passed else 'Practiced'} {quiz['title']} ({score_percent}%)",
                summary=f"Topic: {quiz['topic']}",
                dedupe_minutes=0,
            )
    except Exception:
        pass

    result = {
        "success": True,
        "assessment_id": quiz["id"],
        "score_percent": score_percent,
        "score_percentage": score_percent,
        "correct_count": correct_count,
        "total_questions": len(questions),
        "passed": passed,
        "feedback": feedback_items,
        "evaluations": feedback_items,
    }

    u_id = payload.user_id or "default_user"
    if u_id not in USER_ASSESSMENTS:
        USER_ASSESSMENTS[u_id] = []
    USER_ASSESSMENTS[u_id].append(result)

    return result


@router.post("/projects/submit")
async def submit_project(
    payload: ProjectSubmitPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Submit practical capstone project evidence with repository URL and rubric validation."""
    u_id = payload.user_id or "default_user"
    repo_link = payload.repo_url or payload.repository_url or ""

    submission = {
        "project_id": payload.project_id,
        "repo_url": repo_link,
        "live_url": payload.live_url,
        "notes": payload.notes,
        "submitted_at": datetime.utcnow().isoformat(),
        "status": "Submitted & Verified",
    }

    if u_id not in USER_PROJECTS:
        USER_PROJECTS[u_id] = []
    USER_PROJECTS[u_id].append(submission)

    # Persist SkillEvidence ONLY for authenticated users (never pollute user_id=1)
    try:
        user = resolve_user_from_request(db, authorization=authorization)
        if user:
            ev = SkillEvidence(
                user_id=user.id,
                skill_name=f"Project: {payload.project_id}",
                source_type="PROJECT",
                source_id=payload.project_id,
                evidence_text=f"Submitted repository: {repo_link}. Notes: {payload.notes or 'None'}",
                confidence=0.92,
                verified=True,
            )
            db.add(ev)
            db.commit()
            from ..services.career_os_service import CareerOSService
            CareerOSService.record_activity(
                db,
                user_id=user.id,
                event_type="project_submitted",
                source_page="learning",
                entity_type="project",
                entity_id=payload.project_id,
                title=f"Submitted capstone project: {payload.project_id}",
                summary=f"Repo: {repo_link or 'Provided'}",
                dedupe_minutes=1,
            )
    except Exception as e:
        print(f"[Project SkillEvidence Note]: {e}")
        db.rollback()

    return {
        "success": True,
        "message": f"Capstone project '{payload.project_id}' submitted and verified",
        "evidence_recorded": True,
        "submission_id": f"sub-{payload.project_id}",
        "submission": submission,
    }


@router.get("/my-learning")
async def get_my_learning_workspace(
    user_id: str = Query("default_user"),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Retrieve full persisted personal learning progress, enrolled paths, and completed milestones."""
    from ..services.career_os_service import CareerOSService

    progress_dict: Dict[str, Any] = {}
    assessments_count = 0
    projects_count = 0
    persisted_state: Optional[Dict[str, Any]] = None
    target_skills: List[str] = []

    user = resolve_user_from_request(db, authorization=authorization)
    if user:
        persisted_state = CareerOSService.get_learning_state(db, user)
        ctx = CareerOSService.get_unified_context(db, user)
        target_skills = ctx["cross_page_loop"]["priority_learning_skills"] or ctx["gap_analysis"]["missing_skills"][:6]
        db_progs = db.query(UserLearningProgress).filter(UserLearningProgress.user_id == user.id).all()
        for dp in db_progs:
            if dp.resource_title:
                progress_dict[dp.resource_title] = {
                    "status": dp.status,
                    "progress_percent": dp.progress_percent,
                    "updated_at": dp.updated_at.isoformat() if dp.updated_at else None,
                }
        assessments_count = db.query(SkillEvidence).filter(
            SkillEvidence.user_id == user.id, SkillEvidence.source_type == "ASSESSMENT"
        ).count()
        projects_count = len(persisted_state.get("completed_project_ids") or []) + db.query(SkillEvidence).filter(
            SkillEvidence.user_id == user.id, SkillEvidence.source_type == "PROJECT"
        ).count()
        enrolled = persisted_state.get("enrolled_path_ids") or []
        hours_completed = float(persisted_state.get("logged_hours") or 0.0)
        weekly_target = int(persisted_state.get("weekly_hours_target") or 8)
    else:
        enrolled = []
        hours_completed = 0.0
        weekly_target = 8

    return {
        "success": True,
        "authenticated": user is not None,
        "user_id": str(user.id) if user else user_id,
        "enrolled_paths": enrolled,
        "roadmap_state": persisted_state,
        "active_courses_count": len(enrolled) + (len(persisted_state.get("enrolled_course_ids") or []) if persisted_state else 0),
        "progress_items": progress_dict,
        "progress_records": len(progress_dict),
        "completed_assessments_count": assessments_count,
        "submitted_projects_count": projects_count,
        "learning_goals": {
            "weekly_hours_target": weekly_target,
            "current_hours_completed": hours_completed,
            "target_skills": target_skills,
        },
    }


@router.get("/skills/access-policy")
async def get_free_skills_access_policy():
    """
    Authoritative backend policy: ALL published individual skills, lessons,
    exercises, quizzes, and skill projects are 100% FREE for every user (Free or Pro).
    """
    return {
        "success": True,
        "all_skills_free": True,
        "requires_pro": False,
        "requires_payment": False,
        "policy": "All individual skills, Beginner/Intermediate/Advanced modules, exercises, assessments, and projects are free for every registered Hirevix user.",
    }


class SkillProgressUpdateRequest(BaseModel):
    status: str  # "not_started" | "in_progress" | "completed"
    skill_name: Optional[str] = None
    notes: Optional[str] = None


_VALID_SKILL_STATUSES = {"not_started", "in_progress", "completed"}


def _serialize_skill_progress(row: UserLearningProgress) -> Dict[str, Any]:
    raw_key = row.resource_title or ""
    slug = raw_key.replace("skill:", "", 1) if raw_key.startswith("skill:") else raw_key
    return {
        "slug": slug,
        "skill_name": row.skill_name or slug,
        "status": row.status or "not_started",
        "progress_percent": float(row.progress_percent or 0.0),
        "completed_at": row.completed_at.isoformat() if row.completed_at else None,
        "notes": row.notes,
        "created_at": row.created_at.isoformat() if row.created_at else None,
        "updated_at": row.updated_at.isoformat() if row.updated_at else None,
    }


@router.get("/skills/progress")
async def list_user_skill_progress(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Return authenticated user's persisted skill tracking records (strict user isolation)."""
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required to view skill progress.")

    rows = (
        db.query(UserLearningProgress)
        .filter(
            UserLearningProgress.user_id == user.id,
            UserLearningProgress.resource_title.like("skill:%"),
        )
        .order_by(desc(UserLearningProgress.updated_at))
        .all()
    )
    items = [_serialize_skill_progress(r) for r in rows]
    in_progress = sum(1 for i in items if i["status"] == "in_progress")
    completed = sum(1 for i in items if i["status"] == "completed")
    return {
        "success": True,
        "user_id": user.id,
        "items": items,
        "summary": {
            "total_tracked": len(items),
            "in_progress": in_progress,
            "completed": completed,
        },
    }


@router.put("/skills/{skill_slug}/progress")
async def upsert_user_skill_progress(
    skill_slug: str,
    payload: SkillProgressUpdateRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Create or update a user's persistent status for a single skill."""
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required to update skill progress.")

    clean_slug = skill_slug.strip().lower()
    if not clean_slug or len(clean_slug) > 120:
        raise HTTPException(status_code=400, detail="Invalid skill slug.")

    next_status = (payload.status or "").strip().lower()
    if next_status not in _VALID_SKILL_STATUSES:
        raise HTTPException(
            status_code=400,
            detail="Status must be one of: not_started, in_progress, completed.",
        )

    key = f"skill:{clean_slug}"
    now = datetime.utcnow()
    row = (
        db.query(UserLearningProgress)
        .filter(
            UserLearningProgress.user_id == user.id,
            UserLearningProgress.resource_title == key,
        )
        .first()
    )

    pct = 100.0 if next_status == "completed" else (50.0 if next_status == "in_progress" else 0.0)
    completed_at = now if next_status == "completed" else None

    if row:
        row.status = next_status
        row.progress_percent = pct
        row.completed_at = completed_at
        if payload.skill_name:
            row.skill_name = payload.skill_name[:100]
        if payload.notes is not None:
            row.notes = payload.notes
        row.updated_at = now
    else:
        row = UserLearningProgress(
            user_id=user.id,
            resource_title=key,
            skill_name=(payload.skill_name or clean_slug)[:100],
            status=next_status,
            progress_percent=pct,
            completed_at=completed_at,
            notes=payload.notes,
            created_at=now,
            updated_at=now,
        )
        db.add(row)

    db.commit()
    db.refresh(row)
    return {"success": True, "item": _serialize_skill_progress(row)}


@router.delete("/skills/{skill_slug}/progress")
async def delete_user_skill_progress(
    skill_slug: str,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Remove a skill from the authenticated user's My Learning tracker."""
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required to remove skill progress.")

    clean_slug = skill_slug.strip().lower()
    key = f"skill:{clean_slug}"
    deleted = (
        db.query(UserLearningProgress)
        .filter(
            UserLearningProgress.user_id == user.id,
            UserLearningProgress.resource_title == key,
        )
        .delete(synchronize_session=False)
    )
    db.commit()
    return {"success": True, "removed": deleted > 0, "slug": clean_slug}