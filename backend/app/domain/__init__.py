"""
Hirevix Pluggable Domain Intelligence Package.
Provides pluggable, domain-specific intelligence without hardcoding isolated prompts:
- Engineering (Mechanical, CSE, ECE, EEE, Civil, etc.)
- Healthcare & Nursing (Clinical Nursing, Healthcare Operations, Medical Coding, Healthcare Analytics)
- Commerce & Finance (Accounting, Financial Analyst, Business Analyst, Banking)
- Science, Law, Design, Agriculture, etc.
"""

from .domain_registry import domain_registry, BaseDomainIntelligence

__all__ = ["domain_registry", "BaseDomainIntelligence"]
