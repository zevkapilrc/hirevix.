"""
HIREVIX Pipeline State Machine V1.0.
Defines the explicit state machine for resume processing,
with real timestamps, error tracking, and DB persistence hooks.
"""

import time
import uuid
from enum import Enum
from typing import Dict, List, Optional, Any
from dataclasses import dataclass, field


class PipelineStage(str, Enum):
    """Explicit state machine stages for resume processing.
    Each document transitions through these stages sequentially,
    with failure branches at each stage.
    """
    UPLOADED = "UPLOADED"
    VALIDATING = "VALIDATING"
    PARSING = "PARSING"
    OCR_FALLBACK = "OCR_FALLBACK"
    STRUCTURED_EXTRACTION = "STRUCTURED_EXTRACTION"
    EVIDENCE_VERIFICATION = "EVIDENCE_VERIFICATION"
    ATS_SCORING = "ATS_SCORING"
    AI_ANALYSIS = "AI_ANALYSIS"
    REPORT_GENERATION = "REPORT_GENERATION"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"
    CANCELLED = "CANCELLED"


# Valid transitions define which states can lead to which
VALID_TRANSITIONS: Dict[PipelineStage, List[PipelineStage]] = {
    PipelineStage.UPLOADED: [PipelineStage.VALIDATING, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.VALIDATING: [PipelineStage.PARSING, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.PARSING: [PipelineStage.OCR_FALLBACK, PipelineStage.STRUCTURED_EXTRACTION, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.OCR_FALLBACK: [PipelineStage.STRUCTURED_EXTRACTION, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.STRUCTURED_EXTRACTION: [PipelineStage.EVIDENCE_VERIFICATION, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.EVIDENCE_VERIFICATION: [PipelineStage.ATS_SCORING, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.ATS_SCORING: [PipelineStage.AI_ANALYSIS, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.AI_ANALYSIS: [PipelineStage.REPORT_GENERATION, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.REPORT_GENERATION: [PipelineStage.COMPLETED, PipelineStage.FAILED, PipelineStage.CANCELLED],
    PipelineStage.COMPLETED: [],
    PipelineStage.FAILED: [],
    PipelineStage.CANCELLED: [],
}


@dataclass
class StageRecord:
    """Telemetry record for a single pipeline stage execution."""
    stage: str
    status: str  # "SUCCESS", "FAILED", "SKIPPED"
    start_time: float
    end_time: float = 0.0
    duration_ms: float = 0.0
    confidence: float = 0.0
    error_message: Optional[str] = None
    warnings: List[str] = field(default_factory=list)
    metadata: Dict[str, Any] = field(default_factory=dict)

    def complete(self, status: str = "SUCCESS", confidence: float = 100.0, error: Optional[str] = None):
        self.end_time = time.time()
        self.duration_ms = round((self.end_time - self.start_time) * 1000, 2)
        self.status = status
        self.confidence = confidence
        self.error_message = error

    def to_dict(self) -> Dict[str, Any]:
        return {
            "stage": self.stage,
            "status": self.status,
            "startTime": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(self.start_time)),
            "endTime": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(self.end_time)) if self.end_time else None,
            "durationMs": self.duration_ms,
            "confidence": self.confidence,
            "errors": [self.error_message] if self.error_message else [],
            "warnings": self.warnings,
            "metadata": self.metadata,
        }


class ResumePipelineTracker:
    """Tracks the state machine for a single resume processing job.
    
    Each instance is created per-request (never shared across requests).
    Enforces valid state transitions and records real telemetry.
    """

    def __init__(
        self,
        resume_id: str,
        request_id: str,
        user_id: Optional[str] = None,
        upload_session_id: Optional[str] = None,
    ):
        self.resume_id = resume_id
        self.request_id = request_id
        self.user_id = user_id
        self.upload_session_id = upload_session_id or f"session_{uuid.uuid4().hex[:12]}"

        self.current_stage = PipelineStage.UPLOADED
        self.stage_history: List[StageRecord] = []
        self._active_record: Optional[StageRecord] = None
        self.created_at = time.time()
        self.completed_at: Optional[float] = None
        self.error_reason: Optional[str] = None
        self.extraction_confidence: float = 0.0

    def begin_stage(self, stage: PipelineStage, **metadata) -> StageRecord:
        """Start tracking a new pipeline stage. Validates transition."""
        if stage not in VALID_TRANSITIONS.get(self.current_stage, []):
            raise ValueError(
                f"Invalid pipeline transition: {self.current_stage.value} → {stage.value}. "
                f"Valid targets: {[s.value for s in VALID_TRANSITIONS.get(self.current_stage, [])]}"
            )

        # Complete any active stage
        if self._active_record and self._active_record.end_time == 0.0:
            self._active_record.complete("SUCCESS")

        self.current_stage = stage
        record = StageRecord(
            stage=stage.value,
            status="RUNNING",
            start_time=time.time(),
            metadata=metadata,
        )
        self._active_record = record
        self.stage_history.append(record)
        return record

    def complete_stage(
        self,
        status: str = "SUCCESS",
        confidence: float = 100.0,
        error: Optional[str] = None,
    ):
        """Complete the current active stage."""
        if self._active_record:
            self._active_record.complete(status, confidence, error)

        if status == "FAILED" and error:
            self.error_reason = error

    def fail(self, error_message: str):
        """Transition to FAILED terminal state."""
        self.complete_stage("FAILED", 0.0, error_message)
        self.current_stage = PipelineStage.FAILED
        self.error_reason = error_message
        self.completed_at = time.time()

    def complete(self, extraction_confidence: float = 95.0):
        """Transition to COMPLETED terminal state."""
        self.complete_stage("SUCCESS", extraction_confidence)
        self.current_stage = PipelineStage.COMPLETED
        self.extraction_confidence = extraction_confidence
        self.completed_at = time.time()

    @property
    def is_terminal(self) -> bool:
        return self.current_stage in (PipelineStage.COMPLETED, PipelineStage.FAILED, PipelineStage.CANCELLED)

    @property
    def total_duration_ms(self) -> float:
        if self.completed_at:
            return round((self.completed_at - self.created_at) * 1000, 2)
        return round((time.time() - self.created_at) * 1000, 2)

    def get_completed_stages(self) -> List[str]:
        return [r.stage for r in self.stage_history if r.status == "SUCCESS"]

    def get_failed_stages(self) -> List[str]:
        return [r.stage for r in self.stage_history if r.status == "FAILED"]

    def to_status_dict(self) -> Dict[str, Any]:
        """Public-facing status payload for frontend polling."""
        return {
            "resumeId": self.resume_id,
            "requestId": self.request_id,
            "uploadSessionId": self.upload_session_id,
            "currentStage": self.current_stage.value,
            "isComplete": self.current_stage == PipelineStage.COMPLETED,
            "isFailed": self.current_stage == PipelineStage.FAILED,
            "errorReason": self.error_reason,
            "extractionConfidence": self.extraction_confidence,
            "totalDurationMs": self.total_duration_ms,
            "completedStages": self.get_completed_stages(),
            "failedStages": self.get_failed_stages(),
            "stageHistory": [r.to_dict() for r in self.stage_history],
        }

    def to_execution_logs(self) -> List[Dict[str, Any]]:
        """Backward-compatible execution_logs format for the orchestrator response."""
        return [r.to_dict() for r in self.stage_history]
