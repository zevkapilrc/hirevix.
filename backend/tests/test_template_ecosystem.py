"""Backend verification tests for the 110+ Templates Ecosystem & Pricing Plans."""

import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.core.plans import PLANS, get_plan, get_plan_price
from app.services.template_catalog_service import (
    RESUME_SPECS,
    COVER_LETTER_SPECS,
    BRANDING_SPECS,
    JD_SPECS,
    _build_seed_items,
    TemplateCatalogService,
)


def test_pricing_tiers_include_99_monthly_and_950_annual():
    assert get_plan_price("PRO_99") == 99.0
    assert get_plan_price("PRO_950") == 950.0
    annual = get_plan("annual")
    assert annual["id"] == "PRO_950"
    assert annual["discount_percent"] == 20
    assert annual["original_price"] == 1188.0


def test_110_plus_unique_templates_catalog():
    assert len(RESUME_SPECS) >= 40
    assert len(COVER_LETTER_SPECS) >= 25
    assert len(BRANDING_SPECS) >= 20
    assert len(JD_SPECS) >= 25

    items = _build_seed_items()
    assert len(items) >= 110
    ids = [it["id"] for it in items]
    assert len(set(ids)) == len(ids)

    # Branding assets never falsely claim an ATS score
    for it in items:
        if it["category"] == "branding":
            assert it["ats_score"] is None
            assert it["is_ats_compatible"] is False
