"""
Unit tests for Hirevix Pricing Plan Configuration and Alias Resolution.
Verifies server-side authoritative pricing for:
- FREE (₹0)
- PRO_99 (₹99 / month)
- ENTERPRISE_149 (₹149 / member / month)
- PRO_199 (₹199 / year)
"""

import pytest
from app.core.plans import PLANS, PlanTier, get_plan, get_plan_price, normalize_plan_id


def test_free_plan_configuration():
    free = get_plan("free")
    assert free["id"] == PlanTier.FREE.value
    assert free["price"] == 0.0
    assert free["currency"] == "INR"
    assert free["is_paid"] is False
    assert len(free["features"]) >= 4


def test_pro_99_plan_configuration():
    pro = get_plan("pro")
    assert pro["id"] == PlanTier.PRO_99.value
    assert pro["price"] == 99.0
    assert pro["currency"] == "INR"
    assert pro["billing_interval"] == "monthly"
    assert pro["duration_days"] == 30
    assert pro["is_paid"] is True
    assert get_plan_price("pro_99") == 99.0
    assert get_plan_price("monthly") == 99.0


def test_enterprise_149_plan_configuration():
    enterprise = get_plan("enterprise")
    assert enterprise["id"] == PlanTier.ENTERPRISE_149.value
    assert enterprise["price"] == 149.0
    assert enterprise["currency"] == "INR"
    assert enterprise["billing_interval"] == "monthly"
    assert enterprise["duration_days"] == 30
    assert enterprise["is_paid"] is True
    assert enterprise.get("is_per_seat") is True
    assert get_plan_price("enterprise_149") == 149.0
    assert get_plan_price("org") == 149.0
    assert get_plan_price("team") == 149.0
    assert get_plan_price("college") == 149.0


def test_pro_199_plan_configuration():
    annual = get_plan("annual")
    assert annual["id"] == PlanTier.PRO_199.value
    assert annual["price"] == 199.0
    assert annual["billing_interval"] == "yearly"
    assert annual["duration_days"] == 365
    assert get_plan_price("pro_199") == 199.0


def test_invalid_plan_raises_value_error():
    with pytest.raises(ValueError) as exc:
        normalize_plan_id("non_existent_plan_xyz")
    assert "Unknown or unsupported plan" in str(exc.value)
