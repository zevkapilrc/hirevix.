"""
Unit tests for Hirevix Pricing Plan Configuration and Alias Resolution.
Verifies server-side authoritative pricing for:
- FREE (₹0)
- PRO_99 (₹99 / month)
- PRO_199 (₹199 / year)
And ensures removed organization/enterprise plans fail validation.
"""

import unittest
from app.core.plans import PLANS, PlanTier, get_plan, get_plan_price, normalize_plan_id


class TestPricingAndPlans(unittest.TestCase):
    def test_free_plan_configuration(self):
        free = get_plan("free")
        self.assertEqual(free["id"], PlanTier.FREE.value)
        self.assertEqual(free["price"], 0.0)
        self.assertEqual(free["currency"], "INR")
        self.assertFalse(free["is_paid"])
        self.assertGreaterEqual(len(free["features"]), 4)

    def test_pro_99_plan_configuration(self):
        pro = get_plan("pro")
        self.assertEqual(pro["id"], PlanTier.PRO_99.value)
        self.assertEqual(pro["price"], 99.0)
        self.assertEqual(pro["currency"], "INR")
        self.assertEqual(pro["billing_interval"], "monthly")
        self.assertEqual(pro["duration_days"], 30)
        self.assertTrue(pro["is_paid"])
        self.assertEqual(get_plan_price("pro_99"), 99.0)
        self.assertEqual(get_plan_price("monthly"), 99.0)

    def test_pro_199_plan_configuration(self):
        annual = get_plan("annual")
        self.assertEqual(annual["id"], PlanTier.PRO_199.value)
        self.assertEqual(annual["price"], 199.0)
        self.assertEqual(annual["billing_interval"], "yearly")
        self.assertEqual(annual["duration_days"], 365)
        self.assertEqual(get_plan_price("pro_199"), 199.0)

    def test_removed_organization_plans_rejected(self):
        self.assertEqual(set(PLANS.keys()), {"FREE", "PRO_99", "PRO_199"})
        for removed_alias in ("enterprise", "enterprise_149", "org", "organization", "college", "team"):
            with self.assertRaises(ValueError):
                normalize_plan_id(removed_alias)

    def test_invalid_plan_raises_value_error(self):
        with self.assertRaises(ValueError) as exc:
            normalize_plan_id("non_existent_plan_xyz")
        self.assertIn("Unknown or unsupported plan", str(exc.exception))


if __name__ == "__main__":
    unittest.main()
