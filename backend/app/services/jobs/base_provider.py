"""
Base Job Provider Interface V4.0
Defines the standardized interface for all job data providers
(Adzuna, JSearch, Active Jobs DB, and extensible future providers).
"""

from abc import ABC, abstractmethod
import os
from pathlib import Path
from typing import List, Optional, Dict, Any
from dotenv import load_dotenv

# Load backend/.env first as authoritative server config; never let frontend/.env.local override backend keys.
_BACKEND_DIR = Path(__file__).resolve().parent.parent.parent.parent
_ROOT_DIR = _BACKEND_DIR.parent
load_dotenv(_BACKEND_DIR / ".env", override=False)
load_dotenv(_ROOT_DIR / ".env", override=False)

from .models import NormalizedJob


class BaseJobProvider(ABC):
    """Abstract interface for all job aggregation providers."""

    @property
    @abstractmethod
    def name(self) -> str:
        """Provider identifier name (e.g. 'adzuna', 'jsearch', 'active_jobs_db')."""
        pass

    @property
    @abstractmethod
    def display_name(self) -> str:
        """Human-readable provider name (e.g. 'Adzuna API', 'JSearch RapidAPI')."""
        pass

    @property
    @abstractmethod
    def is_configured(self) -> bool:
        """Check if API credentials and prerequisites are configured."""
        pass

    @abstractmethod
    async def fetch_jobs(
        self,
        query: str,
        location: str = "India",
        country: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
        remote_only: bool = False,
        category: Optional[str] = None,
    ) -> List[NormalizedJob]:
        """
        Fetch, normalize, and return a list of NormalizedJob items.
        Must handle its own error isolation and return [] gracefully on failure.
        """
        pass
