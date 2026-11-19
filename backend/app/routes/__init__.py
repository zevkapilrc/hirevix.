from . import (
    admin,
    analytics,
    auth,
    chatbot,
    gamification,
    interview,
    learning_path,
    notifications,
    progress,
    recommendations,
)

# V1 resume routes are imported separately in main.py
from .v1 import resume as resume_v1

__all__ = [
    "admin",
    "analytics",
    "auth",
    "chatbot",
    "gamification",
    "interview",
    "learning_path",
    "notifications",
    "progress",
    "recommendations",
    "resume_v1",
]
