"""
Hirevix Learning Intelligence Service — Catalog, Adaptive Paths & Assessment Engine.
Re-exports the verified 125-course catalog, 12 career paths, 12 assessments, and 12 capstone projects.
"""

from typing import Dict, List, Any, Optional
from datetime import datetime

from .catalog_service import (
    ALL_COURSES,
    COURSE_BY_ID,
    CATEGORIES_TAXONOMY,
    LearningCatalogService,
    resolve_ai_learning_assistant,
)
from .catalog_data.assessments_and_projects import (
    CAREER_PATHS_DATA,
    TOPIC_ASSESSMENTS_DATA,
    CAPSTONE_PROJECTS_DATA,
)

# Canonical aliases for backward compatibility across backend routes and tests
CANONICAL_COURSES: List[Dict[str, Any]] = ALL_COURSES
CANONICAL_PATHS: List[Dict[str, Any]] = CAREER_PATHS_DATA
ASSESSMENTS_CATALOG: Dict[str, Dict[str, Any]] = TOPIC_ASSESSMENTS_DATA
CAPSTONE_PROJECTS: List[Dict[str, Any]] = CAPSTONE_PROJECTS_DATA
