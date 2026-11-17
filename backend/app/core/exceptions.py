"""
Hirevix Enterprise Exception Hierarchy V1.0.
Provides structured, categorized exceptions for the entire platform.
All exceptions carry machine-readable error codes and user-safe messages.
"""

from typing import Any, Dict, Optional


class HirevixError(Exception):
    """Base exception for all Hirevix application errors."""

    status_code: int = 500
    error_code: str = "INTERNAL_ERROR"
    detail: str = "An unexpected error occurred."

    def __init__(
        self,
        detail: Optional[str] = None,
        error_code: Optional[str] = None,
        status_code: Optional[int] = None,
        context: Optional[Dict[str, Any]] = None,
    ):
        self.detail = detail or self.__class__.detail
        self.error_code = error_code or self.__class__.error_code
        self.status_code = status_code or self.__class__.status_code
        self.context = context or {}
        super().__init__(self.detail)

    def to_response(self) -> Dict[str, Any]:
        """Serialize to API error response format."""
        return {
            "error": {
                "code": self.error_code,
                "message": self.detail,
                "status": self.status_code,
            }
        }


# ── Authentication & Authorization ──────────────────────────────────

class AuthenticationError(HirevixError):
    status_code = 401
    error_code = "AUTHENTICATION_FAILED"
    detail = "Authentication required."


class InvalidCredentialsError(AuthenticationError):
    error_code = "INVALID_CREDENTIALS"
    detail = "Invalid email, phone, or password."


class TokenExpiredError(AuthenticationError):
    error_code = "TOKEN_EXPIRED"
    detail = "Authentication token has expired."


class AuthorizationError(HirevixError):
    status_code = 403
    error_code = "AUTHORIZATION_DENIED"
    detail = "You do not have permission to perform this action."


class RateLimitExceededError(HirevixError):
    status_code = 429
    error_code = "RATE_LIMIT_EXCEEDED"
    detail = "Too many requests. Please try again later."


# ── Validation ──────────────────────────────────────────────────────

class ValidationError(HirevixError):
    status_code = 422
    error_code = "VALIDATION_ERROR"
    detail = "Request validation failed."


class FileValidationError(ValidationError):
    error_code = "FILE_VALIDATION_ERROR"
    detail = "Uploaded file is invalid."


class FileTooLargeError(FileValidationError):
    error_code = "FILE_TOO_LARGE"
    detail = "Uploaded file exceeds the maximum allowed size."


class UnsupportedFileTypeError(FileValidationError):
    error_code = "UNSUPPORTED_FILE_TYPE"
    detail = "File type is not supported. Accepted: PDF, DOCX, DOC, TXT."


class CorruptedFileError(FileValidationError):
    error_code = "CORRUPTED_FILE"
    detail = "The uploaded file appears to be corrupted or unreadable."


# Alias for backwards compatibility — existing routes import ParsingError
class ParsingError(HirevixError):
    status_code = 500
    error_code = "PARSING_ERROR"
    detail = "Failed to parse the provided content."



# ── Resource Errors ─────────────────────────────────────────────────

class NotFoundError(HirevixError):
    status_code = 404
    error_code = "NOT_FOUND"
    detail = "The requested resource was not found."


class UserNotFoundError(NotFoundError):
    error_code = "USER_NOT_FOUND"
    detail = "User not found."


class ResumeNotFoundError(NotFoundError):
    error_code = "RESUME_NOT_FOUND"
    detail = "Resume not found."


class JobNotFoundError(NotFoundError):
    error_code = "JOB_NOT_FOUND"
    detail = "Job not found."


class ConflictError(HirevixError):
    status_code = 409
    error_code = "CONFLICT"
    detail = "Resource conflict."


class DuplicateResourceError(ConflictError):
    error_code = "DUPLICATE_RESOURCE"
    detail = "A resource with this identifier already exists."


# ── AI & External Service Errors ────────────────────────────────────

class AIServiceError(HirevixError):
    status_code = 502
    error_code = "AI_SERVICE_ERROR"
    detail = "AI service is temporarily unavailable."


class AIQuotaExceededError(AIServiceError):
    error_code = "AI_QUOTA_EXCEEDED"
    detail = "AI service quota exceeded. Using fallback."


class AIResponseValidationError(AIServiceError):
    status_code = 500
    error_code = "AI_RESPONSE_INVALID"
    detail = "AI response did not match expected schema."


class ExternalServiceError(HirevixError):
    status_code = 502
    error_code = "EXTERNAL_SERVICE_ERROR"
    detail = "An external service is temporarily unavailable."


class JobProviderError(ExternalServiceError):
    error_code = "JOB_PROVIDER_ERROR"
    detail = "Job search provider is temporarily unavailable."


# ── Resume Processing ──────────────────────────────────────────────

class ResumeProcessingError(HirevixError):
    status_code = 500
    error_code = "RESUME_PROCESSING_ERROR"
    detail = "Failed to process the resume."


class ResumeParsingError(ResumeProcessingError):
    error_code = "RESUME_PARSING_ERROR"
    detail = "Failed to parse the resume content."


class ResumeAnalysisError(ResumeProcessingError):
    error_code = "RESUME_ANALYSIS_ERROR"
    detail = "Failed to analyze the resume."


# ── Career Intelligence ─────────────────────────────────────────────

class CareerIntelligenceError(HirevixError):
    status_code = 500
    error_code = "CAREER_INTELLIGENCE_ERROR"
    detail = "Career intelligence processing failed."


# ── Database ────────────────────────────────────────────────────────

class DatabaseError(HirevixError):
    status_code = 500
    error_code = "DATABASE_ERROR"
    detail = "A database error occurred."


# ── Feature Flags ───────────────────────────────────────────────────

class FeatureDisabledError(HirevixError):
    status_code = 403
    error_code = "FEATURE_DISABLED"
    detail = "This feature is currently disabled."
